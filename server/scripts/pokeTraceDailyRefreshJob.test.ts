import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";
import test from "node:test";
import { createClient } from "@libsql/client";
import {
  ensurePokeTraceCatalogStore,
  loadStoredPokeTraceCatalog,
} from "../services/pokeTraceCatalogStore.js";
import { completePokeTraceDailyRefresh } from "./pokeTraceDailyRefreshJob.js";
import {
  ensurePokeTraceFilterOptionsStore,
  loadStoredPokeTraceFilterOptions,
} from "../services/pokeTraceFilterOptionsStore.js";
import type { PokeTraceCard } from "../services/pokeTraceApi.js";

const execFileAsync = promisify(execFile);

async function seedCronTestDatabase(databaseUrl: string, holdLock = false) {
  const seedScript = `
    import { createClient } from "@libsql/client";

    const database = createClient({
      url: process.env.POKETRACE_CRON_TEST_DATABASE_URL,
    });
    try {
      await database.execute(\`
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
          tcg_market_comparisons TEXT NOT NULL DEFAULT '{}',
          market_price_history TEXT,
          market_price_history_fetched_at TEXT
        )
      \`);
      await database.execute({
        sql: \`
          INSERT INTO poketrace_cards
            (id, name, set_name, raw_json, price_refreshed_at)
          VALUES (?, ?, ?, ?, ?)
        \`,
        args: [
          "cron-card",
          "Cron Test Card",
          "Cron Test Set",
          JSON.stringify({
            currency: "USD",
            prices: { NEAR_MINT: { US: { tcgplayer: { avg: 10 } } } },
          }),
          "2999-01-01T00:00:00.000Z",
        ],
      });
      if (process.env.POKETRACE_CRON_TEST_HOLD_LOCK === "true") {
        await database.execute(\`
          CREATE TABLE poketrace_job_locks (
            name TEXT PRIMARY KEY,
            token TEXT NOT NULL,
            expires_at INTEGER NOT NULL
          )
        \`);
        await database.execute(\`
          INSERT INTO poketrace_job_locks (name, token, expires_at)
          VALUES ('poketrace-maintenance', 'held-by-test', unixepoch('now') + 3600)
        \`);
      }
    } finally {
      database.close();
    }
  `;

  await execFileAsync(
    process.execPath,
    ["--input-type=module", "--eval", seedScript],
    {
      cwd: process.cwd(),
      env: {
        ...process.env,
        POKETRACE_CRON_TEST_DATABASE_URL: databaseUrl,
        POKETRACE_CRON_TEST_HOLD_LOCK: String(holdLock),
      },
    },
  );
}

async function seedRecentRefreshRun(databaseUrl: string) {
  const seedScript = `
    import { createClient } from "@libsql/client";

    const database = createClient({
      url: process.env.POKETRACE_CRON_TEST_DATABASE_URL,
    });
    try {
      await database.execute("CREATE TABLE IF NOT EXISTS poketrace_daily_refresh_state (name TEXT PRIMARY KEY, last_run_at TEXT NOT NULL)");
      await database.execute({
        sql: "INSERT INTO poketrace_daily_refresh_state (name, last_run_at) VALUES (?, ?) ON CONFLICT(name) DO UPDATE SET last_run_at = excluded.last_run_at",
        args: ["singles-catalog", new Date().toISOString()],
      });
    } finally {
      database.close();
    }
  `;

  await execFileAsync(
    process.execPath,
    ["--input-type=module", "--eval", seedScript],
    {
      cwd: process.cwd(),
      env: {
        ...process.env,
        POKETRACE_CRON_TEST_DATABASE_URL: databaseUrl,
      },
    },
  );
}

