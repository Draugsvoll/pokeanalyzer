import type { RecentAuctionsPayload } from "../types/news";

type UnknownRecord = Record<string, unknown>;

const FORMATS = ["ungraded", "graded", "sealed"] as const;
const ERAS = ["modern", "vintage"] as const;
const COMMON_FIELDS = [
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
] as const;
const METADATA_FIELDS = [
  "saleDate",
  "marketplace",
  "saleType",
] as const;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasFields(value: unknown, fields: readonly string[]): value is UnknownRecord {
  return (
    isRecord(value) &&
    fields.every((field) => Object.prototype.hasOwnProperty.call(value, field))
  );
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isHttpUrl(value: unknown): value is string {
  if (!isNonEmptyString(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidSaleDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const timestamp = Date.parse(`${value}T00:00:00.000Z`);
  return (
    Number.isFinite(timestamp) &&
    new Date(timestamp).toISOString().slice(0, 10) === value
  );
}

export function hasValidRecentAuctionRequiredFields(value: unknown): boolean {
  if (!isRecord(value) || !isRecord(value.metadata)) return false;
  return (
    isNonEmptyString(value.name) &&
    isNonEmptyString(value.id) &&
    isHttpUrl(value.imageUrl) &&
    isNonEmptyString(value.title) &&
    isNonEmptyString(value.summary) &&
    isNonEmptyString(value.condition) &&
    isHttpUrl(value.url) &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price > 0 &&
    isValidSaleDate(value.metadata.saleDate) &&
    isNonEmptyString(value.metadata.marketplace)
  );
}

function isAuction(value: unknown, sealed: boolean): boolean {
  if (
    !hasFields(value, [
      ...COMMON_FIELDS,
      ...(sealed ? ["productType", "productFamily"] : ["cardNumber", "rarity"]),
    ]) ||
    !hasFields(value.metadata, METADATA_FIELDS)
  ) {
    return false;
  }
  return hasValidRecentAuctionRequiredFields(value);
}

function isFormatGroup(value: unknown, sealed: boolean): boolean {
  if (!isRecord(value)) return false;
  return ERAS.every(
    (era) =>
      Array.isArray(value[era]) &&
      (value[era] as unknown[]).every((entry) => isAuction(entry, sealed)),
  );
}

function isMarketGroup(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return FORMATS.every((format) =>
    isFormatGroup(value[format], format === "sealed"),
  );
}

export function isRecentAuctionsPayload(
  value: unknown,
): value is RecentAuctionsPayload {
  return (
    hasFields(value, ["generatedAt", "high-end", "regular"]) &&
    typeof value.generatedAt === "string" &&
    isMarketGroup(value["high-end"]) &&
    isMarketGroup(value.regular)
  );
}
