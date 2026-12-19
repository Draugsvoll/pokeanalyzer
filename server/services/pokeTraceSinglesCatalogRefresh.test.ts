import assert from "node:assert/strict";
import test from "node:test";
import { createClient, type Client } from "@libsql/client";
import { migratePokeTraceDatabase } from "../db/pokeTraceDb.js";
import type { PokeTraceCard, PokeTracePage } from "./pokeTraceApi.js";
import { refreshPokeTraceSinglesCatalog } from "./pokeTraceSinglesCatalogRefresh.js";
import { cardUpsert } from "./pokeTraceStore.js";

const recordedAt = "2026-12-18";
const sameDayId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const newCardId = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const savedCardId = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
const staleCardId = "dddddddd-dddd-4ddd-8ddd-dddddddddddd";

function makeCard(id: string, name: string, average: number): PokeTraceCard {
  return {
    id,
    name,
    cardNumber: "1/1",
    set: { name: "Test Set", slug: "test-set" },
    rarity: "Rare",
    game: "pokemon",
    market: "US",
    productType: "single",
    currency: "USD",
    lastUpdated: `${recordedAt}T08:00:00.000Z`,
    prices: {
      NEAR_MINT: {
        US: {
          tcgplayer: { avg: average, low: average - 5, high: average + 5 },
          ebay: { avg: average, low: average - 5, high: average + 5 },
        },
      },
    },
  };
}

async function createDatabase() {
  const database = createClient({ url: "file::memory:" });
  await migratePokeTraceDatabase(database);
  return database;
}

async function seedCard(
  database: Client,
  card: PokeTraceCard,
  refreshedAt?: string,
) {
  await database.execute(cardUpsert(card));
  if (refreshedAt) {
    await database.execute({
      sql: "UPDATE poketrace_cards SET price_refreshed_at = ? WHERE id = ?",
      args: [refreshedAt, card.id],
    });
  }
}

async function seedPriceHistory(database: Client, cardId: string) {
  await database.batch(
    [
      {
        sql: `
          INSERT INTO poketrace_tcg_market_prices
            (card_id, recorded_at, market_price)
          VALUES (?, ?, ?)
        `,
        args: [cardId, recordedAt, 100],
      },
      {
        sql: `
          INSERT INTO poketrace_market_snapshots
            (card_id, recorded_at, tcg)
          VALUES (?, ?, ?)
        `,
        args: [cardId, recordedAt, JSON.stringify({ NEAR_MINT: { avg: 100 } })],
      },
      {
        sql: `
          INSERT INTO poketrace_graded_price_history
            (card_id, tier, payload_json, fetched_at)
          VALUES (?, ?, ?, ?)
        `,
        args: [cardId, "PSA_10", "{}", `${recordedAt}T08:00:00.000Z`],
      },
    ],
    "write",
  );
}

async function countByCard(database: Client, table: string, cardId: string) {
  const result = await database.execute({
    sql: `SELECT COUNT(*) AS count FROM ${table} WHERE card_id = ?`,
    args: [cardId],
  });
  return Number(result.rows[0]?.count ?? 0);
}

function options(
  database: Client,
  fetchPage: (cursor: string | null) => Promise<PokeTracePage>,
  limit = 100,
) {
  return {
    database,
    fetchPage,
    recordedAt,
    limit,
    retentionDays: 40,
    marketSnapshotRetentionDays: 35,
    assertHeld: () => {},
  };
}

test("same-day singles are seen but not written again during discovery", async () => {
  const database = await createDatabase();
  const lastRefreshedAt = `${recordedAt}T07:00:00.000Z`;
  await seedCard(
    database,
    makeCard(sameDayId, "Stored name", 100),
    lastRefreshedAt,
  );

  try {
    const result = await refreshPokeTraceSinglesCatalog(
      options(database, async () => ({
        data: [
          makeCard(sameDayId, "Provider name changed", 200),
          makeCard(newCardId, "New single", 50),
        ],
        pagination: { hasMore: false, nextCursor: null },
      })),
    );

    assert.equal(result.complete, true);
    assert.equal(result.processed, 2);
    assert.equal(result.refreshed, 1);
    assert.equal(result.skippedSameDay, 1);
    const sameDay = await database.execute({
      sql: "SELECT name, price_refreshed_at FROM poketrace_cards WHERE id = ?",
      args: [sameDayId],
    });
    assert.equal(sameDay.rows[0]?.name, "Stored name");
    assert.equal(sameDay.rows[0]?.price_refreshed_at, lastRefreshedAt);
    assert.equal(
      await countByCard(database, "poketrace_tcg_market_prices", sameDayId),
      0,
    );
    assert.equal(
      await countByCard(database, "poketrace_market_snapshots", sameDayId),
      0,
    );
    assert.equal(
      Number(
        (
          await database.execute({
            sql: "SELECT COUNT(*) AS count FROM poketrace_cards WHERE id = ?",
            args: [newCardId],
          })
        ).rows[0]?.count,
      ),
      1,
    );
  } finally {
    database.close();
  }
});

