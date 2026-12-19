import "dotenv/config";
import { spawn } from "node:child_process";
import path from "node:path";
import { DEFAULT_POKETRACE_REQUEST_GAP_MS } from "../config/pokeTraceRequests.js";
import {
  assertExplicitPokeTraceDatabaseTarget,
  ensurePokeTraceReady,
  pokeTraceDb,
} from "../db/pokeTraceDb.js";
import {
  fetchPokeTracePage,
  PokeTraceDailyLimitError,
  PokeTraceHttpError,
  type PokeTraceRetryEvent,
} from "../services/pokeTraceApi.js";
import {
  POKETRACE_REFRESH_COOLDOWN_MS,
  runPokeTraceRefreshWithCooldown,
} from "../services/pokeTraceRefreshState.js";
import { loadStoredPokeTraceCatalog } from "../services/pokeTraceCatalogStore.js";
import { refreshPokeTraceSinglesCatalog } from "../services/pokeTraceSinglesCatalogRefresh.js";
import { withPokeTraceJobLock } from "./pokeTraceJobLock.js";
import { completePokeTraceDailyRefresh } from "./pokeTraceDailyRefreshJob.js";
import {
  formatPokeTraceSavedRefreshDeferredStage,
  isPokeTraceSavedRefreshSummaryMessage,
  type PokeTraceSavedRefreshSummary,
} from "./pokeTraceSavedRefreshSummary.js";
import {
  sendPokeTraceDailyJobSummary,
  type PokeTraceDailyJobSummary,
} from "./pokeTraceDailyJobSummary.js";

const apiKey = process.env.POKETRACE_API_KEY?.trim();

function integerSetting(
  value: string | undefined,
  fallback: number,
  minimum: number,
  maximum: number,
  label: string,
) {
  const parsed = Number(value ?? fallback);
  if (!Number.isSafeInteger(parsed) || parsed < minimum || parsed > maximum) {
    throw new Error(
      `${label} must be an integer between ${minimum} and ${maximum}`,
    );
  }
  return parsed;
}

const recordedAt = new Date().toISOString().slice(0, 10);
const startedAt = Date.now();
let limit = 50_000;
let retentionDays = 40;
const marketSnapshotRetentionDays = 35;
let requestGapMs = DEFAULT_POKETRACE_REQUEST_GAP_MS;
let lastRequestAt = 0;

const stats = {
  pages: 0,
  returned: 0,
  processed: 0,
  refreshed: 0,
  skippedSameDay: 0,
  snapshots: 0,
  marketSnapshots: 0,
  withoutMarketPrice: 0,
  removed: 0,
  catalogCards: null as number | null,
  savedRefresh: null as PokeTraceSavedRefreshSummary | null,
  fatalError: null as string | null,
  mode: "full catalog crawl",
};
let currentStage = "Validate refresh configuration";
let failedAt: string | null = null;
let statusNote: string | null = null;

function timestamp() {
  return new Date().toISOString();
}

function logRetry(event: PokeTraceRetryEvent) {
  console.warn(
    `[WARNING ${timestamp()}] ${event.resource} failed: ${event.reason}`,
  );
  console.warn(
    `  Retry: ${event.attempt}/${event.maxAttempts} in ${event.delayMs}ms`,
  );
}

async function paced<T>(request: () => Promise<T>) {
  const waitMs = Math.max(0, requestGapMs - (Date.now() - lastRequestAt));
  if (waitMs) await new Promise((resolve) => setTimeout(resolve, waitMs));
  lastRequestAt = Date.now();
  return request();
}

async function runSavedSinglesRefresh(): Promise<{
  exitCode: number;
  summary: PokeTraceSavedRefreshSummary | null;
}> {
  return await new Promise((resolve) => {
    let summary: PokeTraceSavedRefreshSummary | null = null;
    let settled = false;
    const finish = (exitCode: number) => {
      if (settled) return;
      settled = true;
      resolve({ exitCode, summary });
    };
    const child = spawn(
      process.execPath,
      [
        "--import",
        "tsx",
        path.resolve("server/scripts/refreshOldestPokeTraceCards.ts"),
        ...process.argv.slice(2),
      ],
      {
        env: {
          ...process.env,
          POKETRACE_REFRESH_RECENT_CUTOFF_AT: new Date(
            Date.now() - POKETRACE_REFRESH_COOLDOWN_MS,
          ).toISOString(),
        },
        stdio: ["inherit", "inherit", "inherit", "ipc"],
        windowsHide: true,
      },
    );
    child.on("message", (message: unknown) => {
      if (isPokeTraceSavedRefreshSummaryMessage(message)) {
        summary = message.summary;
      }
    });
    child.once("error", (error) => {
      console.error(
        `Could not start the saved-card refresher: ${error.message}`,
      );
      finish(1);
    });
    child.once("close", (code, signal) => {
      if (signal) {
        console.error(`Saved-card refresh stopped by signal ${signal}`);
        finish(1);
        return;
      }
      finish(code ?? 1);
    });
  });
}

