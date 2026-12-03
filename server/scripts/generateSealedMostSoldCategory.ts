import "dotenv/config";
import type { MarketCategoriesPayload } from "../services/marketCategories.js";
import {
  assertExplicitPokeTraceDatabaseTarget,
  ensurePokeTraceReady,
  pokeTraceDb,
} from "../db/pokeTraceDb.js";
import { saveGeneratedMarketCategories } from "../services/marketCategories.js";
import {
  generateAndSaveSealedCategories,
  type SealedCategoryTask,
} from "../services/sealedCategoryGeneration.js";
import {
  findSealedMostSold,
  findSealedPriceMovers,
} from "../services/sealedMostSoldCategory.js";
import { withPokeTraceJobLock } from "./pokeTraceJobLock.js";

type SealedCategory = {
  comparisonSnapshotDate: string | null;
  currentSnapshotDate: string | null;
  id: string;
  items: unknown[];
  parameters: Record<string, unknown>;
  query: "mostSold" | "priceMovers";
  status: "insufficient_history" | "ready";
  title: string;
};

function mostSoldTask(
  id: string,
  title: string,
  source: "tcg" | "ebay",
): SealedCategoryTask<SealedCategory> {
  const sourceName = source === "tcg" ? "TCGPlayer" : "Ebay";
  return {
    id,
    generate: async () => ({
      id,
      query: "mostSold",
      title,
      ...(await findSealedMostSold(pokeTraceDb, source)),
    }),
    unavailable: () => ({
      id,
      query: "mostSold",
      title,
      currentSnapshotDate: null,
      comparisonSnapshotDate: null,
      items: [],
      parameters: {
        minimumSaleCount: 100,
        minimumNewSales: 1,
        minimumPrice: 20,
        source: sourceName,
        periodDays: 7,
      },
      status: "insufficient_history",
    }),
  };
}

function priceMoverTask(
  period: 1 | 7 | 30,
  direction: "gainers" | "losers",
): SealedCategoryTask<SealedCategory> {
  const id = `sealed-${period}d-tcg-${direction}`;
  const title = `Sealed TCG ${direction}`;
  return {
    id,
    generate: async () => ({
      id,
      query: "priceMovers",
      title,
      ...(await findSealedPriceMovers(pokeTraceDb, direction, period)),
    }),
    unavailable: () => ({
      id,
      query: "priceMovers",
      title,
      currentSnapshotDate: null,
      comparisonSnapshotDate: null,
      items: [],
      parameters: {
        direction,
        periodDays: period,
        minimumPrice: 20,
        minimumSaleCount: 100,
        minimumSalesIncrease: period === 1 ? 2 : period === 7 ? 4 : 6,
        source: "tcgplayer",
        condition: "UNOPENED",
        limit: 12,
      },
      status: "insufficient_history",
    }),
  };
}

try {
  assertExplicitPokeTraceDatabaseTarget();
  await ensurePokeTraceReady();
  let saved = false;
  await withPokeTraceJobLock(async (assertHeld) => {
    const tasks: SealedCategoryTask<SealedCategory>[] = [
      mostSoldTask("sealed-most-sold", "Sealed high volume", "tcg"),
      mostSoldTask("sealed-most-sold-ebay", "Sealed Ebay high volume", "ebay"),
    ];
    for (const period of [1, 7, 30] as const) {
      for (const direction of ["gainers", "losers"] as const) {
        tasks.push(priceMoverTask(period, direction));
      }
    }

    const { categories, failures } = await generateAndSaveSealedCategories(
      tasks,
      async (generatedCategories) => {
        assertHeld();
        const payload = {
          schemaVersion: 1 as const,
          generatedAt: new Date().toISOString(),
          categories: generatedCategories,
        } as unknown as MarketCategoriesPayload;
        await saveGeneratedMarketCategories(pokeTraceDb, payload);
        saved = true;
      },
    );

    console.log(`Saved ${categories.length} sealed market categories`);
    if (failures.length > 0) {
      console.error(
        `Sealed category generation had ${failures.length} issue(s)`,
      );
      process.exitCode = 1;
    }
  });
  if (!saved)
    console.log(
      "PokeTrace maintenance job already running; sealed category generation skipped",
    );
} finally {
  pokeTraceDb.close();
}
