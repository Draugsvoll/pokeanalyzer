import assert from "node:assert/strict";
import test from "node:test";
import { createClient } from "@libsql/client";
import {
  loadMarketCategories,
  saveGeneratedMarketCategories,
  ensureMarketCategoriesStore,
  type MarketCategoriesPayload,
} from "./marketCategories.js";
import { generateAndSaveSealedCategories } from "./sealedCategoryGeneration.js";

type TestCategory = {
  id: string;
  items: string[];
  query: "mostSold";
  status: "ready" | "insufficient_history";
  title: string;
};

test("a failed sealed category is saved unavailable while later categories still generate", async (t) => {
  const database = createClient({ url: "file::memory:" });
  t.mock.method(console, "error", () => undefined);
  try {
    await ensureMarketCategoriesStore(database);
    let laterCategoryGenerated = false;
    const tasks = [
      {
        id: "sealed-first",
        generate: async (): Promise<TestCategory> => ({
          id: "sealed-first",
          query: "mostSold",
          title: "First",
          status: "ready",
          items: ["first product"],
        }),
        unavailable: () => ({
          id: "sealed-first",
          query: "mostSold" as const,
          title: "First",
          status: "insufficient_history" as const,
          items: [],
        }),
      },
      {
        id: "sealed-failed",
        generate: async (): Promise<TestCategory> => {
          throw new Error("snapshot query failed");
        },
        unavailable: () => ({
          id: "sealed-failed",
          query: "mostSold" as const,
          title: "Failed category",
          status: "insufficient_history" as const,
          items: [],
        }),
      },
      {
        id: "sealed-later",
        generate: async (): Promise<TestCategory> => {
          laterCategoryGenerated = true;
          return {
            id: "sealed-later",
            query: "mostSold",
            title: "Later",
            status: "ready",
            items: ["later product"],
          };
        },
        unavailable: () => ({
          id: "sealed-later",
          query: "mostSold" as const,
          title: "Later",
          status: "insufficient_history" as const,
          items: [],
        }),
      },
    ];

    const { categories, failures } = await generateAndSaveSealedCategories(
      tasks,
      async (generatedCategories) => {
        await saveGeneratedMarketCategories(database, {
          schemaVersion: 1,
          generatedAt: new Date().toISOString(),
          categories: generatedCategories,
        } as unknown as MarketCategoriesPayload);
      },
    );

    const saved = await loadMarketCategories(database);
    assert.equal(laterCategoryGenerated, true);
    assert.deepEqual(failures, ["sealed-failed: snapshot query failed"]);
    assert.deepEqual(
      categories.map(({ id, status }) => ({ id, status })),
      [
        { id: "sealed-first", status: "ready" },
        { id: "sealed-failed", status: "insufficient_history" },
        { id: "sealed-later", status: "ready" },
      ],
    );
    assert.deepEqual(
      saved?.categories.map(({ id, status }) => ({ id, status })),
      [
        { id: "sealed-first", status: "ready" },
        { id: "sealed-failed", status: "insufficient_history" },
        { id: "sealed-later", status: "ready" },
      ],
    );
  } finally {
    database.close();
  }
});
