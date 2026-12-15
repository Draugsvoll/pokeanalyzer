import type {
  RecentAuction,
  RecentAuctionFormatGroup,
  RecentAuctionMarketGroup,
  RecentAuctionMetadata,
  RecentAuctionsPayload,
} from "../../src/types/news.js";
import { hasValidRecentAuctionRequiredFields } from "../../src/utils/recentAuctionsPayload.js";

export const RECENT_AUCTIONS_REFRESH_INTERVAL_MS = 13 * 24 * 60 * 60 * 1_000;

export const RECENT_AUCTIONS_GROK_OPTIONS = {
  model: "grok-4.7",
  reasoningEffort: "low",
  timeoutMs: 600_000,
  useCodeInterpreter: false,
  store: false,
} as const;

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireField(
  record: UnknownRecord,
  field: string,
  path: string,
): unknown {
  if (!Object.prototype.hasOwnProperty.call(record, field)) {
    throw new Error(`${path} is missing required field "${field}"`);
  }
  return record[field];
}

function asText(value: unknown): string {
  if (typeof value === "string") return value;
  if (value == null) return "";
  return String(value);
}

function asNullableText(value: unknown): string | null {
  if (value == null) return null;
  return typeof value === "string" ? value : String(value);
}

function asNullablePrice(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value !== "string" || !value.trim()) return null;
  const price = Number(value.replace(/[$,\s]/g, ""));
  return Number.isFinite(price) ? price : null;
}

function asNullableCount(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function parseMetadata(value: unknown, path: string): RecentAuctionMetadata {
  if (!isRecord(value)) throw new Error(`${path} must be an object`);
  return {
    saleDate: asNullableText(requireField(value, "saleDate", path)),
    bidCount: asNullableCount(value.bidCount),
    marketplace: asNullableText(requireField(value, "marketplace", path)),
    saleType: asNullableText(requireField(value, "saleType", path)),
    country: asNullableText(value.country),
    currency: asNullableText(value.currency),
  };
}

function parseAuction(
  value: unknown,
  path: string,
  sealed: boolean,
  stored = false,
): RecentAuction {
  if (!isRecord(value)) throw new Error(`${path} must be an object`);

  const fields = [
    "name",
    "id",
    "setName",
    "variant",
    "title",
    "summary",
    "condition",
    "url",
    "price",
    "metadata",
    "imageUrl",
    ...(sealed ? ["productType", "productFamily"] : ["cardNumber", "rarity"]),
  ];
  for (const field of fields) requireField(value, field, path);
  if (stored) requireField(value, "imageUrl", path);
  if (!hasValidRecentAuctionRequiredFields(value)) {
    throw new Error(`${path} has invalid required field values`);
  }

  return {
    name: asText(value.name),
    id: asText(value.id),
    setName: asText(value.setName),
    variant: asText(value.variant),
    title: asText(value.title),
    summary: asText(value.summary),
    condition: asText(value.condition),
    url: asText(value.url),
    price: asNullablePrice(value.price),
    metadata: parseMetadata(value.metadata, `${path}.metadata`),
    imageUrl: asNullableText(value.imageUrl),
    ...(sealed
      ? {
          productType: asText(value.productType),
          productFamily: asText(value.productFamily),
        }
      : {
          cardNumber: asText(value.cardNumber),
          rarity: asText(value.rarity),
        }),
  };
}

function parseFormatGroup(
  value: unknown,
  path: string,
  sealed: boolean,
  stored = false,
): RecentAuctionFormatGroup {
  if (!isRecord(value)) throw new Error(`${path} must be an object`);
  const result = {} as RecentAuctionFormatGroup;
  for (const era of ["modern", "vintage"] as const) {
    const entries = requireField(value, era, path);
    if (!Array.isArray(entries)) {
      throw new Error(`${path}.${era} must be an array`);
    }
    result[era] = entries.map((entry, index) =>
      parseAuction(entry, `${path}.${era}[${index}]`, sealed, stored),
    );
  }
  return result;
}

function parseMarketGroup(
  value: unknown,
  path: string,
  stored = false,
): RecentAuctionMarketGroup {
  if (!isRecord(value)) throw new Error(`${path} must be an object`);
  return {
    ungraded: parseFormatGroup(
      requireField(value, "ungraded", path),
      `${path}.ungraded`,
      false,
      stored,
    ),
    graded: parseFormatGroup(
      requireField(value, "graded", path),
      `${path}.graded`,
      false,
      stored,
    ),
    sealed: parseFormatGroup(
      requireField(value, "sealed", path),
      `${path}.sealed`,
      true,
      stored,
    ),
  };
}

function parseReport(
  value: unknown,
  generatedAt: string,
  stored = false,
): RecentAuctionsPayload {
  if (!isRecord(value)) throw new Error("Recent auctions response must be an object");
  return {
    generatedAt,
    "high-end": parseMarketGroup(
      requireField(value, "high-end", "response"),
      "high-end",
      stored,
    ),
    regular: parseMarketGroup(
      requireField(value, "regular", "response"),
      "regular",
      stored,
    ),
  };
}

export function parseRecentAuctionsResponse(
  responseText: string,
  generatedAt: string,
): RecentAuctionsPayload {
  let parsed: unknown;
  try {
    parsed = JSON.parse(responseText);
  } catch (error) {
    throw new Error("Recent auctions response was not valid JSON", {
      cause: error,
    });
  }
  return parseReport(parsed, generatedAt);
}

export function parseStoredRecentAuctionsPayload(
  value: unknown,
): RecentAuctionsPayload {
  if (!isRecord(value) || typeof value.generatedAt !== "string") {
    throw new Error("Stored recent auctions payload is invalid");
  }
  return parseReport(value, value.generatedAt, true);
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
