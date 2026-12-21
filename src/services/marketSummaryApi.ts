import { isAbortError } from "../hooks/useAbortableRequest";
import type { MarketSummaryResponse } from "../types/news";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const MARKET_SUMMARY_CACHE_KEY = "pokelyzer:market-summary-history:v1";
const MARKET_SUMMARY_CACHE_MAX_AGE_MS = 12 * 60 * 60 * 1_000;

type MarketSummaryApiError = {
  error?: string;
};

export type CachedMarketSummaries = {
  marketSummaries: unknown[];
  isFresh: boolean;
};

export function readCachedMarketSummaries(): CachedMarketSummaries | null {
  try {
    const stored = localStorage.getItem(MARKET_SUMMARY_CACHE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored) as {
      cachedAt?: unknown;
      marketSummaries?: unknown;
    };
    if (!Array.isArray(parsed.marketSummaries)) return null;

    const cachedAt = typeof parsed.cachedAt === "number" ? parsed.cachedAt : 0;
    return {
      marketSummaries: parsed.marketSummaries,
      isFresh:
        cachedAt > 0 && Date.now() - cachedAt < MARKET_SUMMARY_CACHE_MAX_AGE_MS,
    };
  } catch {
    return null;
  }
}

export function cacheMarketSummaries(marketSummaries: unknown[]): void {
  try {
    localStorage.setItem(
      MARKET_SUMMARY_CACHE_KEY,
      JSON.stringify({ cachedAt: Date.now(), marketSummaries }),
    );
  } catch {
    // The summary still renders when browser storage is unavailable.
  }
}

async function readJson(response: Response): Promise<unknown> {
  return response.json() as Promise<unknown>;
}

export async function fetchMarketSummaries(
  signal?: AbortSignal,
): Promise<unknown[] | null> {
  try {
    const response = await fetch(`${API_URL}/api/market-summary`, {
      cache: "no-store",
      signal,
    });
    const data = (await readJson(response)) as MarketSummaryResponse &
      MarketSummaryApiError;

    if (!response.ok) return null;

    return Array.isArray(data.marketSummaries) ? data.marketSummaries : null;
  } catch (error: unknown) {
    if (isAbortError(error)) throw error;
    return null;
  }
}
