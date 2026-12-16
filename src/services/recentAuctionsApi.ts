import { isAbortError } from "../hooks/useAbortableRequest";
import type {
  RecentAuctionsPayload,
  RecentAuctionsResponse,
} from "../types/news";
import { isRecentAuctionsPayload } from "../utils/recentAuctionsPayload";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const RECENT_AUCTIONS_CACHE_KEY = "pokelyzer:recent-auctions:v3";
const RECENT_AUCTIONS_CACHE_MAX_AGE_MS = 12 * 60 * 60 * 1_000;

type RecentAuctionsApiError = {
  error?: string;
};

export type CachedRecentAuctions = {
  recentAuctions: RecentAuctionsPayload;
  isFresh: boolean;
};

export function readCachedRecentAuctions(): CachedRecentAuctions | null {
  try {
    const stored = localStorage.getItem(RECENT_AUCTIONS_CACHE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored) as {
      cachedAt?: unknown;
      recentAuctions?: unknown;
    };
    if (!isRecentAuctionsPayload(parsed.recentAuctions)) return null;

    const cachedAt = typeof parsed.cachedAt === "number" ? parsed.cachedAt : 0;
    return {
      recentAuctions: parsed.recentAuctions,
      isFresh:
        cachedAt > 0 &&
        Date.now() - cachedAt < RECENT_AUCTIONS_CACHE_MAX_AGE_MS,
    };
  } catch {
    return null;
  }
}

export function cacheRecentAuctions(
  recentAuctions: RecentAuctionsPayload,
): void {
  if (!isRecentAuctionsPayload(recentAuctions)) return;

  try {
    localStorage.setItem(
      RECENT_AUCTIONS_CACHE_KEY,
      JSON.stringify({ cachedAt: Date.now(), recentAuctions }),
    );
  } catch {
    // The report still renders when browser storage is unavailable.
  }
}

async function readJson(response: Response): Promise<unknown> {
  return response.json() as Promise<unknown>;
}

export async function fetchRecentAuctions(
  signal?: AbortSignal,
): Promise<RecentAuctionsPayload | null> {
  try {
    const response = await fetch(`${API_URL}/api/recent-auctions`, {
      cache: "no-store",
      signal,
    });
    const data = (await readJson(response)) as RecentAuctionsResponse &
      RecentAuctionsApiError;

    if (!response.ok || !isRecentAuctionsPayload(data.recentAuctions)) {
      return null;
    }
    return data.recentAuctions;
  } catch (error: unknown) {
    if (isAbortError(error)) throw error;
    return null;
  }
}
