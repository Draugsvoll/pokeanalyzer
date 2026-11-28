import type { Client } from "@libsql/client";
import { parsePokeTraceMarketComparisons } from "../../shared/pokeTraceMarketComparisons.js";

export const MARKET_SOURCES = ["tcgplayer", "ebay"] as const;
export const MARKET_CONDITIONS = [
  "NEAR_MINT",
  "LIGHTLY_PLAYED",
  "MODERATELY_PLAYED",
  "HEAVILY_PLAYED",
  "DAMAGED",
] as const;
export const MOST_SOLD_CONDITIONS = ["ALL", ...MARKET_CONDITIONS] as const;

export type MarketSource = (typeof MARKET_SOURCES)[number];
export type MarketCondition = (typeof MARKET_CONDITIONS)[number];
export type MostSoldCondition = (typeof MOST_SOLD_CONDITIONS)[number];
export type PriceMoverDirection = "gainers" | "losers";
export type PriceMoversSort = "absolute" | "percentage";

export type PriceMoversOptions = {
  condition: MarketCondition;
  direction: PriceMoverDirection;
  limit: number;
  minimumChange: number;
  minimumChangePercent: number;
  minimumPrice: number;
  minimumSales: number;
  minimumSalesIncrease: number;
  periodDays: number;
  sortBy: PriceMoversSort;
  source: MarketSource;
  useCachedOneDayComparison: boolean;
};

export type PriceMover = {
  cardId: string;
  cardNumber: string | null;
  change: number;
  changePercent: number;
  condition: MarketCondition;
  currency: string | null;
  currentPrice: number;
  image: string | null;
  name: string;
  previousPrice: number;
  rarity: string | null;
  saleCount: number | null;
  setName: string | null;
  source: MarketSource;
  variant: string | null;
};

export type PriceMoversResult = {
  comparisonSnapshotDate: string | null;
  currentSnapshotDate: string | null;
  items: PriceMover[];
  parameters: PriceMoversOptions;
  status: "insufficient_history" | "ready";
};

export type MostSoldOptions = {
  condition: MostSoldCondition;
  limit: number;
  minimumNewSales: number;
  minimumPrice: number;
  minimumSaleCount: number;
  periodDays: number;
  requireThreeSnapshotIncrease: boolean;
  source: MarketSource;
};

export type MostSoldItem = {
  cardId: string;
  cardNumber: string | null;
  currency: string | null;
  currentPrice: number;
  image: string | null;
  name: string;
  newSales: number;
  priceSnapshots?: Record<"1d" | "7d" | "30d", number | null>;
  prices: Record<string, unknown>;
  tcgPrices?: Record<string, unknown>;
  rarity: string | null;
  setName: string | null;
  variant: string | null;
};

export type MostSoldResult = {
  comparisonSnapshotDate: string | null;
  currentSnapshotDate: string | null;
  items: MostSoldItem[];
  parameters: MostSoldOptions;
  status: "insufficient_history" | "ready";
};

type PriceMoverRow = {
  card_id: unknown;
  card_number: unknown;
  change_abs: unknown;
  change_pct: unknown;
  currency: unknown;
  current_price: unknown;
  image_url: unknown;
  name: unknown;
  previous_price: unknown;
  rarity: unknown;
  sale_count: unknown;
  set_name: unknown;
  variant: unknown;
};

const DEFAULT_OPTIONS: PriceMoversOptions = {
  condition: "NEAR_MINT",
  direction: "gainers",
  limit: 10,
  minimumChange: 0,
  minimumChangePercent: 0,
  minimumPrice: 20,
  minimumSales: 0,
  minimumSalesIncrease: 0,
  periodDays: 1,
  sortBy: "percentage",
  source: "tcgplayer",
  useCachedOneDayComparison: false,
};

const DEFAULT_MOST_SOLD_OPTIONS: MostSoldOptions = {
  condition: "ALL",
  limit: 10,
  minimumNewSales: 1,
  minimumPrice: 0,
  minimumSaleCount: 0,
  periodDays: 1,
  requireThreeSnapshotIncrease: false,
  source: "tcgplayer",
};

