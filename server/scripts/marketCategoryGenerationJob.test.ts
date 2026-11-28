import assert from "node:assert/strict";
import test from "node:test";
import { createClient } from "@libsql/client";
import { migratePokeTraceDatabase } from "../db/pokeTraceDb.js";
import {
  ensureMarketCategoriesStore,
  loadMarketCategories,
  saveMarketCategories,
} from "../services/marketCategories.js";
import { runMarketCategoryGeneration } from "./marketCategoryGenerationJob.js";

async function createDatabase() {
  const database = createClient({ url: "file::memory:" });
  await migratePokeTraceDatabase(database);
  await ensureMarketCategoriesStore(database);
  return database;
}

test("market category generation saves while holding the maintenance lock", async () => {
  const database = await createDatabase();
  const legacyPayload = {
    schemaVersion: 1 as const,
    generatedAt: "2026-09-24T12:00:00.000Z",
    categories: [
      {
        id: "daily-tcg-near-mint-gainers",
        status: "ready" as const,
        title: "Daily TCGPlayer Near Mint gainers",
      },
    ],
  } as Parameters<typeof saveMarketCategories>[1];
  await saveMarketCategories(database, legacyPayload);

  const payload = await runMarketCategoryGeneration(database);
  const storedPayload = await loadMarketCategories(database);
  const storedTimeframeCategories = storedPayload?.categories.slice(1) ?? [];

  assert.equal(payload?.categories.length, 10);
  assert.equal(storedPayload?.generatedAt, legacyPayload.generatedAt);
  assert.equal(storedPayload?.categories.length, 11);
  assert.deepEqual(storedPayload?.categories[0], legacyPayload.categories[0]);
  assert.deepEqual(
    storedTimeframeCategories.map(({ id }) => id),
    payload?.categories.map(({ id }) => id),
  );
  assert.equal(
    (storedTimeframeCategories[0] as { generatedAt?: string } | undefined)
      ?.generatedAt,
    payload?.generatedAt,
  );
  database.close();
});

test("market category generation preserves stored data when the lock is occupied", async () => {
  const database = await createDatabase();
  const existing = {
    schemaVersion: 1 as const,
    generatedAt: "2026-09-24T12:00:00.000Z",
    categories: [],
  };
  await saveMarketCategories(database, existing);
  await database.execute(`
    INSERT INTO poketrace_job_locks (name, token, expires_at)
    VALUES ('poketrace-maintenance', 'another-job', unixepoch('now') + 120)
  `);

  const payload = await runMarketCategoryGeneration(database);

  assert.equal(payload, null);
  assert.deepEqual(await loadMarketCategories(database), existing);
  database.close();
});
