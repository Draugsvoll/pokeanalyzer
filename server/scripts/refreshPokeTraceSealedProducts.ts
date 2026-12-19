import "dotenv/config";
import {
  assertExplicitPokeTraceDatabaseTarget,
  ensurePokeTraceReady,
  pokeTraceDb,
} from "../db/pokeTraceDb.js";
import { PokeTraceDailyLimitError } from "../services/pokeTraceApi.js";
import { withPokeTraceJobLock } from "./pokeTraceJobLock.js";
import {
  refreshPokeTraceSealedProducts,
  type PokeTraceSealedRefreshCheckpoint,
} from "./pokeTraceSealedRefreshJob.js";
import {
  sendPokeTraceDailyJobSummary,
  type PokeTraceDailyJobSummary,
} from "./pokeTraceDailyJobSummary.js";

const startedAt = Date.now();
let result: PokeTraceDailyJobSummary["result"] = "FAILED";
let currentStage = "Validate refresh configuration";
let failedAt: string | null = null;
let fatalError: string | null = null;
let details: string[] = [];
let lastCheckpoint: PokeTraceSealedRefreshCheckpoint | undefined;

try {
  const apiKey = process.env.POKETRACE_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Set POKETRACE_API_KEY before refreshing sealed products");
  }
  currentStage = "Validate database target";
  assertExplicitPokeTraceDatabaseTarget();
  currentStage = "Initialize the PokeTrace database";
  await ensurePokeTraceReady();

  let summary:
    Awaited<ReturnType<typeof refreshPokeTraceSealedProducts>> | undefined;
  currentStage = "Acquire the sealed-products refresh lock";
  const acquired = await withPokeTraceJobLock(async (assertHeld) => {
    summary = await refreshPokeTraceSealedProducts(
      apiKey,
      new Date().toISOString().slice(0, 10),
      assertHeld,
      {
        database: pokeTraceDb,
        onStage: (stage) => {
          currentStage = stage;
        },
        onCheckpoint: (checkpoint) => {
          lastCheckpoint = checkpoint;
        },
      },
    );
  });
  if (!acquired) {
    throw new Error(
      "PokeTrace maintenance lock is already held; sealed refresh not started",
    );
  }
  if (!summary) throw new Error("Sealed refresh did not return a result");

  result = "SUCCESS";
  details = [
    `${summary.products} products saved across ${summary.pages} pages.`,
    `${summary.snapshots} price/market snapshots saved; ${summary.removedProducts} obsolete products removed.`,
  ];
} catch (error) {
  failedAt = currentStage;
  if (error instanceof PokeTraceDailyLimitError) {
    fatalError = "PokeTrace daily quota exhausted";
  } else {
    fatalError =
      error instanceof Error
        ? `${error.name}: ${error.message}`
        : String(error);
  }
  if (lastCheckpoint) {
    const position = lastCheckpoint.complete
      ? "all pages received, finalization did not complete"
      : lastCheckpoint.nextCursor
        ? `next cursor ${lastCheckpoint.nextCursor}`
        : "no page committed";
    details.push(
      `Last committed checkpoint: ${lastCheckpoint.pages} page(s), ${lastCheckpoint.products} products, ${lastCheckpoint.snapshots} snapshots; ${position}.`,
    );
  } else {
    details.push("No provider page was committed.");
  }
  process.exitCode = 1;
} finally {
  const jobSummary: PokeTraceDailyJobSummary = {
    job: "sealed",
    result,
    failedAt,
    error: fatalError,
    details,
  };
  try {
    await sendPokeTraceDailyJobSummary(jobSummary);
  } catch (error) {
    console.warn(
      `Could not send the sealed status summary to the daily runner: ${error instanceof Error ? error.message : String(error)}`,
    );
  }

  console.log("");
  console.log("=== PokeTrace sealed refresh summary ===");
  console.log(`Result: ${result}`);
  if (failedAt) console.log(`Failed at: ${failedAt}`);
  if (fatalError) console.log(`Error: ${fatalError}`);
  for (const detail of details) console.log(`- ${detail}`);
  console.log(`Duration: ${Math.round((Date.now() - startedAt) / 1000)}s`);
  console.log("========================================");
  pokeTraceDb.close();
}