test("a successful daily refresh stores the regenerated catalog before completing", async () => {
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
      raw_json TEXT NOT NULL,
      tcg_market_comparisons TEXT NOT NULL DEFAULT '{}'
    )
  `);
  await ensurePokeTraceCatalogStore(database);
  await ensurePokeTraceFilterOptionsStore(database);
  await database.execute({
    sql: `
      INSERT INTO poketrace_cards
        (id, name, card_number, set_name, rarity, variant, image_url, raw_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    args: [
      "refreshed-card",
      "Charizard",
      "004/102",
      "Base Set",
      "Holo Rare",
      "Unlimited Holofoil",
      "https://example.test/charizard.webp",
      JSON.stringify({
        currency: "USD",
        prices: { NEAR_MINT: { US: { tcgplayer: { avg: 420 } } } },
      }),
    ],
  });

  let lockChecks = 0;
  const completion = await completePokeTraceDailyRefresh(
    database,
    () => {
      lockChecks += 1;
    },
    0,
  );
  const storedCatalog = await loadStoredPokeTraceCatalog(database);
  const storedFilterOptions = await loadStoredPokeTraceFilterOptions(database);

  assert.deepEqual(completion, { catalogCards: 1, result: "SUCCESS" });
  assert.equal(lockChecks, 2);
  assert.equal(storedCatalog?.cards[0]?.id, "refreshed-card");
  assert.deepEqual(storedFilterOptions, {
    schemaVersion: 2,
    generatedAt: storedCatalog?.generatedAt,
    rarities: ["Holo Rare"],
    setNames: ["Base Set"],
    setSummaries: [
      {
        asOf: storedCatalog?.generatedAt,
        comparableCards: 0,
        currency: "USD",
        oneDayChangePercent: null,
        pricedCards: 1,
        setName: "Base Set",
        sevenDayChangePercent: null,
        thirtyDayChangePercent: null,
        uniqueCards: 1,
      },
    ],
  });
  database.close();
});

test("the daily refresh cron script regenerates the stored catalog", async () => {
  const temporaryDirectory = await mkdtemp(
    path.join(tmpdir(), "poketrace-daily-refresh-"),
  );
  const databasePath = path.join(temporaryDirectory, "poketrace.sqlite");
  const databaseUrl = `file:${databasePath.replaceAll("\\", "/")}`;

  try {
    await seedCronTestDatabase(databaseUrl);

    const { stdout } = await execFileAsync(
      process.execPath,
      [
        "--import",
        "tsx",
        path.resolve("server/scripts/refreshOldestPokeTraceCards.ts"),
        "1",
      ],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          POKETRACE_API_KEY: "test-api-key",
          POKETRACE_DATABASE_URL_V2: databaseUrl,
          POKETRACE_REQUEST_GAP_MS: "0",
        },
      },
    );

    assert.match(stdout, /Search catalog: 1 cards saved/);
    const verificationScript = `
      import { createClient } from "@libsql/client";

      const database = createClient({
        url: process.env.POKETRACE_CRON_TEST_DATABASE_URL,
      });
      try {
        const result = await database.execute(
          "SELECT payload_json FROM poketrace_filter_options WHERE id = 'current'",
        );
        console.log(result.rows[0]?.payload_json ?? "null");
      } finally {
        database.close();
      }
    `;
    const { stdout: storedOptionsJson } = await execFileAsync(
      process.execPath,
      ["--input-type=module", "--eval", verificationScript],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          POKETRACE_CRON_TEST_DATABASE_URL: databaseUrl,
        },
      },
    );
    const storedFilterOptions = JSON.parse(storedOptionsJson) as {
      setNames: string[];
    };
    assert.deepEqual(storedFilterOptions.setNames, ["Cron Test Set"]);
  } finally {
    await rm(temporaryDirectory, {
      force: true,
      maxRetries: 3,
      recursive: true,
      retryDelay: 100,
    });
  }
});

