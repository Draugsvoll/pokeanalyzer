import assert from "node:assert/strict";
import test from "node:test";
import { createClient } from "@libsql/client";
import {
  parseStoredMarketSummaryRows,
  saveMarketSummary,
} from "./marketSummaryStore.js";
import { PRIMARY_DATABASE_MIGRATIONS } from "./primaryDatabaseMigrations.js";

const marketSummary = {
  generatedAt: "2026-07-29T12:00:00.000Z",
  marketScore: null,
  marketScoreExplanation: ["The score stayed in the middle of the range."],
  marketTone: {
    headline: "Markets were mixed",
    label: "mixed",
  },
  keyThemesAndChanges: [],
  marketDrivers: [],
  segmentSummary: [],
  collectorOutlook: null,
  whatToWatch: [],
};

test("market summary storage appends reports to one JSON array", async () => {
  const client = createClient({ url: "file::memory:" });

  try {
    for (const migration of PRIMARY_DATABASE_MIGRATIONS) {
      await client.executeMultiple(migration.sql);
    }

    await saveMarketSummary(marketSummary, client);

    const updated = {
      ...marketSummary,
      generatedAt: "2026-07-30T12:00:00.000Z",
    };
    await saveMarketSummary(updated, client);

    const result = await client.execute(
      "SELECT payload_json, generated_at FROM market_summary_content",
    );
    assert.equal(result.rows.length, 1);
    assert.equal(result.rows[0]?.generated_at, updated.generatedAt);
    const reports = JSON.parse(String(result.rows[0]?.payload_json));
    assert.equal(Array.isArray(reports), true);
    assert.equal(reports.length, 2);
    assert.equal(reports[0]?.generatedAt, marketSummary.generatedAt);
    assert.equal(reports[1]?.generatedAt, updated.generatedAt);
  } finally {
    client.close();
  }
});

test("saving rejects a stored single report instead of wrapping it", async () => {
  const client = createClient({ url: "file::memory:" });

  try {
    for (const migration of PRIMARY_DATABASE_MIGRATIONS) {
      await client.executeMultiple(migration.sql);
    }
    await client.execute({
      sql: "INSERT INTO market_summary_content (id, payload_json, generated_at) VALUES (1, ?, ?)",
      args: [JSON.stringify(marketSummary), marketSummary.generatedAt],
    });

    const nextReport = {
      ...marketSummary,
      generatedAt: "2026-07-30T12:00:00.000Z",
    };
    await assert.rejects(
      saveMarketSummary(nextReport, client),
      /Stored market summary payload must be a JSON array/,
    );

    const result = await client.execute(
      "SELECT payload_json FROM market_summary_content WHERE id = 1",
    );
    assert.equal(
      String(result.rows[0]?.payload_json),
      JSON.stringify(marketSummary),
    );
  } finally {
    client.close();
  }
});

test("stored market summary JSON must be an array", () => {
  assert.deepEqual(
    parseStoredMarketSummaryRows([
      { payload_json: JSON.stringify([marketSummary]) },
    ]),
    { marketSummaries: [marketSummary] },
  );
  assert.deepEqual(parseStoredMarketSummaryRows([]), {
    marketSummaries: [],
  });
  assert.throws(
    () =>
      parseStoredMarketSummaryRows([
        { payload_json: JSON.stringify(marketSummary) },
      ]),
    /Stored market summary payload must be a JSON array/,
  );
});

test("stored market summary history is returned in full", () => {
  const updated = {
    ...marketSummary,
    generatedAt: "2026-07-30T12:00:00.000Z",
  };
  assert.deepEqual(
    parseStoredMarketSummaryRows([
      {
        payload_json: JSON.stringify([marketSummary, updated]),
      },
    ]),
    { marketSummaries: [marketSummary, updated] },
  );
});