const MOST_SOLD_MAX_SNAPSHOT_AGE_DAYS = 10;
const PRICE_MOVER_MAX_SALES_AGE_DAYS = 6;

function finiteNumber(value: unknown, label: string, minimum: number) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < minimum) {
    throw new Error(`${label} must be a finite number of at least ${minimum}`);
  }
  return value;
}

function integer(
  value: unknown,
  label: string,
  minimum: number,
  maximum: number,
) {
  if (
    typeof value !== "number" ||
    !Number.isSafeInteger(value) ||
    value < minimum ||
    value > maximum
  ) {
    throw new Error(
      `${label} must be an integer between ${minimum} and ${maximum}`,
    );
  }
  return value;
}

export function normalizePriceMoversOptions(
  options: Partial<PriceMoversOptions> = {},
): PriceMoversOptions {
  const merged = { ...DEFAULT_OPTIONS, ...options };
  if (!MARKET_SOURCES.includes(merged.source)) {
    throw new Error(`Unsupported market source: ${String(merged.source)}`);
  }
  if (!MARKET_CONDITIONS.includes(merged.condition)) {
    throw new Error(
      `Unsupported market condition: ${String(merged.condition)}`,
    );
  }
  if (!(["gainers", "losers"] as const).includes(merged.direction)) {
    throw new Error(`Unsupported mover direction: ${String(merged.direction)}`);
  }
  if (!(["absolute", "percentage"] as const).includes(merged.sortBy)) {
    throw new Error(`Unsupported movers sort: ${String(merged.sortBy)}`);
  }
  if (typeof merged.useCachedOneDayComparison !== "boolean") {
    throw new Error("useCachedOneDayComparison must be a boolean");
  }
  if (
    merged.useCachedOneDayComparison &&
    (merged.source !== "tcgplayer" ||
      merged.condition !== "NEAR_MINT" ||
      merged.periodDays !== 1)
  ) {
    throw new Error(
      "Cached 1d comparisons require TCGPlayer Near Mint and periodDays=1",
    );
  }
  return {
    condition: merged.condition,
    direction: merged.direction,
    limit: integer(merged.limit, "limit", 1, 100),
    minimumChange: finiteNumber(merged.minimumChange, "minimumChange", 0),
    minimumChangePercent: finiteNumber(
      merged.minimumChangePercent,
      "minimumChangePercent",
      0,
    ),
    minimumPrice: finiteNumber(merged.minimumPrice, "minimumPrice", 0),
    minimumSales: integer(merged.minimumSales, "minimumSales", 0, 1_000_000),
    minimumSalesIncrease: integer(
      merged.minimumSalesIncrease,
      "minimumSalesIncrease",
      0,
      1_000_000,
    ),
    periodDays: integer(merged.periodDays, "periodDays", 1, 365),
    sortBy: merged.sortBy,
    source: merged.source,
    useCachedOneDayComparison: merged.useCachedOneDayComparison,
  };
}

export function normalizeMostSoldOptions(
  options: Partial<MostSoldOptions> = {},
): MostSoldOptions {
  const merged = { ...DEFAULT_MOST_SOLD_OPTIONS, ...options };
  if (!MARKET_SOURCES.includes(merged.source)) {
    throw new Error(`Unsupported most-sold source: ${String(merged.source)}`);
  }
  if (!MOST_SOLD_CONDITIONS.includes(merged.condition)) {
    throw new Error(
      `Unsupported most-sold condition: ${String(merged.condition)}`,
    );
  }
  if (typeof merged.requireThreeSnapshotIncrease !== "boolean") {
    throw new Error("requireThreeSnapshotIncrease must be a boolean");
  }
  return {
    condition: merged.condition,
    limit: integer(merged.limit, "limit", 1, 100),
    minimumNewSales: integer(
      merged.minimumNewSales,
      "minimumNewSales",
      0,
      1_000_000,
    ),
    minimumPrice: finiteNumber(merged.minimumPrice, "minimumPrice", 0),
    minimumSaleCount: integer(
      merged.minimumSaleCount,
      "minimumSaleCount",
      0,
      1_000_000,
    ),
    periodDays: integer(merged.periodDays, "periodDays", 1, 365),
    requireThreeSnapshotIncrease: merged.requireThreeSnapshotIncrease,
    source: merged.source,
  };
}

