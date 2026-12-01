import assert from "node:assert/strict";
import test from "node:test";
import { createClient } from "@libsql/client";
import type { PokeTraceCard } from "./pokeTraceApi.js";
import {
  cardUpsert,
  cardAndDailyPriceUpserts,
  cardRefreshFailureUpdate,
  cardRefreshSuccessUpdate,
  cardMarketComparisonsUpdate,
  dailyMarketSnapshotUpserts,
  dailyTcgMarketPriceUpserts,
  expiredDailyPricesDelete,
  expiredMarketSnapshotsDelete,
} from "./pokeTraceStore.js";

async function createDatabase() {
  const database = createClient({ url: "file::memory:" });
  await database.execute(`
    CREATE TABLE poketrace_cards (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      card_number TEXT,
      set_name TEXT,
      rarity TEXT,
      variant TEXT,
      image_url TEXT,
      tcgplayer_id TEXT,
      raw_json TEXT NOT NULL,
      saved_responses TEXT NOT NULL DEFAULT '{}',
      fetched_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      price_refreshed_at TEXT,
      price_refresh_retry_at TEXT,
      price_refresh_failures INTEGER NOT NULL DEFAULT 0,
      tcg_market_comparisons TEXT NOT NULL DEFAULT '{}'
    )
  `);
  await database.execute(`
    CREATE TABLE poketrace_tcg_market_prices (
      card_id TEXT NOT NULL,
      recorded_at TEXT NOT NULL,
      market_price REAL NOT NULL,
      currency TEXT,
      source_updated_at TEXT,
      captured_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (card_id, recorded_at)
    )
  `);
  await database.execute(`
    CREATE TABLE poketrace_market_snapshots (
      card_id TEXT NOT NULL,
      recorded_at TEXT NOT NULL,
      currency TEXT,
      tcg TEXT,
      ebay TEXT,
      source_updated_at TEXT,
      captured_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (card_id, recorded_at)
    )
  `);
  return database;
}

const card: PokeTraceCard = {
  id: "019bff77-befa-771d-bab0-f5909f0a78c9",
  name: "Charizard",
  cardNumber: "004/102",
  game: "pokemon",
  market: "US",
  productType: "single",
  currency: "USD",
  lastUpdated: "2026-09-17T08:00:00.000Z",
  prices: {
    NEAR_MINT: {
      US: {
        tcgplayer: { avg: 420, low: 380, high: 480 },
        ebay: {
          avg: 410,
          low: 370,
          high: 470,
          saleCount: 12,
          approxSaleCount: true,
        },
      },
    },
    LIGHTLY_PLAYED: {
      US: { tcgplayer: { avg: 350 }, ebay: { avg: 340, saleCount: 8 } },
    },
    MODERATELY_PLAYED: {
      US: { tcgplayer: { avg: 300 }, ebay: { avg: 290, saleCount: 5 } },
    },
    DAMAGED: {
      US: { tcgplayer: { avg: 180 }, ebay: { avg: 170, saleCount: 3 } },
    },
    HEAVILY_PLAYED: { US: { tcgplayer: { avg: 240 } } },
    PSA_10: { US: { ebay: { avg: 5_000, saleCount: 4 } } },
  },
};