async function runFullCatalogRefresh(apiKey: string) {
  currentStage = "Acquire the singles refresh lock";
  const acquired = await withPokeTraceJobLock(
    async (assertHeld) => {
      const crawl = await refreshPokeTraceSinglesCatalog({
        database: pokeTraceDb,
        fetchPage: (cursor) =>
          paced(() =>
            fetchPokeTracePage(apiKey, cursor ? { cursor } : {}, {
              onRetry: logRetry,
            }),
          ),
        recordedAt,
        limit,
        retentionDays,
        marketSnapshotRetentionDays,
        assertHeld,
        onStage: (stage) => {
          currentStage = stage;
        },
        onProgress: (progress) => {
          Object.assign(stats, progress);
          console.log(
            `[PROGRESS ${timestamp()}] Scanned ${progress.processed} provider singles; added/refreshed ${progress.refreshed}; skipped already refreshed today ${progress.skippedSameDay}; snapshots ${progress.snapshots}`,
          );
        },
      });
      Object.assign(stats, crawl);

      if (!crawl.complete) {
        statusNote =
          "The provider crawl reached its configured card limit; obsolete singles were retained.";
        console.warn(
          "The configured card limit stopped the provider crawl early; obsolete singles were retained",
        );
        process.exitCode = 1;
      }

      assertHeld();
      currentStage = "Regenerate the singles search catalog";
      const completion = await completePokeTraceDailyRefresh(
        pokeTraceDb,
        assertHeld,
        0,
      );
      stats.catalogCards = completion.catalogCards;
      result = crawl.complete ? completion.result : "PARTIAL SUCCESS";
    },
    pokeTraceDb,
    { leaseSeconds: 300 },
  );

  if (!acquired) {
    currentStage = "Acquire the singles refresh lock";
    throw new Error(
      "PokeTrace maintenance lock is already held; refresh not started",
    );
  }
}

function printSummary(result: string) {
  console.log("");
  console.log("=== PokeTrace singles refresh v2 summary ===");
  console.log(`Result: ${result}`);
  console.log(`Date: ${recordedAt}`);
  console.log(`Mode: ${stats.mode}`);
  if (failedAt) console.log(`Failed at: ${failedAt}`);
  if (stats.fatalError) console.log(`Error: ${stats.fatalError}`);
  if (statusNote) console.log(`Note: ${statusNote}`);
  if (stats.savedRefresh) {
    console.log(`Saved products selected: ${stats.savedRefresh.selected}`);
    console.log(`Saved products updated: ${stats.savedRefresh.refreshed}`);
    console.log(`Saved products deferred: ${stats.savedRefresh.deferred}`);
    for (const deferred of stats.savedRefresh.deferredByStage) {
      console.log(`  - ${formatPokeTraceSavedRefreshDeferredStage(deferred)}`);
    }
    console.log(`TCG market snapshots saved: ${stats.savedRefresh.snapshots}`);
    console.log(
      `Additional market snapshots saved: ${stats.savedRefresh.marketSnapshots}`,
    );
    console.log(
      `Updated without TCG market price: ${stats.savedRefresh.withoutMarketPrice}`,
    );
    console.log(
      `Selected without TCGPlayer reference: ${stats.savedRefresh.withoutTcgplayerRef}`,
    );
    console.log(
      `Individual fallbacks after incomplete batch: ${stats.savedRefresh.batchFallbacks}`,
    );
    console.log(`Retry attempts: ${stats.savedRefresh.retryAttempts}`);
  } else if (stats.mode === "full catalog crawl") {
    console.log(`Provider products returned: ${stats.returned}`);
    console.log(`Products processed: ${stats.processed}`);
    console.log(`Products added or refreshed: ${stats.refreshed}`);
    console.log(
      `Already refreshed today; writes skipped: ${stats.skippedSameDay}`,
    );
    console.log(`Pages fetched: ${stats.pages}`);
    console.log(`TCG market snapshots saved: ${stats.snapshots}`);
    console.log(`Additional market snapshots saved: ${stats.marketSnapshots}`);
    console.log(
      `Updated without TCG market price: ${stats.withoutMarketPrice}`,
    );
    console.log(
      `Obsolete singles and related history removed: ${stats.removed}`,
    );
  } else {
    console.log("Saved-card refresh details: unavailable");
  }
  console.log(
    `Search catalog: ${stats.catalogCards === null ? "not generated" : `${stats.catalogCards} cards saved`}`,
  );
  console.log(`Duration: ${Math.round((Date.now() - startedAt) / 1000)}s`);
  console.log("============================================");
}

