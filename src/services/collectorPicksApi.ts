import { isAbortError } from "../hooks/useAbortableRequest";
import type { CollectorPicksPayload } from "../types/collectorPicks";
import { isCollectorPicksPayload } from "../utils/collectorPicksPayload";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const COLLECTOR_PICKS_CACHE_KEY = "pokelyzer:collector-picks:v1";
const COLLECTOR_PICKS_CACHE_MAX_AGE_MS = 12 * 60 * 60 * 1_000;

type CollectorPicksApiResponse = {
  collectorPicks?: unknown;
};

export type CachedCollectorPicks = {
  collectorPicks: CollectorPicksPayload;
  isFresh: boolean;
};

export function readCachedCollectorPicks(): CachedCollectorPicks | null {
  try {
    const stored = localStorage.getItem(COLLECTOR_PICKS_CACHE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored) as {
      cachedAt?: unknown;
      collectorPicks?: unknown;
    };
    if (!isCollectorPicksPayload(parsed.collectorPicks)) return null;

    const cachedAt = typeof parsed.cachedAt === "number" ? parsed.cachedAt : 0;
    return {
      collectorPicks: parsed.collectorPicks,
      isFresh:
        cachedAt > 0 &&
        Date.now() - cachedAt < COLLECTOR_PICKS_CACHE_MAX_AGE_MS,
    };
  } catch {
    return null;
  }
}

export function cacheCollectorPicks(
  collectorPicks: CollectorPicksPayload,
): void {
  if (!isCollectorPicksPayload(collectorPicks)) return;

  try {
    localStorage.setItem(
      COLLECTOR_PICKS_CACHE_KEY,
      JSON.stringify({ cachedAt: Date.now(), collectorPicks }),
    );
  } catch {
    // The picks still render when browser storage is unavailable.
  }
}

export async function fetchCollectorPicks(
  signal?: AbortSignal,
): Promise<CollectorPicksPayload | null> {
  try {
    const response = await fetch(`${API_URL}/api/collector-picks`, {
      cache: "no-store",
      signal,
    });
    const data = (await response.json()) as CollectorPicksApiResponse;

    if (!response.ok || !isCollectorPicksPayload(data.collectorPicks)) {
      return null;
    }
    return data.collectorPicks;
  } catch (error: unknown) {
    if (isAbortError(error)) throw error;
    return null;
  }
}