test("the v2 full discovery crawl adds new singles and removes absent ones", async () => {
  const temporaryDirectory = await mkdtemp(
    path.join(tmpdir(), "poketrace-daily-refresh-v2-discovery-"),
  );
  const databasePath = path.join(temporaryDirectory, "poketrace.sqlite");
  const databaseUrl = `file:${databasePath.replaceAll("\\", "/")}`;
  const existingCardId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
  const newCardId = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
  const absentCardId = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
  const providerCards: PokeTraceCard[] = [
    {
      id: existingCardId,
      name: "Updated saved single",
      cardNumber: "1/102",
      set: { name: "Test Set", slug: "test-set" },
      rarity: "Rare",
      game: "pokemon",
      market: "US",
      productType: "single",
      currency: "USD",
      lastUpdated: "2026-12-18T08:00:00.000Z",
      prices: {
        NEAR_MINT: {
          US: {
            tcgplayer: { avg: 25, low: 20, high: 30 },
            ebay: { avg: 26, low: 21, high: 31 },
          },
        },
      },
    },
    {
      id: newCardId,
      name: "New provider single",
      cardNumber: "2/102",
      set: { name: "Test Set", slug: "test-set" },
      rarity: "Uncommon",
      game: "pokemon",
      market: "US",
      productType: "single",
      currency: "USD",
      lastUpdated: "2026-12-18T08:00:00.000Z",
      prices: {
        NEAR_MINT: {
          US: {
            tcgplayer: { avg: 5, low: 3, high: 7 },
            ebay: { avg: 6, low: 4, high: 8 },
          },
        },
      },
    },
  ];

  try {
    const seedScript = `
      import { createClient } from "@libsql/client";
      import { pathToFileURL } from "node:url";

      const database = createClient({
        url: process.env.POKETRACE_CRON_TEST_DATABASE_URL,
      });
      try {
        const { migratePokeTraceDatabase } = await import(
          pathToFileURL(process.env.POKETRACE_TEST_MIGRATION_PATH).href
        );
        const { cardUpsert } = await import(
          pathToFileURL(process.env.POKETRACE_TEST_STORE_PATH).href
        );
        const cards = JSON.parse(process.env.POKETRACE_TEST_PROVIDER_CARDS);
        await migratePokeTraceDatabase(database);
        await database.batch(
          [
            cardUpsert({ ...cards[0], name: "Old saved name" }),
            cardUpsert({
              ...cards[1],
              id: process.env.POKETRACE_TEST_ABSENT_CARD_ID,
              name: "No longer at provider",
            }),
            {
              sql: "INSERT INTO poketrace_tcg_market_prices (card_id, recorded_at, market_price) VALUES (?, ?, ?)",
              args: [process.env.POKETRACE_TEST_ABSENT_CARD_ID, "2026-12-18", 10],
            },
            {
              sql: "INSERT INTO poketrace_market_snapshots (card_id, recorded_at, tcg) VALUES (?, ?, ?)",
              args: [
                process.env.POKETRACE_TEST_ABSENT_CARD_ID,
                "2026-12-18",
                JSON.stringify({ NEAR_MINT: { avg: 10 } }),
              ],
            },
            {
              sql: "INSERT INTO poketrace_graded_price_history (card_id, tier, payload_json, fetched_at) VALUES (?, ?, ?, ?)",
              args: [
                process.env.POKETRACE_TEST_ABSENT_CARD_ID,
                "PSA_10",
                "{}",
                "2026-12-18T08:00:00.000Z",
              ],
            },
          ],
          "write",
        );
      } finally {
        database.close();
      }
    `;
    await execFileAsync(
      process.execPath,
      ["--import", "tsx", "--input-type=module", "--eval", seedScript],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          POKETRACE_CRON_TEST_DATABASE_URL: databaseUrl,
          POKETRACE_TEST_MIGRATION_PATH: path.resolve(
            "server/db/pokeTraceDb.ts",
          ),
          POKETRACE_TEST_STORE_PATH: path.resolve(
            "server/services/pokeTraceStore.ts",
          ),
          POKETRACE_TEST_PROVIDER_CARDS: JSON.stringify(providerCards),
          POKETRACE_TEST_ABSENT_CARD_ID: absentCardId,
        },
      },
    );

    const mockProviderPath = path.join(temporaryDirectory, "mock-provider.mjs");
    await writeFile(
      mockProviderPath,
      `
        const cards = ${JSON.stringify(providerCards)};
        globalThis.fetch = async (input) => {
          const url = new URL(String(input));
          if (
            url.origin !== "https://api.poketrace.com" ||
            url.pathname !== "/v2/cards" ||
            url.searchParams.get("game") !== "pokemon" ||
            url.searchParams.get("market") !== "US" ||
            url.searchParams.get("product_type") !== "single" ||
            url.searchParams.get("limit") !== "20"
          ) {
            throw new Error("Unexpected PokeTrace request: " + url);
          }
          return Response.json({
            data: cards,
            pagination: { hasMore: false, nextCursor: null },
          });
        };
      `,
    );

    const { stdout } = await execFileAsync(
      process.execPath,
      [
        "--import",
        "tsx",
        "--import",
        pathToFileURL(mockProviderPath).href,
        path.resolve("server/scripts/refreshOldestPokeTraceCards-v2.ts"),
        "10",
      ],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          POKETRACE_API_KEY: "test-api-key",
          POKETRACE_DATABASE_URL_V2: databaseUrl,
          POKETRACE_REQUEST_GAP_MS: "0",
        },
      },
    );

    assert.match(stdout, /Mode: full catalog crawl/);
    assert.match(stdout, /Result: SUCCESS/);
    assert.match(stdout, /Pages fetched: 1/);
    assert.match(stdout, /Products processed: 2/);
    assert.match(stdout, /Products added or refreshed: 2/);
    assert.match(stdout, /Obsolete singles and related history removed: 1/);

    const verificationScript = `
      import { createClient } from "@libsql/client";
      import { pathToFileURL } from "node:url";

      const database = createClient({
        url: process.env.POKETRACE_CRON_TEST_DATABASE_URL,
      });
      try {
        const { loadStoredPokeTraceCatalog } = await import(
          pathToFileURL(process.env.POKETRACE_TEST_CATALOG_STORE_PATH).href
        );
        const cards = await database.execute(
          "SELECT id, name FROM poketrace_cards ORDER BY id",
        );
        const catalog = await loadStoredPokeTraceCatalog(database);
        const historyCounts = {};
        for (const table of [
          "poketrace_tcg_market_prices",
          "poketrace_market_snapshots",
          "poketrace_graded_price_history",
        ]) {
          const result = await database.execute({
            sql: "SELECT COUNT(*) AS count FROM " + table + " WHERE card_id = ?",
            args: [process.env.POKETRACE_TEST_ABSENT_CARD_ID],
          });
          historyCounts[table] = Number(result.rows[0]?.count ?? 0);
        }
        console.log(JSON.stringify({
          cards: cards.rows.map((row) => [row.id, row.name]),
          catalogIds: catalog?.cards.map((card) => card.id).sort() ?? null,
          historyCounts,
        }));
      } finally {
        database.close();
      }
    `;
    const { stdout: verificationJson } = await execFileAsync(
      process.execPath,
      ["--import", "tsx", "--input-type=module", "--eval", verificationScript],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          POKETRACE_CRON_TEST_DATABASE_URL: databaseUrl,
          POKETRACE_TEST_CATALOG_STORE_PATH: path.resolve(
            "server/services/pokeTraceCatalogStore.ts",
          ),
          POKETRACE_TEST_ABSENT_CARD_ID: absentCardId,
        },
      },
    );
    const persisted = JSON.parse(verificationJson) as {
      cards: [string, string][];
      catalogIds: string[] | null;
      historyCounts: Record<string, number>;
    };
    assert.deepEqual(persisted.cards, [
      [existingCardId, "Updated saved single"],
      [newCardId, "New provider single"],
    ]);
    assert.deepEqual(persisted.catalogIds, [existingCardId, newCardId].sort());
    assert.deepEqual(persisted.historyCounts, {
      poketrace_tcg_market_prices: 0,
      poketrace_market_snapshots: 0,
      poketrace_graded_price_history: 0,
    });
  } finally {
    await rm(temporaryDirectory, {
      force: true,
      maxRetries: 3,
      recursive: true,
      retryDelay: 100,
    });
  }
});

