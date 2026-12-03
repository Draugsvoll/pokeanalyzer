import type { Client } from "@libsql/client";

const MOST_SOLD_MAX_SNAPSHOT_AGE_DAYS = 10;

export async function findSealedPriceMovers(
  database: Pick<Client, "execute">,
  direction: "gainers" | "losers",
  periodDays: 1 | 7 | 30,
) {
  const dateResult = await database.execute(`
    SELECT DISTINCT prices.recorded_at
    FROM poketrace_sealed_tcg_market_prices AS prices
    INNER JOIN poketrace_sealed_market_snapshots AS snapshots
      ON snapshots.product_id = prices.product_id
      AND snapshots.recorded_at = prices.recorded_at
    WHERE snapshots.tcg IS NOT NULL
    ORDER BY prices.recorded_at DESC
  `);
  const availableDates = dateResult.rows.map((row) => String(row.recorded_at));
  let currentDate: string | null = null;
  let previousDate: string | null = null;

  if (periodDays === 1) {
    const today = new Date().toISOString().slice(0, 10);
    const oldestAllowed = new Date(`${today}T00:00:00.000Z`);
    oldestAllowed.setUTCDate(oldestAllowed.getUTCDate() - 6);
    const recentDates = availableDates.filter(
      (date) =>
        date >= oldestAllowed.toISOString().slice(0, 10) && date <= today,
    );
    [currentDate = null, previousDate = null] = recentDates;
  } else {
    currentDate = availableDates[0] ?? null;
    if (currentDate) {
      const targetDate = new Date(`${currentDate}T00:00:00.000Z`);
      targetDate.setUTCDate(targetDate.getUTCDate() - periodDays);
      const target = targetDate.toISOString().slice(0, 10);
      const before = new Date(`${target}T00:00:00.000Z`);
      before.setUTCDate(before.getUTCDate() - 1);
      const after = new Date(`${target}T00:00:00.000Z`);
      after.setUTCDate(after.getUTCDate() + 1);
      previousDate =
        [
          target,
          before.toISOString().slice(0, 10),
          after.toISOString().slice(0, 10),
        ].find((candidate) => availableDates.includes(candidate)) ?? null;
    }
  }

  const params = {
    direction,
    periodDays,
    minimumPrice: 20,
    minimumSaleCount: 100,
    minimumSalesIncrease: periodDays === 1 ? 2 : periodDays === 7 ? 4 : 6,
    source: "tcgplayer",
    condition: "UNOPENED",
    limit: 12,
  };
  if (!currentDate || !previousDate) {
    return {
      currentSnapshotDate: null,
      comparisonSnapshotDate: null,
      items: [],
      parameters: params,
      status: "insufficient_history" as const,
    };
  }
  const sort = direction === "gainers" ? "DESC" : "ASC";
  const movement =
    direction === "gainers"
      ? "current.market_price > previous.market_price"
      : "current.market_price < previous.market_price";
  const result = await database.execute({
    sql: `
      SELECT
        p.id AS cardId,
        p.name,
        p.set_name AS setName,
        p.product_family AS productFamily,
        p.variant,
        p.image_url AS image,
        current.currency,
        current.market_price AS currentPrice,
        previous.market_price AS previousPrice,
        CAST(json_extract(currentSnapshot.tcg, '$.UNOPENED.saleCount') AS REAL)
          AS saleCount
      FROM poketrace_sealed_tcg_market_prices AS current
      INNER JOIN poketrace_sealed_tcg_market_prices AS previous
        ON previous.product_id = current.product_id
        AND previous.recorded_at = ?
      INNER JOIN poketrace_sealed_market_snapshots AS currentSnapshot
        ON currentSnapshot.product_id = current.product_id
        AND currentSnapshot.recorded_at = current.recorded_at
      INNER JOIN poketrace_sealed_market_snapshots AS previousSnapshot
        ON previousSnapshot.product_id = previous.product_id
        AND previousSnapshot.recorded_at = previous.recorded_at
      INNER JOIN poketrace_sealed_products AS p
        ON p.id = current.product_id
      WHERE current.recorded_at = ?
        AND current.market_price >= 20
        AND previous.market_price >= 20
        AND ${movement}
        AND json_type(currentSnapshot.tcg, '$.UNOPENED.saleCount')
          IN ('integer', 'real')
        AND json_type(previousSnapshot.tcg, '$.UNOPENED.saleCount')
          IN ('integer', 'real')
        AND CAST(json_extract(currentSnapshot.tcg, '$.UNOPENED.saleCount') AS REAL) >= ?
        AND CAST(json_extract(currentSnapshot.tcg, '$.UNOPENED.saleCount') AS REAL)
          - CAST(json_extract(previousSnapshot.tcg, '$.UNOPENED.saleCount') AS REAL) >= ?
      ORDER BY
        (current.market_price - previous.market_price) * 1.0
          / previous.market_price ${sort},
        ABS(current.market_price - previous.market_price) DESC,
        p.id
      LIMIT 12
    `,
    args: [
      previousDate,
      currentDate,
      params.minimumSaleCount,
      params.minimumSalesIncrease,
    ],
  });
  return {
    currentSnapshotDate: currentDate,
    comparisonSnapshotDate: previousDate,
    parameters: params,
    status: "ready" as const,
    items: result.rows.map((row) => {
      const currentPrice = Number(row.currentPrice);
      const previousPrice = Number(row.previousPrice);
      return {
        cardId: String(row.cardId),
        name: String(row.name),
        setName: row.setName == null ? null : String(row.setName),
        productFamily: String(row.productFamily),
        variant: row.variant == null ? null : String(row.variant),
        image: row.image == null ? null : String(row.image),
        currency: row.currency == null ? null : String(row.currency),
        currentPrice,
        previousPrice,
        change: Number((currentPrice - previousPrice).toFixed(2)),
        changePercent: Number(
          (((currentPrice - previousPrice) / previousPrice) * 100).toFixed(2),
        ),
        source: "tcgplayer",
        condition: "UNOPENED",
        saleCount: Number(row.saleCount),
        approxSaleCount: false,
        rarity: null,
        cardNumber: null,
      };
    }),
  };
}

