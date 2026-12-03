import { afterEach, expect, test, vi } from "vitest";
import {
  clearMarketCategoriesCache,
  dailyTcgNearMintGainers,
  dailyTcgNearMintLosers,
  fetchMarketCategory,
  gradingOpportunities,
  mostSoldCards,
  mostSoldEbayCards,
  sealedCategoryProducts,
} from "./marketCategoriesApi";

test("keeps the cached 1d price label independent of the sales snapshot interval", async () => {
  const response = structuredClone(payload);
  Object.assign(response.categories[0], {
    currentSnapshotDate: "2026-09-22",
    comparisonSnapshotDate: "2026-09-20",
  });
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => response }),
  );
  const result = await dailyTcgNearMintGainers();
  expect(result.periodDays).toBe(1);
  expect(result.items[0]?.changePct).toBe(20);
});

afterEach(() => {
  clearMarketCategoriesCache();
  localStorage.clear();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const payload = {
  schemaVersion: 1,
  generatedAt: "2026-09-22T12:00:00.000Z",
  categories: [
    {
      id: "daily-tcg-near-mint-gainers",
      status: "ready",
      items: [
        {
          cardId: "card-1",
          cardNumber: "4/102",
          change: 20,
          changePercent: 20,
          condition: "NEAR_MINT",
          currency: "USD",
          currentPrice: 120,
          image: "https://example.com/card.webp",
          name: "Charizard",
          previousPrice: 100,
          rarity: "Holo Rare",
          saleCount: null,
          setName: "Base Set",
          source: "tcgplayer",
          variant: "Holofoil",
        },
      ],
      parameters: { direction: "gainers", periodDays: 1 },
    },
    {
      id: "daily-tcg-near-mint-losers",
      status: "ready",
      items: [
        {
          cardId: "card-4",
          cardNumber: "8/102",
          change: -20,
          changePercent: -20,
          condition: "NEAR_MINT",
          currency: "USD",
          currentPrice: 80,
          image: "https://example.com/loser.webp",
          name: "Machamp",
          previousPrice: 100,
          rarity: "Holo Rare",
          saleCount: 30,
          setName: "Base Set",
          source: "tcgplayer",
          variant: "Holofoil",
        },
      ],
      parameters: { direction: "losers", periodDays: 1 },
    },
    {
      comparisonSnapshotDate: "2026-09-21",
      currentSnapshotDate: "2026-09-22",
      id: "most-sold",
      status: "ready",
      items: [
        {
          cardId: "card-2",
          cardNumber: "10/102",
          currency: "USD",
          currentPrice: 25,
          image: null,
          name: "Pikachu",
          newSales: 7,
          priceSnapshots: { "1d": 22, "7d": 20, "30d": null },
          prices: { NEAR_MINT: { avg: 25, saleCount: 37 } },
          rarity: "Common",
          setName: "Base Set",
          variant: "Normal",
        },
      ],
      parameters: {
        condition: "ALL",
        limit: 10,
        minimumNewSales: 1,
        minimumPrice: 20,
        periodDays: 1,
        source: "tcgplayer",
      },
    },
    {
      comparisonSnapshotDate: "2026-09-21",
      currentSnapshotDate: "2026-09-22",
      id: "most-sold-ebay",
      status: "ready",
      items: [
        {
          cardId: "card-3",
          cardNumber: "2/102",
          currency: "USD",
          currentPrice: 40,
          image: null,
          name: "Blastoise",
          newSales: 5,
          tcgPrices: { NEAR_MINT: { avg: 55 } },
          prices: { NEAR_MINT: { avg: 40, saleCount: 15 } },
          rarity: "Holo Rare",
          setName: "Base Set",
          variant: "Holofoil",
        },
      ],
      parameters: {
        condition: "ALL",
        limit: 10,
        minimumNewSales: 1,
        minimumPrice: 20,
        periodDays: 1,
        source: "ebay",
      },
    },
    {
      id: "grading-opportunities",
      status: "ready",
      items: [
        {
          cardId: "card-9",
          cardNumber: "11/108",
          currency: "USD",
          image: null,
          multiplier: 143.33,
          name: "Charizard",
          nearMintPrice: 108.98,
          nearMintSales: 161,
          priceIncrease: 15510.94,
          psaMedian: "30d",
          psaPrice: 15619.92,
          psaSales: 78,
          rarity: "Rare Holo",
          setName: "XY - Evolutions",
          variant: "Holofoil",
        },
      ],
    },
  ],
};

function withInsufficientHistory(categoryId = "most-sold") {
  return {
    ...payload,
    categories: payload.categories.map((category) =>
      category.id === categoryId
        ? {
            ...category,
            comparisonSnapshotDate: null,
            currentSnapshotDate: null,
            items: [],
            status: "insufficient_history",
          }
        : category,
    ),
  };
}

test("loads and maps a generated market category", async () => {
  const fetchMock = vi.fn().mockResolvedValue(Response.json(payload));
  vi.stubGlobal("fetch", fetchMock);

  const result = await dailyTcgNearMintGainers();

  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3001/api/market-categories",
    expect.objectContaining({ cache: "no-store" }),
  );
  expect(result.fetchedAt).toBe(payload.generatedAt);
  expect(result.periodDays).toBe(1);
  expect(result.status).toBe("ready");
  expect(result.items[0]).toMatchObject({
    cardId: "card-1",
    changeAbs: 20,
    changePct: 20,
    previousPrice: 100,
    set: { name: "Base Set", slug: "base-set" },
    tier: "NEAR_MINT",
  });
  expect(result.query.direction).toBe("gainers");
});

test("rejects a missing category", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(payload)));

  await expect(fetchMarketCategory("missing")).rejects.toThrow(
    "Market category not found",
  );
});