test("the v2 cooldown fallback reports the catalog generated by its child refresher", async () => {
  const temporaryDirectory = await mkdtemp(
    path.join(tmpdir(), "poketrace-daily-refresh-v2-fallback-"),
  );
  const databasePath = path.join(temporaryDirectory, "poketrace.sqlite");
  const databaseUrl = `file:${databasePath.replaceAll("\\", "/")}`;

  try {
    await seedCronTestDatabase(databaseUrl);
    await seedRecentRefreshRun(databaseUrl);

    const { stdout } = await execFileAsync(
      process.execPath,
      [
        "--import",
        "tsx",
        path.resolve("server/scripts/refreshOldestPokeTraceCards-v2.ts"),
        "1",
      ],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          POKETRACE_API_KEY: "test-api-key",
          POKETRACE_DATABASE_URL_V2: databaseUrl,
          POKETRACE_REQUEST_GAP_MS: "0",
        },
      },
    );

    const parentSummaryStart = stdout.indexOf(
      "=== PokeTrace singles refresh v2 summary ===",
    );
    assert.notEqual(parentSummaryStart, -1);
    const parentSummary = stdout.slice(parentSummaryStart);
    assert.match(parentSummary, /Mode: saved-card refresh/);
    assert.match(parentSummary, /Saved products selected: 0/);
    assert.match(parentSummary, /Saved products updated: 0/);
    assert.match(parentSummary, /Saved products deferred: 0/);
    assert.match(parentSummary, /TCG market snapshots saved: 0/);
    assert.match(parentSummary, /Retry attempts: 0/);
    assert.match(parentSummary, /Search catalog: 1 cards saved/);
    assert.doesNotMatch(parentSummary, /Provider products returned:/);
    assert.doesNotMatch(parentSummary, /Search catalog: not generated/);
  } finally {
    await rm(temporaryDirectory, {
      force: true,
      maxRetries: 3,
      recursive: true,
      retryDelay: 100,
    });
  }
});