test("stores the existing TCG price and the additional market snapshot", async () => {
  const database = await createDatabase();
  await database.batch(
    cardAndDailyPriceUpserts(card, "2026-09-17", "2026-09-17T08:30:00.000Z"),
    "write",
  );

  const result = await database.execute(
    `
      SELECT card_id, recorded_at, currency, tcg, ebay, source_updated_at
      FROM poketrace_market_snapshots
    `,
  );
  assert.deepEqual(result.rows, [
    {
      card_id: card.id,
      recorded_at: "2026-09-17",
      currency: "USD",
      tcg: JSON.stringify({
        NEAR_MINT: { avg: 420, low: 380, high: 480 },
        LIGHTLY_PLAYED: { avg: 350 },
        MODERATELY_PLAYED: { avg: 300 },
        HEAVILY_PLAYED: { avg: 240 },
        DAMAGED: { avg: 180 },
      }),
      ebay: JSON.stringify({
        NEAR_MINT: {
          avg: 410,
          low: 370,
          high: 470,
          saleCount: 12,
          approxSaleCount: true,
        },
        LIGHTLY_PLAYED: { avg: 340, saleCount: 8 },
        MODERATELY_PLAYED: { avg: 290, saleCount: 5 },
        DAMAGED: { avg: 170, saleCount: 3 },
      }),
      source_updated_at: card.lastUpdated,
    },
  ]);
  const existingSnapshot = await database.execute(
    `
      SELECT card_id, recorded_at, market_price, currency, source_updated_at
      FROM poketrace_tcg_market_prices
    `,
  );
  assert.deepEqual(existingSnapshot.rows, [
    {
      card_id: card.id,
      recorded_at: "2026-09-17",
      market_price: 420,
      currency: "USD",
      source_updated_at: card.lastUpdated,
    },
  ]);
  const storedCard = await database.execute(
    "SELECT price_refreshed_at, price_refresh_retry_at, price_refresh_failures FROM poketrace_cards",
  );
  assert.deepEqual(storedCard.rows[0], {
    price_refreshed_at: "2026-09-17T08:30:00.000Z",
    price_refresh_retry_at: null,
    price_refresh_failures: 0,
  });
  const storedRaw = await database.execute(
    "SELECT raw_json FROM poketrace_cards",
  );
  assert.equal(
    JSON.parse(String(storedRaw.rows[0]?.raw_json)).prices.NEAR_MINT.US.ebay
      .avg,
    410,
  );
  database.close();
});

test("rerunning a date replaces its snapshot instead of duplicating it", async () => {
  const database = await createDatabase();
  await database.batch(dailyMarketSnapshotUpserts(card, "2026-09-17"), "write");
  await database.batch(
    dailyMarketSnapshotUpserts(
      {
        ...card,
        prices: { NEAR_MINT: { US: { tcgplayer: { avg: 425 } } } },
      },
      "2026-09-17",
    ),
    "write",
  );

  const result = await database.execute(
    "SELECT tcg, ebay FROM poketrace_market_snapshots",
  );
  assert.equal(result.rows.length, 1);
  assert.deepEqual(JSON.parse(String(result.rows[0]?.tcg)), {
    NEAR_MINT: { avg: 425 },
  });
  assert.equal(result.rows[0]?.ebay, null);
  database.close();
});

test("caches exact, one-day-older, and one-day-newer comparison snapshots on the card", async () => {
  const database = await createDatabase();
  await database.execute(cardUpsert(card));
  await database.batch(
    [
      ["2026-08-19", 300],
      ["2026-08-20", 310],
      ["2026-09-09", 350],
      ["2026-09-15", 390],
      ["2026-09-16", 400],
    ].map(([date, price]) => ({
      sql: `
        INSERT INTO poketrace_tcg_market_prices
          (card_id, recorded_at, market_price, source_updated_at)
        VALUES (?, ?, ?, ?)
      `,
      args: [card.id, date, price, `${date}T08:00:00.000Z`],
    })),
    "write",
  );
  await database.execute(cardMarketComparisonsUpdate(card.id, "2026-09-17"));

  const result = await database.execute(
    "SELECT tcg_market_comparisons FROM poketrace_cards WHERE id = ?",
    [card.id],
  );
  assert.deepEqual(JSON.parse(String(result.rows[0]?.tcg_market_comparisons)), {
    asOf: "2026-09-17",
    comparisons: {
      "1d": {
        targetDate: "2026-09-16",
        recordedAt: "2026-09-16",
        marketPrice: 400,
        sourceUpdatedAt: "2026-09-16T08:00:00.000Z",
      },
      "7d": {
        targetDate: "2026-09-10",
        recordedAt: "2026-09-09",
        marketPrice: 350,
        sourceUpdatedAt: "2026-09-09T08:00:00.000Z",
      },
      "30d": {
        targetDate: "2026-08-18",
        recordedAt: "2026-08-19",
        marketPrice: 300,
        sourceUpdatedAt: "2026-08-19T08:00:00.000Z",
      },
    },
  });
  database.close();
});

