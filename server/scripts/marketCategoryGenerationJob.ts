import type { Client } from "@libsql/client";
import {
  generateActiveMarketCategories,
  saveGeneratedMarketCategories,
  type MarketCategoriesPayload,
} from "../services/marketCategories.js";
import { withPokeTraceJobLock } from "./pokeTraceJobLock.js";

export async function runMarketCategoryGeneration(
  database: Client,
): Promise<MarketCategoriesPayload | null> {
  let savedPayload: MarketCategoriesPayload | null = null;
  const acquired = await withPokeTraceJobLock(async (assertHeld) => {
    const payload = await generateActiveMarketCategories(database);
    assertHeld();
    savedPayload = await saveGeneratedMarketCategories(database, payload);
  }, database);

  return acquired ? savedPayload : null;
}