test("loads and maps the generated daily losers category", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(payload)));

  const result = await dailyTcgNearMintLosers();

  expect(result.items[0]).toMatchObject({
    cardId: "card-4",
    changeAbs: -20,
    changePct: -20,
    currentPrice: 80,
  });
  expect(result.query.direction).toBe("losers");
});

test("loads the most-sold category with its configured source", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(payload)));

  const result = await mostSoldCards();

  expect(result.source).toBe("tcgplayer");
  expect(result.condition).toBe("ALL");
  expect(result.currentSnapshotDate).toBe("2026-09-22");
  expect(result.comparisonSnapshotDate).toBe("2026-09-21");
  expect(result.items[0]).toMatchObject({
    currentPrice: 25,
    newSales: 7,
    priceSnapshots: { "1d": 22, "7d": 20, "30d": null },
    prices: { NEAR_MINT: { avg: 25, saleCount: 37 } },
  });
});

test("accepts a most-sold category before snapshots are available", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(Response.json(withInsufficientHistory())),
  );

  const result = await mostSoldCards();

  expect(result.currentSnapshotDate).toBeNull();
  expect(result.comparisonSnapshotDate).toBeNull();
  expect(result.items).toEqual([]);
  expect(result.status).toBe("insufficient_history");
});

test("preserves insufficient-history status for price movers", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValue(
        Response.json(withInsufficientHistory("daily-tcg-near-mint-gainers")),
      ),
  );

  const result = await dailyTcgNearMintGainers();

  expect(result.status).toBe("insufficient_history");
  expect(result.items).toEqual([]);
});

test("loads the eBay most-sold category", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(payload)));

  const result = await mostSoldEbayCards();

  expect(result.source).toBe("ebay");
  expect(result.items[0]).toMatchObject({
    currentPrice: 40,
    name: "Blastoise",
    newSales: 5,
    tcgPrices: { NEAR_MINT: { avg: 55 } },
  });
});

test("maps the eBay high-volume category's TCG price into the 7-day snapshot", async () => {
  const basePayload = structuredClone(payload);
  const response = {
    ...basePayload,
    categories: [
      ...basePayload.categories,
      {
        id: "sealed-most-sold-ebay",
        status: "ready",
        items: [
          {
            cardId: "sealed-1",
            currency: "USD",
            currentPrice: 50,
            image: null,
            name: "Booster Box",
            previousPrice: 40,
            productFamily: "Booster Box",
            setName: "Example Set",
          },
        ],
        parameters: { periodDays: 7, source: "Ebay" },
      },
    ],
  };
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(response)));

  const result = await sealedCategoryProducts("sealed-most-sold-ebay");

  expect(result.items[0]).toMatchObject({
    id: "sealed-1",
    price: 50,
    priceSnapshots: { "1d": null, "7d": 40, "30d": null },
  });
});

test("accepts nullable category metadata without rejecting the whole category", async () => {
  const nullableMetadata = {
    ...payload,
    categories: payload.categories.map((category) => ({
      ...category,
      items: category.items.map((item) => ({
        ...item,
        ...(category.id === "daily-tcg-near-mint-gainers"
          ? { currency: null, setName: null }
          : { setName: null }),
      })),
    })),
  };
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockImplementation(() =>
        Promise.resolve(Response.json(nullableMetadata)),
      ),
  );

  const gainers = await dailyTcgNearMintGainers();
  const mostSold = await mostSoldCards();

  expect(gainers.items[0]).toMatchObject({
    currency: "USD",
    set: { name: "Unknown set", slug: "unknown-set" },
  });
  expect(mostSold.items[0]?.setName).toBeNull();
});