test("stores null when no snapshot exists inside a comparison window", async () => {
  const database = await createDatabase();
  await database.batch(
    cardAndDailyPriceUpserts(card, "2026-09-17", "2026-09-17T08:30:00.000Z"),
    "write",
  );

  const result = await database.execute(
    "SELECT tcg_market_comparisons FROM poketrace_cards WHERE id = ?",
    [card.id],
  );
  assert.deepEqual(
    JSON.parse(String(result.rows[0]?.tcg_market_comparisons)).comparisons,
    {
      "1d": {
        targetDate: "2026-09-16",
        recordedAt: "2026-09-17",
        marketPrice: 420,
        sourceUpdatedAt: card.lastUpdated,
      },
      "7d": null,
      "30d": null,
    },
  );
  database.close();
});

test("stores each available supported condition by source", async () => {
  const database = await createDatabase();
  await database.batch(
    dailyMarketSnapshotUpserts(
      {
        ...card,
        prices: {
          LIGHTLY_PLAYED: { US: { tcgplayer: { avg: 350 } } },
          NEAR_MINT: { US: { ebay: { avg: 410, saleCount: 12 } } },
        },
      },
      "2026-09-17",
    ),
    "write",
  );
  const result = await database.execute(
    "SELECT tcg, ebay FROM poketrace_market_snapshots",
  );
  assert.deepEqual(JSON.parse(String(result.rows[0]?.tcg)), {
    LIGHTLY_PLAYED: { avg: 350 },
  });
  assert.deepEqual(JSON.parse(String(result.rows[0]?.ebay)), {
    NEAR_MINT: { avg: 410, saleCount: 12 },
  });
  database.close();
});

async function readCardJson(
  database: Awaited<ReturnType<typeof createDatabase>>,
) {
  return JSON.parse(
    String(
      (
        await database.execute({
          sql: "SELECT raw_json FROM poketrace_cards WHERE id = ?",
          args: [card.id],
        })
      ).rows[0]?.raw_json,
    ),
  );
}

async function stampPopulation(
  database: Awaited<ReturnType<typeof createDatabase>>,
  population: unknown,
  checkedAt: string,
) {
  await database.execute({
    sql: `
      UPDATE poketrace_cards
      SET raw_json = json_set(
        raw_json,
        '$.population', json(?),
        '$.populationCheckedAt', json(?)
      )
      WHERE id = ?
    `,
    args: [JSON.stringify(population), JSON.stringify(checkedAt), card.id],
  });
}

test("catalogue upserts keep existing PSA population when a refresh omits it", async () => {
  const database = await createDatabase();
  const population = {
    total: 108222,
    gemRate: 0.0045,
    updatedAt: "2026-11-18T23:51:24.142Z",
    grades: [{ grade: "10", count: 488, qualified: 0 }],
  };
  const checkedAt = "2026-11-20T12:00:00.000Z";
  await database.execute(cardUpsert({ ...card, population }));
  await stampPopulation(database, population, checkedAt);
  await database.execute(
    cardUpsert({ ...card, name: "Updated Charizard", prices: card.prices }),
  );
  const stored = await readCardJson(database);
  assert.equal(stored.name, "Updated Charizard");
  assert.deepEqual(stored.population, population);
  assert.equal(stored.populationCheckedAt, checkedAt);
  await database.execute(
    cardUpsert({
      ...card,
      population: {
        ...population,
        total: 108300,
      },
    }),
  );
  const updated = await readCardJson(database);
  assert.equal(updated.population.total, 108300);
  assert.equal(updated.populationCheckedAt, checkedAt);
  database.close();
});