function dateDaysBefore(date: string, days: number) {
  const parsed = new Date(`${date}T00:00:00.000Z`);
  parsed.setUTCDate(parsed.getUTCDate() - days);
  return parsed.toISOString().slice(0, 10);
}

function dateDaysAfter(date: string, days: number) {
  const parsed = new Date(`${date}T00:00:00.000Z`);
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}

function optionalText(value: unknown) {
  return typeof value === "string" && value ? value : null;
}

function toPriceMover(
  rawRow: Record<string, unknown>,
  options: PriceMoversOptions,
): PriceMover {
  const row = rawRow as PriceMoverRow;
  return {
    cardId: String(row.card_id),
    cardNumber: optionalText(row.card_number),
    change: Number(row.change_abs),
    changePercent: Number(row.change_pct),
    condition: options.condition,
    currency: optionalText(row.currency),
    currentPrice: Number(row.current_price),
    image: optionalText(row.image_url),
    name: String(row.name),
    previousPrice: Number(row.previous_price),
    rarity: optionalText(row.rarity),
    saleCount: row.sale_count == null ? null : Number(row.sale_count),
    setName: optionalText(row.set_name),
    source: options.source,
    variant: optionalText(row.variant),
  };
}

async function latestDate(
  database: Pick<Client, "execute">,
  table: "poketrace_market_snapshots" | "poketrace_tcg_market_prices",
) {
  const result = await database.execute(
    `SELECT MAX(recorded_at) AS recorded_at FROM ${table}`,
  );
  const value = result.rows[0]?.recorded_at;
  return typeof value === "string" ? value : null;
}

async function snapshotDateExists(
  database: Pick<Client, "execute">,
  table: "poketrace_market_snapshots" | "poketrace_tcg_market_prices",
  date: string,
) {
  const result = await database.execute({
    sql: `SELECT 1 AS found FROM ${table} WHERE recorded_at = ? LIMIT 1`,
    args: [date],
  });
  return result.rows.length > 0;
}

async function nearbySnapshotDate(
  database: Pick<Client, "execute">,
  table: "poketrace_market_snapshots" | "poketrace_tcg_market_prices",
  targetDate: string,
) {
  for (const candidate of [
    targetDate,
    dateDaysBefore(targetDate, 1),
    dateDaysAfter(targetDate, 1),
  ]) {
    if (await snapshotDateExists(database, table, candidate)) return candidate;
  }
  return null;
}

type MarketSnapshotSourceColumn = "ebay" | "tcg";

async function recentMarketSnapshotDates(
  database: Pick<Client, "execute">,
  sourceColumn: MarketSnapshotSourceColumn,
  count: 2 | 3,
  maxAgeDays: number,
) {
  const today = new Date().toISOString().slice(0, 10);
  const result = await database.execute({
    sql: `SELECT DISTINCT recorded_at
          FROM poketrace_market_snapshots
          WHERE recorded_at BETWEEN ? AND ?
            AND ${sourceColumn} IS NOT NULL
          ORDER BY recorded_at DESC
          LIMIT ?`,
    args: [dateDaysBefore(today, maxAgeDays), today, count],
  });
  return result.rows.map((row) => String(row.recorded_at));
}

async function latestMarketSnapshotDate(
  database: Pick<Client, "execute">,
  sourceColumn: MarketSnapshotSourceColumn,
) {
  const result = await database.execute(
    `SELECT MAX(recorded_at) AS recorded_at
     FROM poketrace_market_snapshots
     WHERE ${sourceColumn} IS NOT NULL`,
  );
  const value = result.rows[0]?.recorded_at;
  return typeof value === "string" ? value : null;
}

async function marketSnapshotDateExists(
  database: Pick<Client, "execute">,
  sourceColumn: MarketSnapshotSourceColumn,
  date: string,
) {
  const result = await database.execute({
    sql: `SELECT 1 AS found
          FROM poketrace_market_snapshots
          WHERE recorded_at = ? AND ${sourceColumn} IS NOT NULL
          LIMIT 1`,
    args: [date],
  });
  return result.rows.length > 0;
}

