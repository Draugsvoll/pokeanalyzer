import assert from "node:assert/strict";
import test from "node:test";
import {
  buildSealedEbaySearch,
  fetchSealedEbayComps,
} from "./sealedEbayCompsApi.js";
import type { SealedMarketplaceContext } from "../sealedMarketplace/store.js";

const CATEGORY_CASES = [
  ["blister", "183456"],
  ["booster_box", "261044"],
  ["booster_bundle", "261044"],
  ["booster_pack", "183456"],
  ["box_collection", "261044"],
  ["collection_box", "261044"],
  ["deck", "183457"],
  ["elite_trainer_box", "261044"],
  ["sealed_case", "261045"],
  ["tin", "261044"],
  ["booster_case", "261045"],
  ["kit", "183457"],
] as const;

const CASE_FAMILIES = ["booster_case", "sealed_case"] as const;
const NON_CASE_FAMILIES = [
  "blister",
  "booster_box",
  "booster_bundle",
  "booster_pack",
  "box_collection",
  "collection_box",
  "deck",
  "elite_trainer_box",
  "kit",
  "tin",
] as const;

function createContext(productFamily: string): SealedMarketplaceContext {
  return {
    id: "sealed-product",
    name: "Pokémon TCG Product",
    setName: "Test Set",
    productFamily,
    variant: "Normal",
    tcgplayerId: null,
    savedResponses: {},
  };
}

for (const [productFamily, categoryId] of CATEGORY_CASES) {
  test(`sealed eBay search applies category ${categoryId} to ${productFamily}`, () => {
    const request = buildSealedEbaySearch(
      createContext(productFamily),
      "new",
      "sold",
    );
    const url = new URL(request.url);

    assert.equal(url.searchParams.get("ebaySite"), "ebay.com");
    assert.equal(url.searchParams.get("categoryId"), categoryId);
    assert.equal(JSON.parse(request.cacheKey).categoryId, categoryId);
  });
}

test("sealed eBay search normalizes family names with spaces and case", () => {
  const request = buildSealedEbaySearch(
    createContext("Box Collection"),
    "new",
    "sold",
  );

  assert.equal(new URL(request.url).searchParams.get("categoryId"), "261044");
});

for (const productFamily of NON_CASE_FAMILIES) {
  test(`sealed eBay search excludes case listings for ${productFamily}`, () => {
    const request = buildSealedEbaySearch(
      createContext(productFamily),
      "new",
      "sold",
    );

    assert.equal(request.keyword.endsWith(" -case"), true);
  });
}

for (const productFamily of CASE_FAMILIES) {
  test(`sealed eBay search keeps case listings for ${productFamily}`, () => {
    const request = buildSealedEbaySearch(
      createContext(productFamily),
      "new",
      "sold",
    );

    assert.equal(request.keyword.endsWith(" -case"), false);
  });
}

test("sealed eBay keyword omits the generic miscellaneous set name", () => {
  const context = {
    ...createContext("box_collection"),
    name: "Valentine's Day Box",
    setName: "Miscellaneous Cards & Products",
  };

  const request = buildSealedEbaySearch(context, "new", "sold");
  const url = new URL(request.url);

  assert.equal(request.keyword, "Valentine's Day Box -case");
  assert.equal(url.searchParams.get("categoryId"), "261044");
  assert.equal(url.searchParams.get("exactMatch"), "true");
  assert.equal(JSON.parse(request.cacheKey).exactMatch, true);
});

test("sealed eBay keyword still includes other set names", () => {
  const context = {
    ...createContext("booster_box"),
    name: "Evolving Skies Booster Box",
    setName: "Sword & Shield Evolving Skies",
  };

  const request = buildSealedEbaySearch(context, "new", "sold");

  assert.equal(
    request.keyword,
    "Evolving Skies Booster Box Sword & Shield Evolving Skies -case",
  );
  assert.equal(new URL(request.url).searchParams.get("exactMatch"), "false");
  assert.equal(JSON.parse(request.cacheKey).exactMatch, false);
});

test("unknown sealed families do not receive an unrelated category filter", () => {
  const request = buildSealedEbaySearch(
    createContext("special product"),
    "new",
    "sold",
  );

  assert.equal(new URL(request.url).searchParams.has("categoryId"), false);
  assert.equal(JSON.parse(request.cacheKey).categoryId, null);
});

test("fresh new sealed eBay results filter clearly unsealed titles", async (t) => {
  const previousKey = process.env.COMPSNIPER_API_KEY;
  process.env.COMPSNIPER_API_KEY = "test-key";
  t.after(() => {
    if (previousKey === undefined) delete process.env.COMPSNIPER_API_KEY;
    else process.env.COMPSNIPER_API_KEY = previousKey;
  });

  const items = [
    { title: "Factory sealed booster box" },
    { title: "Opened booster box" },
    { title: "Re-sealed booster box" },
    { title: "Unsealed booster box" },
    { title: "Open box booster product" },
    { title: "Empty booster box" },
    { title: "Never opened booster box" },
    { title: "Not yet been opened booster box" },
    { itemId: "missing-title" },
  ];
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(JSON.stringify({ items, totalItems: items.length })),
  );

  const result = await fetchSealedEbayComps(
    createContext("booster_box"),
    "new",
    "sold",
    new AbortController().signal,
  );

  assert.deepEqual(result.items, [items[0], items[6], items[7], items[8]]);
  assert.equal(result.totalItems, 4);
});

test("fresh pre-owned sealed eBay results bypass the new-product title filter", async (t) => {
  const previousKey = process.env.COMPSNIPER_API_KEY;
  process.env.COMPSNIPER_API_KEY = "test-key";
  t.after(() => {
    if (previousKey === undefined) delete process.env.COMPSNIPER_API_KEY;
    else process.env.COMPSNIPER_API_KEY = previousKey;
  });

  const payload = {
    items: [{ title: "Opened booster box" }, { title: "Resealed booster box" }],
    totalItems: 17,
  };
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(JSON.stringify(payload)),
  );

  const result = await fetchSealedEbayComps(
    createContext("booster_box"),
    "used",
    "sold",
    new AbortController().signal,
  );

  assert.deepEqual(result, payload);
});