test("catalogue upserts keep a stored missing PSA population stamp", async () => {
  const database = await createDatabase();
  const checkedAt = "2026-11-20T12:00:00.000Z";
  await database.execute(cardUpsert(card));
  await stampPopulation(database, null, checkedAt);
  await database.execute(
    cardUpsert({ ...card, name: "Updated Charizard", prices: card.prices }),
  );
  const stored = await readCardJson(database);
  assert.equal(stored.name, "Updated Charizard");
  assert.equal(stored.population, null);
  assert.equal(stored.populationCheckedAt, checkedAt);
  database.close();
});

test("catalogue upserts preserve saved responses and price refresh state", async () => {
  const database = await createDatabase();
  const fetchedAt = "2026-09-17T08:30:00.000Z";
  const savedResponses = {
    tcg_listings: { sales: [], offers: [], fetchedAt },
    grok: { market_analysis: { fetched_at: fetchedAt } },
  };

  await database.execute(cardUpsert(card));
  const importedCard = await database.execute({
    sql: "SELECT price_refreshed_at FROM poketrace_cards WHERE id = ?",
    args: [card.id],
  });
  assert.equal(importedCard.rows[0]?.price_refreshed_at, null);
  await database.execute(cardRefreshSuccessUpdate(card.id, fetchedAt));
  await database.execute({
    sql: "UPDATE poketrace_cards SET saved_responses = ? WHERE id = ?",
    args: [JSON.stringify(savedResponses), card.id],
  });
  await database.execute(cardUpsert({ ...card, name: "Updated Charizard" }));

  const result = await database.execute({
    sql: "SELECT name, saved_responses, price_refreshed_at FROM poketrace_cards WHERE id = ?",
    args: [card.id],
  });
  assert.equal(result.rows[0]?.name, "Updated Charizard");
  assert.equal(result.rows[0]?.price_refreshed_at, fetchedAt);
  assert.deepEqual(
    JSON.parse(String(result.rows[0]?.saved_responses)),
    savedResponses,
  );
  database.close();
});

test("rejects ambiguous snapshot dates", () => {
  assert.throws(
    () => dailyMarketSnapshotUpserts(card, "17-09-2026"),
    /YYYY-MM-DD/,
  );
});

test("failed refreshes are deferred without changing the last successful time", async () => {
  const database = await createDatabase();
  await database.execute(cardUpsert(card));
  await database.execute(
    cardRefreshSuccessUpdate(card.id, "2026-09-17T08:30:00.000Z"),
  );
  await database.execute(
    cardRefreshFailureUpdate(card.id, 0, Date.UTC(2026, 8, 17, 9)),
  );

  const result = await database.execute(
    "SELECT price_refreshed_at, price_refresh_retry_at, price_refresh_failures FROM poketrace_cards",
  );
  assert.deepEqual(result.rows[0], {
    price_refreshed_at: "2026-09-17T08:30:00.000Z",
    price_refresh_retry_at: "2026-09-17T09:15:00.000Z",
    price_refresh_failures: 1,
  });
  database.close();
});

test("daily market snapshot retention removes only expired dates", async () => {
  const database = await createDatabase();
  await database.batch(dailyMarketSnapshotUpserts(card, "2026-08-12"), "write");
  await database.batch(dailyMarketSnapshotUpserts(card, "2026-08-13"), "write");
  await database.execute(expiredMarketSnapshotsDelete("2026-09-17", 35));

  const result = await database.execute(
    "SELECT recorded_at FROM poketrace_market_snapshots ORDER BY recorded_at",
  );
  assert.deepEqual(result.rows, [{ recorded_at: "2026-08-13" }]);
  database.close();
});

test("existing daily TCG price retention remains unchanged", async () => {
  const database = await createDatabase();
  await database.batch(dailyTcgMarketPriceUpserts(card, "2026-08-07"), "write");
  await database.batch(dailyTcgMarketPriceUpserts(card, "2026-08-08"), "write");
  await database.execute(expiredDailyPricesDelete("2026-09-17", 40));

  const result = await database.execute(
    "SELECT recorded_at FROM poketrace_tcg_market_prices ORDER BY recorded_at",
  );
  assert.deepEqual(result.rows, [{ recorded_at: "2026-08-08" }]);
  database.close();
});