function movementFilter(direction: PriceMoverDirection) {
  return direction === "gainers"
    ? `current.market_price > previous.market_price
      AND current.market_price - previous.market_price >= ?
      AND 100.0 * (current.market_price - previous.market_price)
        / previous.market_price >= ?`
    : `previous.market_price > current.market_price
      AND previous.market_price - current.market_price >= ?
      AND 100.0 * (previous.market_price - current.market_price)
        / previous.market_price >= ?`;
}

function movementOrder(
  direction: PriceMoverDirection,
  sortBy: PriceMoversSort,
) {
  const column = sortBy === "absolute" ? "change_abs" : "change_pct";
  return `${column} ${direction === "gainers" ? "DESC" : "ASC"}`;
}

function dedicatedNearMintQuery(
  direction: PriceMoverDirection,
  sortBy: PriceMoversSort,
  useCachedOneDayComparison = false,
) {
  const movement = movementFilter(direction);
  const order = movementOrder(direction, sortBy);
  return `
    ${
      useCachedOneDayComparison
        ? `WITH cached_prices AS (
      SELECT id AS card_id,
        json_extract(raw_json, '$.currency') AS currency,
        json_extract(raw_json, '$.prices.NEAR_MINT.US.tcgplayer.avg') AS market_price,
        json_extract(tcg_market_comparisons, '$.comparisons."1d".marketPrice') AS comparison_price,
        json_extract(tcg_market_comparisons, '$.asOf') AS recorded_at
      FROM poketrace_cards
      WHERE json_valid(raw_json) AND json_valid(tcg_market_comparisons)
        AND json_type(raw_json, '$.prices.NEAR_MINT.US.tcgplayer.avg') IN ('integer', 'real')
        AND json_type(tcg_market_comparisons, '$.comparisons."1d".marketPrice') IN ('integer', 'real')
    )`
        : ""
    }
    SELECT
      cards.id AS card_id,
      cards.name,
      cards.card_number,
      cards.set_name,
      cards.rarity,
      cards.variant,
      cards.image_url,
      current.currency,
      current.market_price AS current_price,
      previous.market_price AS previous_price,
      ROUND(current.market_price - previous.market_price, 2) AS change_abs,
      ROUND(
        100.0 * (current.market_price - previous.market_price)
          / previous.market_price,
        2
      ) AS change_pct,
      CAST(
        json_extract(current_snapshot.tcg, '$.NEAR_MINT.saleCount') AS REAL
      ) AS sale_count
    FROM ${useCachedOneDayComparison ? "cached_prices" : "poketrace_tcg_market_prices"} AS current
    INNER JOIN ${
      useCachedOneDayComparison
        ? "(SELECT card_id, comparison_price AS market_price FROM cached_prices)"
        : "poketrace_tcg_market_prices"
    } AS previous
      ON previous.card_id = current.card_id
      ${useCachedOneDayComparison ? "" : "AND previous.recorded_at = ?"}
    INNER JOIN poketrace_cards AS cards ON cards.id = current.card_id
    LEFT JOIN poketrace_market_snapshots AS current_snapshot
      ON current_snapshot.card_id = current.card_id
      AND current_snapshot.recorded_at = current.recorded_at
    LEFT JOIN poketrace_market_snapshots AS previous_snapshot
      ON previous_snapshot.card_id = previous.card_id
      AND previous_snapshot.recorded_at = ${useCachedOneDayComparison ? "?" : "previous.recorded_at"}
    WHERE current.recorded_at = ?
      ${
        useCachedOneDayComparison
          ? `AND json_type(current_snapshot.tcg, '$.NEAR_MINT.saleCount') IN ('integer', 'real')
      AND json_type(previous_snapshot.tcg, '$.NEAR_MINT.saleCount') IN ('integer', 'real')`
          : ""
      }
      AND current.market_price >= ?
      AND previous.market_price >= ?
      AND ${movement}
      AND (
        ? = 0
        OR CAST(
          json_extract(current_snapshot.tcg, '$.NEAR_MINT.saleCount') AS REAL
        ) >= ?
      )
      AND (
        ? = 0
        OR CAST(
          json_extract(current_snapshot.tcg, '$.NEAR_MINT.saleCount') AS REAL
        ) - CAST(
          json_extract(previous_snapshot.tcg, '$.NEAR_MINT.saleCount') AS REAL
        ) >= ?
      )
    ORDER BY ${order}, change_abs ${direction === "gainers" ? "DESC" : "ASC"}, cards.id
    LIMIT ?
  `;
}

