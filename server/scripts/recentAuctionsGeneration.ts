import type { RecentAuctionsPayload } from "../../src/types/news.js";
import {
  isRecentAuctionsPayload,
  parseRecentAuctionResponseItems,
} from "../../src/utils/recentAuctionsPayload.js";

export const RECENT_AUCTIONS_REFRESH_INTERVAL_MS = 13 * 24 * 60 * 60 * 1_000;

export const RECENT_AUCTIONS_GROK_OPTIONS = {
  model: "grok-4.7",
  reasoningEffort: "high",
  timeoutMs: 600_000,
  useCodeInterpreter: false,
  store: false,
} as const;

export function parseRecentAuctionsResponse(
  responseText: string,
  generatedAt: string,
): RecentAuctionsPayload {
  let parsed: unknown;
  try {
    parsed = JSON.parse(responseText) as unknown;
  } catch (error) {
    throw new Error("Recent auctions response was not valid JSON", {
      cause: error,
    });
  }

  return {
    generatedAt,
    sales: parseRecentAuctionResponseItems(parsed),
  };
}

export function parseStoredRecentAuctionsPayload(
  value: unknown,
): RecentAuctionsPayload {
  if (!isRecentAuctionsPayload(value)) {
    throw new Error("Stored recent auctions payload is invalid");
  }
  return value;
}

export function isRecentAuctionsFresh(
  generatedAt: string,
  now = Date.now(),
): boolean {
  const generatedAtMs = Date.parse(generatedAt);
  return (
    Number.isFinite(generatedAtMs) &&
    now - generatedAtMs < RECENT_AUCTIONS_REFRESH_INTERVAL_MS
  );
}