export async function findSealedMostSold(
  database: Pick<Client, "execute">,
  source: "tcg" | "ebay" = "tcg",
) {
  const sourceName = source === "tcg" ? "TCGPlayer" : "Ebay";
  const today = new Date().toISOString().slice(0, 10);
  const oldestAllowedDate = new Date(`${today}T00:00:00.000Z`);
  oldestAllowedDate.setUTCDate(
    oldestAllowedDate.getUTCDate() - MOST_SOLD_MAX_SNAPSHOT_AGE_DAYS,
  );
  const dates = await database.execute({
    sql: `
    SELECT DISTINCT recorded_at FROM poketrace_sealed_market_snapshots
    WHERE ${source} IS NOT NULL AND recorded_at BETWEEN ? AND ?
    ORDER BY recorded_at DESC LIMIT 3
  `,
    args: [oldestAllowedDate.toISOString().slice(0, 10), today],
  });
  const [current, middle, previous] = dates.rows.map((row) =>
    String(row.recorded_at),
  );
  if (!previous || !middle || !current) {
    return {
      currentSnapshotDate: current ?? null,
      comparisonSnapshotDate: previous ?? null,
      items: [],
      parameters: {
        minimumSaleCount: 100,
        minimumNewSales: 1,
        source: sourceName,
        periodDays: 7,
      },
      status: "insufficient_history" as const,
    };
  }
  const targetPriceDate = new Date(`${current}T00:00:00.000Z`);
  targetPriceDate.setUTCDate(targetPriceDate.getUTCDate() - 7);
  const targetPriceDateString = targetPriceDate.toISOString().slice(0, 10);
  const beforeTargetPriceDate = new Date(
    `${targetPriceDateString}T00:00:00.000Z`,
  );
  beforeTargetPriceDate.setUTCDate(beforeTargetPriceDate.getUTCDate() - 1);
  const afterTargetPriceDate = new Date(
    `${targetPriceDateString}T00:00:00.000Z`,
  );
  afterTargetPriceDate.setUTCDate(afterTargetPriceDate.getUTCDate() + 1);
  const priceDateCandidates = [
    targetPriceDateString,
    beforeTargetPriceDate.toISOString().slice(0, 10),
    afterTargetPriceDate.toISOString().slice(0, 10),
  ];
  const availablePriceDates = await database.execute({
    sql: `
      SELECT DISTINCT recorded_at
      FROM poketrace_sealed_market_snapshots
      WHERE tcg IS NOT NULL AND recorded_at IN (?, ?, ?)
    `,
    args: priceDateCandidates,
  });
  const availablePriceDateSet = new Set(
    availablePriceDates.rows.map((row) => String(row.recorded_at)),
  );
  const priceComparisonDate =
    priceDateCandidates.find((date) => availablePriceDateSet.has(date)) ?? null;
  const result = await database.execute({
    sql: `
      SELECT
        p.id AS cardId,
        p.name,
        p.set_name AS setName,
        p.product_family AS productFamily,
        p.variant,
        p.image_url AS image,
        c.currency,
        COALESCE(
          CAST(json_extract(c.tcg, '$.UNOPENED.avg') AS REAL),
          CAST(
            json_extract(
              p.raw_json,
              '$.prices.UNOPENED.US.tcgplayer.avg'
            ) AS REAL
          )
        ) AS currentPrice,
        CASE
          WHEN CAST(
            json_extract(priceComparison.tcg, '$.UNOPENED.avg') AS REAL
          ) > 0
          THEN CAST(
            json_extract(priceComparison.tcg, '$.UNOPENED.avg') AS REAL
          )
          ELSE NULL
        END AS previousPrice,
        CAST(json_extract(c.${source}, '$.UNOPENED.saleCount') AS REAL)
          AS saleCount,
        MAX(
          CAST(json_extract(c.${source}, '$.UNOPENED.saleCount') AS REAL)
            - CAST(json_extract(o.${source}, '$.UNOPENED.saleCount') AS REAL),
          0
        ) AS newSales
      FROM poketrace_sealed_market_snapshots c
      JOIN poketrace_sealed_market_snapshots m
        ON m.product_id = c.product_id AND m.recorded_at = ?
      JOIN poketrace_sealed_market_snapshots o
        ON o.product_id = c.product_id AND o.recorded_at = ?
      LEFT JOIN poketrace_sealed_market_snapshots priceComparison
        ON priceComparison.product_id = c.product_id
        AND priceComparison.recorded_at = ?
      JOIN poketrace_sealed_products p ON p.id = c.product_id
      WHERE c.recorded_at = ?
        AND c.${source} IS NOT NULL
        AND m.${source} IS NOT NULL
        AND o.${source} IS NOT NULL
        AND CAST(json_extract(c.${source}, '$.UNOPENED.saleCount') AS REAL)
          >= 100
        AND CAST(json_extract(m.${source}, '$.UNOPENED.saleCount') AS REAL)
          > CAST(json_extract(o.${source}, '$.UNOPENED.saleCount') AS REAL)
        AND CAST(json_extract(c.${source}, '$.UNOPENED.saleCount') AS REAL)
          > CAST(json_extract(m.${source}, '$.UNOPENED.saleCount') AS REAL)
        AND CAST(json_extract(c.${source}, '$.UNOPENED.avg') AS REAL) >= 20
      ORDER BY newSales DESC
      LIMIT 12
    `,
    args: [middle, previous, priceComparisonDate, current],
  });
  return {
    currentSnapshotDate: current,
    comparisonSnapshotDate: previous,
    items: result.rows.map((row) => ({
      cardId: String(row.cardId),
      name: String(row.name),
      setName: row.setName == null ? null : String(row.setName),
      productFamily: String(row.productFamily),
      variant: row.variant == null ? null : String(row.variant),
      image: row.image == null ? null : String(row.image),
      currency: row.currency == null ? null : String(row.currency),
      currentPrice: row.currentPrice == null ? null : Number(row.currentPrice),
      previousPrice:
        row.previousPrice == null ? null : Number(row.previousPrice),
      newSales: Number(row.newSales),
      saleCount: Number(row.saleCount),
    })),
    parameters: {
      minimumSaleCount: 100,
      minimumNewSales: 1,
      minimumPrice: 20,
      source: sourceName,
      periodDays: 7,
    },
    status: "ready" as const,
  };
}