function dailyJobSummary(): PokeTraceDailyJobSummary {
  const details = [`Mode: ${stats.mode}`];
  if (stats.savedRefresh) {
    details.push(
      `Saved singles updated ${stats.savedRefresh.refreshed} of ${stats.savedRefresh.selected}; ${stats.savedRefresh.deferred} deferred; ${stats.savedRefresh.snapshots} TCG snapshots saved.`,
    );
    for (const deferred of stats.savedRefresh.deferredByStage) {
      details.push(formatPokeTraceSavedRefreshDeferredStage(deferred));
    }
  } else {
    details.push(
      `Provider singles processed ${stats.processed}; ${stats.refreshed} added or refreshed; ${stats.removed} obsolete singles removed.`,
    );
  }
  details.push(
    `Search catalog: ${stats.catalogCards === null ? "not generated" : `${stats.catalogCards} cards saved`}.`,
  );
  if (statusNote) details.push(statusNote);

  return {
    job: "singles",
    result,
    failedAt,
    error: stats.fatalError,
    details,
  };
}

let result: PokeTraceDailyJobSummary["result"] = "FAILED";
try {
  if (!apiKey) throw new Error("Set POKETRACE_API_KEY before refreshing cards");
  currentStage = "Validate refresh settings and database target";
  assertExplicitPokeTraceDatabaseTarget();
  limit = integerSetting(
    process.argv[2] ?? process.env.POKETRACE_DAILY_CARD_LIMIT,
    limit,
    1,
    50_000,
    "Refresh limit",
  );
  retentionDays = integerSetting(
    process.env.POKETRACE_PRICE_HISTORY_RETENTION_DAYS,
    retentionDays,
    31,
    730,
    "Price-history retention",
  );
  requestGapMs = integerSetting(
    process.env.POKETRACE_REQUEST_GAP_MS,
    requestGapMs,
    0,
    60_000,
    "PokeTrace request gap",
  );

  console.log("=== PokeTrace daily singles refresh v2 started ===");
  console.log(`Date: ${recordedAt}`);
  console.log(`Maximum cards: ${limit}`);
  currentStage = "Initialize the PokeTrace database";
  await ensurePokeTraceReady();

  currentStage = "Check the cooldown and record the run start";
  await runPokeTraceRefreshWithCooldown(
    pokeTraceDb,
    Date.now(),
    async (elapsedSinceLastRun) => {
      currentStage = "Refresh saved singles";
      stats.mode = "saved-card refresh; previous script run was recent";
      console.log(
        `The singles refresh script ran ${Math.round(elapsedSinceLastRun / 60_000)} minutes ago; skipping discovery crawl`,
      );
      const savedRefresh = await runSavedSinglesRefresh();
      stats.savedRefresh = savedRefresh.summary;
      result =
        savedRefresh.summary?.result ??
        (savedRefresh.exitCode === 0 ? "SUCCESS" : "FAILED");
      if (savedRefresh.summary) {
        stats.catalogCards = savedRefresh.summary.catalogCards;
        stats.fatalError = savedRefresh.summary.fatalError;
        failedAt = savedRefresh.summary.failedAt;
      }

      if (savedRefresh.exitCode === 0 && stats.catalogCards === null) {
        currentStage = "Load the saved search catalog for the run summary";
        const catalog = await loadStoredPokeTraceCatalog(pokeTraceDb);
        stats.catalogCards = catalog?.cards.length ?? null;
      }

      if (savedRefresh.exitCode !== 0) {
        failedAt ??= currentStage;
        stats.fatalError ??= "Saved-card refresh exited with a failure status";
        process.exitCode = savedRefresh.exitCode;
      }
      return savedRefresh;
    },
    async () => {
      stats.mode = "full catalog crawl";
      currentStage = "Discover provider singles";
      await runFullCatalogRefresh(apiKey);
    },
    (savedRefresh) =>
      savedRefresh.exitCode === 0 &&
      (!savedRefresh.summary || savedRefresh.summary.result === "SUCCESS"),
  );
} catch (error) {
  failedAt ??= currentStage;
  stats.fatalError =
    error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  if (error instanceof PokeTraceDailyLimitError) {
    console.error(
      `[ERROR ${timestamp()}] PokeTrace daily quota exhausted; refresh stopped after preserving completed page updates`,
    );
  } else if (error instanceof PokeTraceHttpError) {
    console.error(
      `[ERROR ${timestamp()}] HTTP ${error.status}: ${error.message}`,
    );
  } else {
    console.error(`[ERROR ${timestamp()}] ${stats.fatalError}`);
  }
  console.error(`  Action: job stopped during: ${failedAt}`);
  process.exitCode = 1;
} finally {
  try {
    await sendPokeTraceDailyJobSummary(dailyJobSummary());
  } catch (error) {
    console.warn(
      `Could not send the singles status summary to the daily runner: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  printSummary(result);
  pokeTraceDb.close();
}