function marketSnapshotQuery(
  source: MarketSource,
  direction: PriceMoverDirection,
  sortBy: PriceMoversSort,
) {
  const marketColumn = source === "tcgplayer" ? "tcg" : "ebay";
  const movement = movementFilter(direction);
  const order = movementOrder(direction, sortBy);
  return `
    WITH current_prices AS (
      SELECT
        card_id,
        currency,
        CAST(json_extract(${marketColumn}, ?) AS REAL) AS market_price,
        CAST(json_extract(${marketColumn}, ?) AS REAL) AS sale_count
      FROM poketrace_market_snapshots
      WHERE recorded_at = ?
    ),
    previous_prices AS (
      SELECT
        card_id,
        CAST(json_extract(${marketColumn}, ?) AS REAL) AS market_price,
        CAST(json_extract(${marketColumn}, ?) AS REAL) AS sale_count
      FROM poketrace_market_snapshots
      WHERE recorded_at = ?
    )
    SELECT
      cards.id AS card_id,
      cards.name,
      cards.card_number,
      cards.set_name,
      cards.rarity,
      cards.variant,
      cards.image_url,
      current.currency,
      current.market_price AS current_price,
      previous.market_price AS previous_price,
      ROUND(current.market_price - previous.market_price, 2) AS change_abs,
      ROUND(
        100.0 * (current.market_price - previous.market_price)
          / previous.market_price,
        2
      ) AS change_pct,
      current.sale_count
    FROM current_prices AS current
    INNER JOIN previous_prices AS previous ON previous.card_id = current.card_id
    INNER JOIN poketrace_cards AS cards ON cards.id = current.card_id
    WHERE current.market_price >= ?
      AND previous.market_price >= ?
      AND ${movement}
      AND (? = 0 OR current.sale_count >= ?)
      AND (
        ? = 0
        OR current.sale_count - previous.sale_count >= ?
      )
    ORDER BY ${order}, change_abs ${direction === "gainers" ? "DESC" : "ASC"}, cards.id
    LIMIT ?
  `;
}

export async function findPriceMovers(
  database: Pick<Client, "execute">,
  requestedOptions: Partial<PriceMoversOptions> = {},
): Promise<PriceMoversResult> {
  const parameters = normalizePriceMoversOptions(requestedOptions);
  const useDedicatedHistory =
    parameters.source === "tcgplayer" && parameters.condition === "NEAR_MINT";
  const historyTable = useDedicatedHistory
    ? "poketrace_tcg_market_prices"
    : "poketrace_market_snapshots";
  let currentSnapshotDate: string | null;
  let comparisonSnapshotDate: string | null;
  if (parameters.useCachedOneDayComparison) {
    [currentSnapshotDate = null, comparisonSnapshotDate = null] =
      await recentMarketSnapshotDates(
        database,
        "tcg",
        2,
        PRICE_MOVER_MAX_SALES_AGE_DAYS,
      );
  } else {
    currentSnapshotDate = await latestDate(database, historyTable);
    if (currentSnapshotDate) {
      const targetDate = dateDaysBefore(
        currentSnapshotDate,
        parameters.periodDays,
      );
      comparisonSnapshotDate =
        parameters.periodDays === 7 || parameters.periodDays === 30
          ? await nearbySnapshotDate(database, historyTable, targetDate)
          : targetDate;
    } else {
      comparisonSnapshotDate = null;
    }
  }

  if (
    !currentSnapshotDate ||
    !comparisonSnapshotDate ||
    (!parameters.useCachedOneDayComparison &&
      parameters.periodDays !== 7 &&
      parameters.periodDays !== 30 &&
      !(await snapshotDateExists(
        database,
        historyTable,
        comparisonSnapshotDate,
      )))
  ) {
    return {
      comparisonSnapshotDate,
      currentSnapshotDate,
      items: [],
      parameters,
      status: "insufficient_history",
    };
  }

  const commonArgs = [
    parameters.minimumPrice,
    parameters.minimumPrice,
    parameters.minimumChange,
    parameters.minimumChangePercent,
    parameters.minimumSales,
    parameters.minimumSales,
    parameters.minimumSalesIncrease,
    parameters.minimumSalesIncrease,
    parameters.limit,
  ];
  const result = useDedicatedHistory
    ? await database.execute({
        sql: dedicatedNearMintQuery(
          parameters.direction,
          parameters.sortBy,
          parameters.useCachedOneDayComparison,
        ),
        args: [comparisonSnapshotDate, currentSnapshotDate, ...commonArgs],
      })
    : await database.execute({
        sql: marketSnapshotQuery(
          parameters.source,
          parameters.direction,
          parameters.sortBy,
        ),
        args: [
          `$.${parameters.condition}.avg`,
          `$.${parameters.condition}.saleCount`,
          currentSnapshotDate,
          `$.${parameters.condition}.avg`,
          `$.${parameters.condition}.saleCount`,
          comparisonSnapshotDate,
          ...commonArgs,
        ],
      });

  return {
    comparisonSnapshotDate,
    currentSnapshotDate,
    items: result.rows.map((row) => toPriceMover(row, parameters)),
    parameters,
    status: "ready",
  };
}