test("the daily refresh cron script fails when the maintenance lock is held", async () => {
  const temporaryDirectory = await mkdtemp(
    path.join(tmpdir(), "poketrace-daily-refresh-lock-"),
  );
  const databasePath = path.join(temporaryDirectory, "poketrace.sqlite");
  const databaseUrl = `file:${databasePath.replaceAll("\\", "/")}`;

  try {
    await seedCronTestDatabase(databaseUrl, true);

    await assert.rejects(
      execFileAsync(
        process.execPath,
        [
          "--import",
          "tsx",
          path.resolve("server/scripts/refreshOldestPokeTraceCards.ts"),
          "1",
        ],
        {
          cwd: process.cwd(),
          env: {
            ...process.env,
            POKETRACE_API_KEY: "test-api-key",
            POKETRACE_DATABASE_URL_V2: databaseUrl,
            POKETRACE_REQUEST_GAP_MS: "0",
          },
        },
      ),
      (error: unknown) => {
        const failure = error as {
          code?: number;
          stderr?: string;
          stdout?: string;
        };
        assert.equal(failure.code, 1);
        assert.match(
          failure.stderr ?? "",
          /PokeTrace maintenance lock is already held; refresh not started/,
        );
        assert.match(failure.stdout ?? "", /Result: FAILED/);
        return true;
      },
    );
  } finally {
    await rm(temporaryDirectory, {
      force: true,
      maxRetries: 3,
      recursive: true,
      retryDelay: 100,
    });
  }
});