test("a card limit stops discovery without deleting unseen singles or histories", async () => {
  const database = await createDatabase();
  await seedCard(
    database,
    makeCard(staleCardId, "Previously saved single", 100),
  );
  await seedPriceHistory(database, staleCardId);

  try {
    const result = await refreshPokeTraceSinglesCatalog(
      options(
        database,
        async () => ({
          data: [makeCard(savedCardId, "Provider single", 50)],
          pagination: { hasMore: true, nextCursor: "next-page" },
        }),
        1,
      ),
    );

    assert.equal(result.complete, false);
    assert.equal(result.removed, 0);
    const stale = await database.execute({
      sql: "SELECT id FROM poketrace_cards WHERE id = ?",
      args: [staleCardId],
    });
    assert.equal(stale.rows.length, 1);
    assert.equal(
      await countByCard(database, "poketrace_tcg_market_prices", staleCardId),
      1,
    );
    assert.equal(
      await countByCard(database, "poketrace_market_snapshots", staleCardId),
      1,
    );
    assert.equal(
      await countByCard(
        database,
        "poketrace_graded_price_history",
        staleCardId,
      ),
      1,
    );
  } finally {
    database.close();
  }
});

test("a provider failure on a later page preserves unseen singles and histories", async () => {
  const database = await createDatabase();
  await seedCard(
    database,
    makeCard(staleCardId, "Previously saved single", 100),
  );
  await seedPriceHistory(database, staleCardId);
  let calls = 0;

  try {
    await assert.rejects(
      refreshPokeTraceSinglesCatalog(
        options(database, async (cursor) => {
          calls += 1;
          if (cursor !== null) throw new Error("provider page failed");
          return {
            data: [makeCard(savedCardId, "Provider single", 50)],
            pagination: { hasMore: true, nextCursor: "next-page" },
          };
        }),
      ),
      /provider page failed/,
    );

    assert.equal(calls, 2);
    const stale = await database.execute({
      sql: "SELECT id FROM poketrace_cards WHERE id = ?",
      args: [staleCardId],
    });
    assert.equal(stale.rows.length, 1);
    assert.equal(
      await countByCard(database, "poketrace_tcg_market_prices", staleCardId),
      1,
    );
    assert.equal(
      await countByCard(database, "poketrace_market_snapshots", staleCardId),
      1,
    );
    assert.equal(
      await countByCard(
        database,
        "poketrace_graded_price_history",
        staleCardId,
      ),
      1,
    );
  } finally {
    database.close();
  }
});

test("a complete provider crawl deletes missing singles and all their price histories", async () => {
  const database = await createDatabase();
  await seedCard(database, makeCard(savedCardId, "Saved single", 100));
  await seedCard(database, makeCard(staleCardId, "Discontinued single", 100));
  await seedPriceHistory(database, staleCardId);

  try {
    const result = await refreshPokeTraceSinglesCatalog(
      options(database, async () => ({
        data: [makeCard(savedCardId, "Saved single updated", 125)],
        pagination: { hasMore: false, nextCursor: null },
      })),
    );

    assert.equal(result.complete, true);
    assert.equal(result.removed, 1);
    for (const table of [
      "poketrace_tcg_market_prices",
      "poketrace_market_snapshots",
      "poketrace_graded_price_history",
    ]) {
      assert.equal(await countByCard(database, table, staleCardId), 0, table);
    }
    const stale = await database.execute({
      sql: "SELECT id FROM poketrace_cards WHERE id = ?",
      args: [staleCardId],
    });
    const saved = await database.execute({
      sql: "SELECT name FROM poketrace_cards WHERE id = ?",
      args: [savedCardId],
    });
    assert.equal(stale.rows.length, 0);
    assert.equal(saved.rows[0]?.name, "Saved single updated");
  } finally {
    database.close();
  }
});

test("reports stale singles deleted before cleanup is interrupted", async () => {
  const database = await createDatabase();
  const staleIds = Array.from({ length: 201 }, (_, index) => `stale-${index}`);
  await database.batch(
    staleIds.map((id) => cardUpsert(makeCard(id, "Discontinued single", 100))),
    "write",
  );

  let lockChecks = 0;
  let reportedRemoved = 0;
  try {
    await assert.rejects(
      refreshPokeTraceSinglesCatalog({
        ...options(database, async () => ({
          data: [makeCard(savedCardId, "Saved single", 125)],
          pagination: { hasMore: false, nextCursor: null },
        })),
        assertHeld: () => {
          lockChecks += 1;
          if (lockChecks === 5) throw new Error("cleanup interrupted");
        },
        onProgress: ({ removed }) => {
          reportedRemoved = removed;
        },
      }),
      /cleanup interrupted/,
    );

    assert.equal(reportedRemoved, 200);
    const remainingStale = await database.execute(
      "SELECT COUNT(*) AS count FROM poketrace_cards WHERE id LIKE 'stale-%'",
    );
    assert.equal(Number(remainingStale.rows[0]?.count), 1);
  } finally {
    database.close();
  }
});