function newSalesExpression(
  column: "ebay" | "tcg",
  conditions: readonly MarketCondition[],
  requiredSnapshots: readonly ("current" | "middle" | "previous")[] = [
    "current",
    "previous",
  ],
) {
  const comparableSales = (snapshot: "current" | "middle" | "previous") =>
    conditions
      .map(
        (condition) => `CASE
        WHEN ${requiredSnapshots
          .map(
            (requiredSnapshot) =>
              `json_type(${requiredSnapshot}.${column}, '$.${condition}.saleCount') IN ('integer', 'real')`,
          )
          .join(" AND ")}
        THEN CAST(
          json_extract(${snapshot}.${column}, '$.${condition}.saleCount') AS REAL
        )
        ELSE 0
      END`,
      )
      .join(" + ");

  return {
    current: comparableSales("current"),
    difference: `MAX(
      (${comparableSales("current")}) - (${comparableSales("previous")}),
      0
    )`,
    middle: comparableSales("middle"),
    previous: comparableSales("previous"),
  };
}

export async function findMostSold(
  database: Pick<Client, "execute">,
  requestedOptions: Partial<MostSoldOptions> = {},
): Promise<MostSoldResult> {
  const parameters = normalizeMostSoldOptions(requestedOptions);
  const column = parameters.source === "tcgplayer" ? "tcg" : "ebay";
  let currentSnapshotDate: string | null;
  let comparisonSnapshotDate: string | null;
  let middleSnapshotDate: string | null = null;

  if (parameters.requireThreeSnapshotIncrease) {
    [
      currentSnapshotDate = null,
      middleSnapshotDate = null,
      comparisonSnapshotDate = null,
    ] = await recentMarketSnapshotDates(
      database,
      column,
      3,
      MOST_SOLD_MAX_SNAPSHOT_AGE_DAYS,
    );
  } else {
    currentSnapshotDate = await latestMarketSnapshotDate(database, column);
    comparisonSnapshotDate = currentSnapshotDate
      ? dateDaysBefore(currentSnapshotDate, parameters.periodDays)
      : null;
  }

  if (
    !currentSnapshotDate ||
    !comparisonSnapshotDate ||
    (!parameters.requireThreeSnapshotIncrease &&
      !(await marketSnapshotDateExists(
        database,
        column,
        comparisonSnapshotDate,
      )))
  ) {
    return {
      comparisonSnapshotDate,
      currentSnapshotDate,
      items: [],
      parameters,
      status: "insufficient_history",
    };
  }

  if (parameters.requireThreeSnapshotIncrease) {
    parameters.periodDays =
      (Date.parse(currentSnapshotDate) - Date.parse(comparisonSnapshotDate)) /
      86_400_000;
  }

  const conditions =
    parameters.condition === "ALL" ? MARKET_CONDITIONS : [parameters.condition];
  const priceCondition =
    parameters.condition === "ALL" ? "NEAR_MINT" : parameters.condition;
  const requiredSnapshots = parameters.requireThreeSnapshotIncrease
    ? (["current", "middle", "previous"] as const)
    : (["current", "previous"] as const);
  const sales = newSalesExpression(column, conditions, requiredSnapshots);
  const middleJoin = middleSnapshotDate
    ? `INNER JOIN poketrace_market_snapshots AS middle
          ON middle.card_id = current.card_id
          AND middle.recorded_at = ?`
    : "";
  const snapshotIncreaseFilter = middleSnapshotDate
    ? `AND (${sales.middle}) > (${sales.previous})
        AND (${sales.current}) > (${sales.middle})`
    : "";
  const result = await database.execute({
    sql: `
      WITH sales_by_card AS (
        SELECT
          current.card_id,
          current.currency,
          current.${column} AS prices,
          CAST(
            json_extract(current.${column}, '$.${priceCondition}.avg') AS REAL
          ) AS current_price,
          ${sales.current} AS sale_count,
          ${sales.difference} AS new_sales
        FROM poketrace_market_snapshots AS current
        INNER JOIN poketrace_market_snapshots AS previous
          ON previous.card_id = current.card_id
          AND previous.recorded_at = ?
        ${middleJoin}
        WHERE current.recorded_at = ?
        ${snapshotIncreaseFilter}
      )
      SELECT
        cards.id AS card_id,
        cards.name,
        cards.card_number,
        cards.set_name,
        cards.rarity,
        cards.variant,
        cards.image_url,
        cards.tcg_market_comparisons,
        selected.currency,
        selected.prices,
        (SELECT json_group_object(key, json_extract(value, '$.US.tcgplayer')) FROM json_each(cards.raw_json, '$.prices') WHERE json_type(value, '$.US.tcgplayer') = 'object') AS tcg_prices,
        selected.current_price,
        selected.sale_count,
        selected.new_sales
      FROM sales_by_card AS selected
      INNER JOIN poketrace_cards AS cards ON cards.id = selected.card_id
      WHERE selected.current_price >= ?
        AND selected.sale_count >= ?
        AND selected.new_sales >= ?
      ORDER BY selected.new_sales DESC, cards.id
      LIMIT ?
    `,
    args: [
      comparisonSnapshotDate,
      ...(middleSnapshotDate ? [middleSnapshotDate] : []),
      currentSnapshotDate,
      parameters.minimumPrice,
      parameters.minimumSaleCount,
      parameters.minimumNewSales,
      parameters.limit,
    ],
  });

  return {
    comparisonSnapshotDate,
    currentSnapshotDate,
    items: result.rows.map((row) => {
      const comparisons =
        parameters.source === "ebay" || priceCondition === "NEAR_MINT"
          ? parsePokeTraceMarketComparisons(row.tcg_market_comparisons)
          : undefined;
      return {
        cardId: String(row.card_id),
        cardNumber: optionalText(row.card_number),
        currency: optionalText(row.currency),
        currentPrice: Number(row.current_price),
        image: optionalText(row.image_url),
        name: String(row.name),
        newSales: Number(row.new_sales),
        ...(comparisons && {
          priceSnapshots: {
            "1d": comparisons.comparisons["1d"]?.marketPrice ?? null,
            "7d": comparisons.comparisons["7d"]?.marketPrice ?? null,
            "30d": comparisons.comparisons["30d"]?.marketPrice ?? null,
          },
        }),
        prices: JSON.parse(String(row.prices)) as Record<string, unknown>,
        ...(parameters.source === "ebay" && {
          tcgPrices: row.tcg_prices
            ? (JSON.parse(String(row.tcg_prices)) as Record<string, unknown>)
            : {},
        }),
        rarity: optionalText(row.rarity),
        setName: optionalText(row.set_name),
        variant: optionalText(row.variant),
      };
    }),
    parameters,
    status: "ready",
  };
}
