import type {
  MarketCategoryStatus,
  MarketMoverItem,
  MarketMoversResponse,
} from "../../shared/marketMovers";
import {
  parsePokeTraceMarketComparisons,
  type PokeTraceMarketComparisons,
} from "../../shared/pokeTraceMarketComparisons";
import type { PokeTraceSealedCatalogProduct } from "../../shared/pokeTraceSealed";
import type { PriceChangePeriod } from "../../shared/priceChangePeriod";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const MARKET_CATEGORIES_URL = `${API_URL}/api/market-categories`;
const MARKET_CATEGORIES_CACHE_KEY = "pokelyzer:market-categories:poketrace-v2";
const MARKET_CATEGORIES_CACHE_TTL_MS = 24 * 60 * 60 * 1_000;

type JsonRecord = Record<string, unknown>;

type MarketCategoriesPayload = {
  categories: (JsonRecord & { status: MarketCategoryStatus })[];
  generatedAt: string;
  schemaVersion: 1;
};

type CachedMarketCategories = {
  cachedAt: number;
  payload: MarketCategoriesPayload;
};

export type MostSoldItem = {
  cardId: string;
  cardNumber: string | null;
  currency: string;
  currentPrice: number;
  image: string | null;
  name: string;
  newSales: number;
  priceSnapshots?: Record<"1d" | "7d" | "30d", number | null>;
  prices: Record<string, unknown>;
  tcgPrices?: Record<string, unknown>;
  rarity: string | null;
  setName: string | null;
  variant: string | null;
};

export type MostSoldResponse = {
  comparisonSnapshotDate: string | null;
  condition:
    | "ALL"
    | "NEAR_MINT"
    | "LIGHTLY_PLAYED"
    | "MODERATELY_PLAYED"
    | "HEAVILY_PLAYED"
    | "DAMAGED";
  currentSnapshotDate: string | null;
  fetchedAt: string;
  items: MostSoldItem[];
  periodDays: number;
  source: "ebay" | "tcgplayer";
  status: MarketCategoryStatus;
};

let memoryCache: CachedMarketCategories | null = null;
let pendingServerPayload: Promise<MarketCategoriesPayload> | null = null;

function isRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function parsePayload(value: unknown): MarketCategoriesPayload {
  if (
    !isRecord(value) ||
    value.schemaVersion !== 1 ||
    typeof value.generatedAt !== "string" ||
    !Number.isFinite(Date.parse(value.generatedAt)) ||
    !Array.isArray(value.categories) ||
    !value.categories.every(
      (category) =>
        isRecord(category) &&
        (category.status === "ready" ||
          category.status === "insufficient_history"),
    )
  ) {
    throw new Error("Invalid market categories response");
  }
  return value as MarketCategoriesPayload;
}

function finiteNumber(value: unknown, field: string) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`Invalid market category ${field}`);
  }
  return value;
}