test("reuses the complete browser cache until its 24-hour TTL expires", async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-09-24T12:00:00.000Z"));
  const fetchMock = vi.fn().mockImplementation(() =>
    Promise.resolve(
      Response.json({
        ...payload,
        generatedAt: new Date().toISOString(),
      }),
    ),
  );
  vi.stubGlobal("fetch", fetchMock);

  await dailyTcgNearMintGainers();
  await mostSoldEbayCards();

  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(
    localStorage.getItem("pokelyzer:market-categories:poketrace-v2"),
  ).not.toBeNull();

  vi.advanceTimersByTime(24 * 60 * 60 * 1_000);
  await dailyTcgNearMintLosers();

  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test("falls back to the server when the browser cache is corrupt", async () => {
  localStorage.setItem("pokelyzer:market-categories:poketrace-v2", "not-json");
  const fetchMock = vi.fn().mockResolvedValue(Response.json(payload));
  vi.stubGlobal("fetch", fetchMock);

  const result = await dailyTcgNearMintGainers();

  expect(result.items[0]?.name).toBe("Charizard");
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("rechecks insufficient history after a reload while sharing the current page response", async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json(withInsufficientHistory()))
    .mockResolvedValueOnce(Response.json(payload));
  vi.stubGlobal("fetch", fetchMock);

  const results = await Promise.all([mostSoldCards(), mostSoldEbayCards()]);
  expect(results[0].status).toBe("insufficient_history");
  await dailyTcgNearMintGainers();
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(
    localStorage.getItem("pokelyzer:market-categories:poketrace-v2"),
  ).toBeNull();

  // Reloading resets module memory but preserves localStorage.
  vi.resetModules();
  const reloadedApi = await import("./marketCategoriesApi");
  const result = await reloadedApi.mostSoldCards();

  expect(result.status).toBe("ready");
  expect(result.items[0]?.name).toBe("Pikachu");
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(
    localStorage.getItem("pokelyzer:market-categories:poketrace-v2"),
  ).not.toBeNull();
  reloadedApi.clearMarketCategoriesCache();
});

test("discards previously persisted incomplete history even within its cache TTL", async () => {
  localStorage.setItem(
    "pokelyzer:market-categories:poketrace-v2",
    JSON.stringify({
      cachedAt: Date.now(),
      payload: withInsufficientHistory(),
    }),
  );
  const fetchMock = vi.fn().mockResolvedValue(Response.json(payload));
  vi.stubGlobal("fetch", fetchMock);

  const result = await mostSoldCards();

  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(result.status).toBe("ready");
});

test("removes the previous persistent cache when new results lack history", async () => {
  vi.useFakeTimers();
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json(payload))
    .mockResolvedValueOnce(Response.json(withInsufficientHistory()));
  vi.stubGlobal("fetch", fetchMock);
  await mostSoldCards();
  expect(
    localStorage.getItem("pokelyzer:market-categories:poketrace-v2"),
  ).not.toBeNull();

  vi.advanceTimersByTime(24 * 60 * 60 * 1_000);
  await mostSoldCards();

  expect(
    localStorage.getItem("pokelyzer:market-categories:poketrace-v2"),
  ).toBeNull();
});

test("keeps the normal cache for sufficient history with no qualifying cards", async () => {
  const emptyPayload = {
    ...payload,
    categories: payload.categories.map((category) => ({
      ...category,
      items: [],
    })),
  };
  const fetchMock = vi.fn().mockResolvedValue(Response.json(emptyPayload));
  vi.stubGlobal("fetch", fetchMock);

  const result = await mostSoldCards();
  await mostSoldEbayCards();

  expect(result.status).toBe("ready");
  expect(result.items).toEqual([]);
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(
    localStorage.getItem("pokelyzer:market-categories:poketrace-v2"),
  ).not.toBeNull();
});

test("loads grading opportunities", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(payload)));

  const result = await gradingOpportunities();

  expect(result.status).toBe("ready");
  expect(result.items[0]).toMatchObject({
    multiplier: 143.33,
    name: "Charizard",
    nearMintPrice: 108.98,
    psaMedian: "30d",
    psaPrice: 15619.92,
    priceIncrease: 15510.94,
  });
});

test("does not reuse a cached grading category calculated from seven-day medians", async () => {
  const legacy = structuredClone(payload);
  const category = legacy.categories.find(
    (entry) => entry.id === "grading-opportunities",
  )!;
  Object.assign(category.items[0], { psaMedian: "7d" });
  localStorage.setItem(
    "pokelyzer:market-categories:poketrace-v2",
    JSON.stringify({ cachedAt: Date.now(), payload: legacy }),
  );
  const fetchMock = vi.fn().mockResolvedValue(Response.json(payload));
  vi.stubGlobal("fetch", fetchMock);
  const result = await gradingOpportunities();
  expect(result.items[0].psaMedian).toBe("30d");
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("shares one server request across categories", async () => {
  const fetchMock = vi.fn().mockResolvedValue(Response.json(payload));
  vi.stubGlobal("fetch", fetchMock);

  await Promise.all([
    dailyTcgNearMintGainers(),
    dailyTcgNearMintLosers(),
    mostSoldCards(),
    mostSoldEbayCards(),
  ]);

  expect(fetchMock).toHaveBeenCalledTimes(1);
});
