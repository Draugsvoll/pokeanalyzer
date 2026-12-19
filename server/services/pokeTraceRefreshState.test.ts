import assert from "node:assert/strict";
import test from "node:test";
import { createClient } from "@libsql/client";
import {
  isWithinPokeTraceRefreshCooldown,
  lastPokeTraceRefreshRunAt,
  POKETRACE_REFRESH_COOLDOWN_MS,
  recordPokeTraceRefreshRun,
  runPokeTraceRefreshWithCooldown,
} from "./pokeTraceRefreshState.js";

test("refresh cooldown applies to a recent script run and expires at ten hours", () => {
  const now = Date.parse("2026-12-18T20:00:00.000Z");

  assert.equal(
    isWithinPokeTraceRefreshCooldown(
      new Date(now - POKETRACE_REFRESH_COOLDOWN_MS + 1).toISOString(),
      now,
    ),
    true,
  );
  assert.equal(
    isWithinPokeTraceRefreshCooldown(
      new Date(now - POKETRACE_REFRESH_COOLDOWN_MS).toISOString(),
      now,
    ),
    false,
  );
  assert.equal(isWithinPokeTraceRefreshCooldown(null, now), false);
  assert.equal(isWithinPokeTraceRefreshCooldown("invalid", now), false);
  assert.equal(
    isWithinPokeTraceRefreshCooldown(new Date(now + 1).toISOString(), now),
    false,
  );
});

test("recording a refresh run replaces the stored last-run timestamp", async () => {
  const database = createClient({ url: ":memory:" });
  await database.execute(`
    CREATE TABLE poketrace_daily_refresh_state (
      name TEXT PRIMARY KEY,
      last_run_at TEXT NOT NULL
    )
  `);

  try {
    assert.equal(await lastPokeTraceRefreshRunAt(database), null);
    await recordPokeTraceRefreshRun(database, "2026-12-18T08:00:00.000Z");
    await recordPokeTraceRefreshRun(database, "2026-12-18T09:00:00.000Z");
    assert.equal(
      await lastPokeTraceRefreshRunAt(database),
      "2026-12-18T09:00:00.000Z",
    );
    await assert.rejects(
      recordPokeTraceRefreshRun(database, "not-a-date"),
      /valid date/,
    );
  } finally {
    database.close();
  }
});

test("a recent run refreshes saved products without invoking discovery", async () => {
  const database = createClient({ url: ":memory:" });
  await database.execute(`
    CREATE TABLE poketrace_daily_refresh_state (
      name TEXT PRIMARY KEY,
      last_run_at TEXT NOT NULL
    )
  `);
  const previousRunTime = Date.parse("2026-12-18T08:00:00.000Z");
  const currentRunTime = previousRunTime + 60 * 60 * 1000;
  await recordPokeTraceRefreshRun(
    database,
    new Date(previousRunTime).toISOString(),
  );
  let savedRefreshCalls = 0;
  let discoveryCalls = 0;

  try {
    const result = await runPokeTraceRefreshWithCooldown(
      database,
      currentRunTime,
      async (elapsed) => {
        savedRefreshCalls += 1;
        assert.equal(elapsed, 60 * 60 * 1000);
        return "saved products refreshed";
      },
      async () => {
        discoveryCalls += 1;
        return "catalog discovered";
      },
      (result) => result === "saved products refreshed",
    );

    assert.deepEqual(result, {
      mode: "saved",
      elapsedSinceLastRunMs: 60 * 60 * 1000,
      result: "saved products refreshed",
    });
    assert.equal(savedRefreshCalls, 1);
    assert.equal(discoveryCalls, 0);
    assert.equal(
      await lastPokeTraceRefreshRunAt(database),
      new Date(currentRunTime).toISOString(),
    );
  } finally {
    database.close();
  }
});

test("failed or partial saved refreshes do not reset the discovery cooldown", async () => {
  const database = createClient({ url: ":memory:" });
  await database.execute(`
    CREATE TABLE poketrace_daily_refresh_state (
      name TEXT PRIMARY KEY,
      last_run_at TEXT NOT NULL
    )
  `);
  const previousRunTime = Date.parse("2026-12-18T08:00:00.000Z");
  const currentRunTime = previousRunTime + 60 * 60 * 1000;
  const previousRunAt = new Date(previousRunTime).toISOString();
  await recordPokeTraceRefreshRun(database, previousRunAt);

  try {
    for (const outcome of [
      { exitCode: 1, result: "FAILED" },
      { exitCode: 0, result: "PARTIAL SUCCESS" },
    ]) {
      const refreshResult = await runPokeTraceRefreshWithCooldown(
        database,
        currentRunTime,
        async () => outcome,
        async () => {
          assert.fail("Discovery should not run during cooldown");
        },
        (result) => result.exitCode === 0 && result.result === "SUCCESS",
      );

      assert.equal(refreshResult.mode, "saved");
      assert.equal(await lastPokeTraceRefreshRunAt(database), previousRunAt);
    }
  } finally {
    database.close();
  }
});

test("a failed discovery attempt still records its run time", async () => {
  const database = createClient({ url: ":memory:" });
  await database.execute(`
    CREATE TABLE poketrace_daily_refresh_state (
      name TEXT PRIMARY KEY,
      last_run_at TEXT NOT NULL
    )
  `);
  const currentRunTime = Date.parse("2026-12-18T08:00:00.000Z");

  try {
    await assert.rejects(
      runPokeTraceRefreshWithCooldown(
        database,
        currentRunTime,
        async () => "saved refresh",
        async () => {
          throw new Error("provider failed");
        },
        () => true,
      ),
      /provider failed/,
    );
    assert.equal(
      await lastPokeTraceRefreshRunAt(database),
      new Date(currentRunTime).toISOString(),
    );
  } finally {
    database.close();
  }
});