function text(value: unknown, field: string) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Invalid market category ${field}`);
  }
  return value.trim();
}

function nullableText(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function optionalPriceSnapshots(value: unknown) {
  if (value === undefined) return undefined;
  if (!isRecord(value)) {
    throw new Error("Invalid most-sold price snapshots");
  }
  const periods = ["1d", "7d", "30d"] as const;
  const snapshots = {} as Record<(typeof periods)[number], number | null>;
  for (const period of periods) {
    const price = value[period];
    if (
      price !== null &&
      (typeof price !== "number" || !Number.isFinite(price) || price <= 0)
    ) {
      throw new Error(`Invalid most-sold ${period} price snapshot`);
    }
    snapshots[period] = price as number | null;
  }
  return snapshots;
}

function setSlug(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseItem(value: unknown): MarketMoverItem {
  if (!isRecord(value)) {
    throw new Error("Invalid market category item");
  }
  const currency = nullableText(value.currency) ?? "USD";
  if (currency !== "USD" && currency !== "EUR") {
    throw new Error("Invalid market category currency");
  }
  const setName = nullableText(value.setName) ?? "Unknown set";
  const productFamily = nullableText(value.productFamily);
  const saleCount =
    value.saleCount === null ? 0 : finiteNumber(value.saleCount, "saleCount");

  return {
    approxSaleCount: false,
    cardId: text(value.cardId, "cardId"),
    cardNumber: nullableText(value.cardNumber),
    changeAbs: finiteNumber(value.change, "change"),
    changePct: finiteNumber(value.changePercent, "changePercent"),
    currency,
    currentPrice: finiteNumber(value.currentPrice, "currentPrice"),
    game: "pokemon",
    image: nullableText(value.image),
    name: text(value.name, "name"),
    previousPrice: finiteNumber(value.previousPrice, "previousPrice"),
    ...(productFamily && { productFamily }),
    rarity: nullableText(value.rarity),
    saleCount,
    set: { name: setName, slug: setSlug(setName) },
    source: text(value.source, "source"),
    tier: text(value.condition, "condition"),
    variant: nullableText(value.variant),
  };
}

function findCategory(payload: MarketCategoriesPayload, categoryId: string) {
  const category = payload.categories.find(
    (candidate) => candidate.id === categoryId,
  );
  if (!category) {
    throw new Error(`Market category not found: ${categoryId}`);
  }
  return category;
}

function categoryFetchedAt(
  payload: MarketCategoriesPayload,
  category: JsonRecord,
) {
  const generatedAt = category.generatedAt;
  if (
    typeof generatedAt === "string" &&
    Number.isFinite(Date.parse(generatedAt))
  ) {
    return generatedAt;
  }
  return payload.generatedAt;
}

function parseCategory(
  payload: MarketCategoriesPayload,
  categoryId: string,
): MarketMoversResponse {
  const category = findCategory(payload, categoryId);
  if (!Array.isArray(category.items) || !isRecord(category.parameters)) {
    throw new Error(`Invalid market category: ${categoryId}`);
  }
  const direction = category.parameters.direction;
  if (direction !== "gainers" && direction !== "losers") {
    throw new Error("Invalid market category direction");
  }
  const periodDays = finiteNumber(category.parameters.periodDays, "periodDays");
  if (![1, 7, 30].includes(periodDays)) {
    throw new Error("Unsupported market category periodDays");
  }

  return {
    fetchedAt: categoryFetchedAt(payload, category),
    items: category.items.map(parseItem),
    periodDays,
    query: {
      direction,
      game: "pokemon",
      limit: category.items.length,
      market: "US",
    },
    stale: false,
    status: category.status,
  };
}

function parseMostSoldCategory(
  payload: MarketCategoriesPayload,
  categoryId: string,
): MostSoldResponse {
  const category = findCategory(payload, categoryId);
  if (
    !Array.isArray(category.items) ||
    !isRecord(category.parameters) ||
    (category.currentSnapshotDate !== null &&
      typeof category.currentSnapshotDate !== "string") ||
    (category.comparisonSnapshotDate !== null &&
      typeof category.comparisonSnapshotDate !== "string")
  ) {
    throw new Error(`Invalid market category: ${categoryId}`);
  }
  const source = category.parameters.source;
  if (source !== "tcgplayer" && source !== "ebay") {
    throw new Error("Invalid most-sold market source");
  }
  const condition = category.parameters.condition;
  if (
    condition !== "ALL" &&
    condition !== "NEAR_MINT" &&
    condition !== "LIGHTLY_PLAYED" &&
    condition !== "MODERATELY_PLAYED" &&
    condition !== "HEAVILY_PLAYED" &&
    condition !== "DAMAGED"
  ) {
    throw new Error("Invalid most-sold market condition");
  }
  const periodDays = finiteNumber(category.parameters.periodDays, "periodDays");

  return {
    comparisonSnapshotDate: category.comparisonSnapshotDate,
    condition,
    currentSnapshotDate: category.currentSnapshotDate,
    fetchedAt: categoryFetchedAt(payload, category),
    items: category.items.map((item) => {
      if (!isRecord(item) || !isRecord(item.prices)) {
        throw new Error("Invalid most-sold category item");
      }
      const priceSnapshots = optionalPriceSnapshots(item.priceSnapshots);
      return {
        cardId: text(item.cardId, "cardId"),
        cardNumber: nullableText(item.cardNumber),
        currency: nullableText(item.currency) ?? "USD",
        currentPrice: finiteNumber(item.currentPrice, "currentPrice"),
        image: nullableText(item.image),
        name: text(item.name, "name"),
        newSales: finiteNumber(item.newSales, "newSales"),
        ...(priceSnapshots && { priceSnapshots }),
        prices: item.prices,
        ...(isRecord(item.tcgPrices) && { tcgPrices: item.tcgPrices }),
        rarity: nullableText(item.rarity),
        setName: nullableText(item.setName),
        variant: nullableText(item.variant),
      };
    }),
    periodDays,
    source,
    status: category.status,
  };
}

function hasInsufficientHistory(payload: MarketCategoriesPayload) {
  return payload.categories.some(
    (category) =>
      !(
        typeof category.id === "string" &&
        (category.id.startsWith("timeframe-") ||
          category.id.startsWith("sealed-"))
      ) && category.status === "insufficient_history",
  );
}

function isFresh(cache: CachedMarketCategories) {
  const age = Date.now() - cache.cachedAt;
  return age >= 0 && age < MARKET_CATEGORIES_CACHE_TTL_MS;
}

function readFreshBrowserCache(): MarketCategoriesPayload | null {
  if (memoryCache && isFresh(memoryCache)) return memoryCache.payload;

  try {
    const stored = localStorage.getItem(MARKET_CATEGORIES_CACHE_KEY);
    if (!stored) return null;
    const value: unknown = JSON.parse(stored);
    if (
      !isRecord(value) ||
      typeof value.cachedAt !== "number" ||
      !Number.isFinite(value.cachedAt)
    ) {
      throw new Error("Invalid market categories cache");
    }
    const cache = {
      cachedAt: value.cachedAt,
      payload: parsePayload(value.payload),
    };
    if (!isFresh(cache) || hasInsufficientHistory(cache.payload)) {
      clearMarketCategoriesCache();
      return null;
    }
    memoryCache = cache;
    return cache.payload;
  } catch {
    clearMarketCategoriesCache();
    return null;
  }
}

function cachePayload(payload: MarketCategoriesPayload) {
  const cache = { cachedAt: Date.now(), payload };
  memoryCache = cache;
  try {
    if (hasInsufficientHistory(payload)) {
      // Share this response during the page visit, but recheck after a reload.
      localStorage.removeItem(MARKET_CATEGORIES_CACHE_KEY);
    } else {
      localStorage.setItem(MARKET_CATEGORIES_CACHE_KEY, JSON.stringify(cache));
    }
  } catch {
    // The in-memory cache still prevents duplicate requests for this page load.
  }
}

export function clearMarketCategoriesCache() {
  memoryCache = null;
  pendingServerPayload = null;
  try {
    localStorage.removeItem(MARKET_CATEGORIES_CACHE_KEY);
  } catch {
    // A blocked browser cache should not prevent a server request.
  }
}

function throwIfAborted(signal?: AbortSignal) {
  if (signal?.aborted) {
    throw signal.reason ?? new DOMException("Request aborted", "AbortError");
  }
}

async function fetchServerPayload(signal?: AbortSignal) {
  throwIfAborted(signal);
  pendingServerPayload ??= fetch(MARKET_CATEGORIES_URL, {
    cache: "no-store",
  })
    .then(async (response) => {
      const value: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          isRecord(value) && typeof value.error === "string"
            ? value.error
            : `Market categories request failed: ${response.status}`;
        throw new Error(message);
      }
      const payload = parsePayload(value);
      cachePayload(payload);
      return payload;
    })
    .finally(() => {
      pendingServerPayload = null;
    });

  const payload = await pendingServerPayload;
  throwIfAborted(signal);
  return payload;
}

async function loadCategory<Result>(
  parse: (payload: MarketCategoriesPayload) => Result,
  signal?: AbortSignal,
) {
  throwIfAborted(signal);
  const cached = readFreshBrowserCache();
  if (cached) {
    try {
      return parse(cached);
    } catch {
      clearMarketCategoriesCache();
    }
  }
  return parse(await fetchServerPayload(signal));
}

export function fetchMarketCategory(categoryId: string, signal?: AbortSignal) {
  return loadCategory((payload) => parseCategory(payload, categoryId), signal);
}

export function dailyTcgNearMintGainers(signal?: AbortSignal) {
  return fetchMarketCategory("daily-tcg-near-mint-gainers", signal);
}

export function tcgNearMintMovers(
  direction: "gainers" | "losers",
  periodDays: 1 | 7 | 30,
  signal?: AbortSignal,
) {
  const id = `timeframe-${periodDays}d-tcg-near-mint-${direction}`;
  return loadCategory((payload) => parseCategory(payload, id), signal);
}

export function dailyTcgNearMintLosers(signal?: AbortSignal) {
  return fetchMarketCategory("daily-tcg-near-mint-losers", signal);
}

export function mostSoldCards(signal?: AbortSignal) {
  return loadCategory(
    (payload) => parseMostSoldCategory(payload, "most-sold"),
    signal,
  );
}

export function mostSoldEbayCards(signal?: AbortSignal) {
  return loadCategory(
    (payload) => parseMostSoldCategory(payload, "most-sold-ebay"),
    signal,
  );
}

export function sealedTcgMovers(
  direction: "gainers" | "losers",
  period: PriceChangePeriod,
  signal?: AbortSignal,
) {
  const days = Number.parseInt(period, 10);
  return loadCategory(
    (payload) => parseCategory(payload, `sealed-${days}d-tcg-${direction}`),
    signal,
  );
}

export async function sealedCategoryProducts(
  categoryId: string,
  signal?: AbortSignal,
) {
  return loadCategory((payload) => {
    const category = findCategory(payload, categoryId);
    if (!Array.isArray(category.items))
      throw new Error("Invalid sealed category items");
    const periodDays = isRecord(category.parameters)
      ? category.parameters.periodDays
      : undefined;
    return {
      status: category.status,
      items: category.items.map((item): PokeTraceSealedCatalogProduct => {
        if (!isRecord(item)) throw new Error("Invalid sealed category item");
        return {
          id: text(item.cardId, "cardId"),
          name: text(item.name, "name"),
          setName: nullableText(item.setName) ?? "Unknown set",
          productFamily: text(item.productFamily, "productFamily"),
          ...(nullableText(item.variant) && {
            variant: nullableText(item.variant)!,
          }),
          ...(nullableText(item.image) && { image: nullableText(item.image)! }),
          currency: nullableText(item.currency) ?? "USD",
          price:
            item.currentPrice === null
              ? null
              : finiteNumber(item.currentPrice, "currentPrice"),
          priceSnapshots: {
            "1d":
              periodDays === 1 && typeof item.previousPrice === "number"
                ? item.previousPrice
                : null,
            "7d":
              periodDays === 7 && typeof item.previousPrice === "number"
                ? item.previousPrice
                : null,
            "30d":
              periodDays === 30 && typeof item.previousPrice === "number"
                ? item.previousPrice
                : null,
          },
        };
      }),
    };
  }, signal);
}

export function sealedMostSoldProducts(signal?: AbortSignal) {
  return sealedCategoryProducts("sealed-most-sold", signal);
}

export type GradingOpportunityItem = {
  tcgPrices?: Record<string, unknown>;
  marketComparisons?: PokeTraceMarketComparisons;
  cardId: string;
  cardNumber: string | null;
  currency: string;
  image: string | null;
  multiplier: number;
  name: string;
  nearMintPrice: number;
  nearMintSales: number;
  priceIncrease: number;
  psaMedian: "7d" | "30d";
  psaPrice: number;
  psaSales: number;
  rarity: string | null;
  setName: string | null;
  variant: string | null;
};

export type GradingOpportunitiesResponse = {
  fetchedAt: string;
  items: GradingOpportunityItem[];
  status: MarketCategoryStatus;
};

function medianWindow(value: unknown, field: string): "7d" | "30d" {
  if (value === "30d") return value;
  throw new Error(`Invalid grading opportunity ${field}`);
}

function parseGradingOpportunity(value: unknown): GradingOpportunityItem {
  if (!isRecord(value)) {
    throw new Error("Invalid grading opportunity");
  }
  const currency = nullableText(value.currency) ?? "USD";
  if (currency !== "USD" && currency !== "EUR") {
    throw new Error("Invalid grading opportunity currency");
  }
  return {
    ...(isRecord(value.tcgPrices) && { tcgPrices: value.tcgPrices }),
    marketComparisons: parsePokeTraceMarketComparisons(value.marketComparisons),
    cardId: text(value.cardId, "cardId"),
    cardNumber: nullableText(value.cardNumber),
    currency,
    image: nullableText(value.image),
    multiplier: finiteNumber(value.multiplier, "multiplier"),
    name: text(value.name, "name"),
    nearMintPrice: finiteNumber(value.nearMintPrice, "nearMintPrice"),
    nearMintSales: finiteNumber(value.nearMintSales, "nearMintSales"),
    priceIncrease: finiteNumber(value.priceIncrease, "priceIncrease"),
    psaMedian: medianWindow(value.psaMedian, "psaMedian"),
    psaPrice: finiteNumber(value.psaPrice, "psaPrice"),
    psaSales: finiteNumber(value.psaSales, "psaSales"),
    rarity: nullableText(value.rarity),
    setName: nullableText(value.setName),
    variant: nullableText(value.variant),
  };
}

function parseGradingOpportunities(
  payload: MarketCategoriesPayload,
): GradingOpportunitiesResponse {
  const category = findCategory(payload, "grading-opportunities");
  if (
    !Array.isArray(category.items) ||
    (category.status !== "ready" && category.status !== "insufficient_history")
  ) {
    throw new Error("Invalid market category: grading-opportunities");
  }
  return {
    fetchedAt: categoryFetchedAt(payload, category),
    items: category.items.map(parseGradingOpportunity),
    status: category.status,
  };
}

export function gradingOpportunities(signal?: AbortSignal) {
  return loadCategory(parseGradingOpportunities, signal);
}

export type PriceGapItem = {
  cardId: string;
  cardNumber: string | null;
  cardmarketTrend: number;
  gap: number;
  gapPercent: number;
  higherMarket: "cardmarket" | "tcgplayer";
  image: string | null;
  marketComparisons?: PokeTraceMarketComparisons;
  name: string;
  psaSales: number;
  rarity: string | null;
  setName: string | null;
  tcgPrice: number;
  tcgSales: number;
  variant: string | null;
};

export type PriceGapsResponse = {
  fetchedAt: string;
  items: PriceGapItem[];
  status: MarketCategoryStatus;
};

function parsePriceGap(value: unknown): PriceGapItem {
  if (!isRecord(value)) throw new Error("Invalid price gap");
  const higherMarket = value.higherMarket;
  if (higherMarket !== "tcgplayer" && higherMarket !== "cardmarket") {
    throw new Error("Invalid price gap market");
  }
  return {
    cardId: text(value.cardId, "cardId"),
    cardNumber: nullableText(value.cardNumber),
    cardmarketTrend: finiteNumber(value.cardmarketTrend, "cardmarketTrend"),
    gap: finiteNumber(value.gap, "gap"),
    gapPercent: finiteNumber(value.gapPercent, "gapPercent"),
    higherMarket,
    image: nullableText(value.image),
    marketComparisons: parsePokeTraceMarketComparisons(value.marketComparisons),
    name: text(value.name, "name"),
    psaSales: finiteNumber(value.psaSales, "psaSales"),
    rarity: nullableText(value.rarity),
    setName: nullableText(value.setName),
    tcgPrice: finiteNumber(value.tcgPrice, "tcgPrice"),
    tcgSales: finiteNumber(value.tcgSales, "tcgSales"),
    variant: nullableText(value.variant),
  };
}

export function tcgCardmarketPriceGaps(signal?: AbortSignal) {
  return loadCategory((payload) => {
    const category = findCategory(payload, "tcg-cardmarket-price-gaps");
    if (!Array.isArray(category.items) || category.status !== "ready") {
      throw new Error("Invalid market category: tcg-cardmarket-price-gaps");
    }
    return {
      fetchedAt: categoryFetchedAt(payload, category),
      items: category.items.map(parsePriceGap),
      status: category.status,
    } satisfies PriceGapsResponse;
  }, signal);
}
