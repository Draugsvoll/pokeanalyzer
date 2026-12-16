import type {
  RecentAuction,
  RecentAuctionsPayload,
  RecentAuctionProductType,
  RecentAuctionSaleType,
} from "../types/news";

type UnknownRecord = Record<string, unknown>;

type RawRecentAuction = {
  title: string;
  price: number;
  summary: string;
  url: string;
  sale_date: string;
  country?: string | null;
  condition: string;
  sale_type: RecentAuctionSaleType;
  bid_count?: number | null;
  marketplace: string;
  product_type: RecentAuctionProductType;
};

const REQUIRED_RESPONSE_FIELDS = [
  "title",
  "price",
  "summary",
  "url",
  "sale_date",
  "condition",
  "sale_type",
  "marketplace",
  "product_type",
] as const;

const REQUIRED_STORED_FIELDS = [
  "title",
  "price",
  "summary",
  "url",
  "saleDate",
  "country",
  "condition",
  "saleType",
  "bidCount",
  "marketplace",
  "productType",
] as const;

const MIN_RECENT_AUCTION_SALES = 5;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasFields(
  value: unknown,
  fields: readonly string[],
): value is UnknownRecord {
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
  const timestamp = Date.parse(value + "T00:00:00.000Z");
  return (
    Number.isFinite(timestamp) &&
    new Date(timestamp).toISOString().slice(0, 10) === value
  );
}

function isValidBidCount(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function isOptionalCountry(value: unknown): value is string | null | undefined {
  return value === undefined || value === null || isNonEmptyString(value);
}

function isOptionalBidCount(
  value: unknown,
): value is number | null | undefined {
  return value === undefined || value === null || isValidBidCount(value);
}

export function hasValidRecentAuctionRequiredFields(
  value: unknown,
): value is RawRecentAuction {
  return (
    hasFields(value, REQUIRED_RESPONSE_FIELDS) &&
    isNonEmptyString(value.title) &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price > 0 &&
    isNonEmptyString(value.summary) &&
    isHttpUrl(value.url) &&
    isValidSaleDate(value.sale_date) &&
    isOptionalCountry(value.country) &&
    isNonEmptyString(value.condition) &&
    (value.sale_type === "auction" || value.sale_type === "fixed_price") &&
    isOptionalBidCount(value.bid_count) &&
    isNonEmptyString(value.marketplace) &&
    (value.product_type === "single" || value.product_type === "sealed")
  );
}

function isRecentAuction(value: unknown): value is RecentAuction {
  return (
    hasFields(value, REQUIRED_STORED_FIELDS) &&
    isNonEmptyString(value.title) &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price > 0 &&
    isNonEmptyString(value.summary) &&
    isHttpUrl(value.url) &&
    isValidSaleDate(value.saleDate) &&
    (value.country === null || isNonEmptyString(value.country)) &&
    isNonEmptyString(value.condition) &&
    (value.saleType === "auction" || value.saleType === "fixed_price") &&
    (value.bidCount === null || isValidBidCount(value.bidCount)) &&
    isNonEmptyString(value.marketplace) &&
    (value.productType === "single" || value.productType === "sealed")
  );
}

export function parseRecentAuctionResponseItems(
  value: unknown,
): RecentAuction[] {
  if (!Array.isArray(value)) {
    throw new Error("Recent auctions response must be an array");
  }
  if (value.length < MIN_RECENT_AUCTION_SALES) {
    throw new Error(
      `Recent auctions response must contain at least ${MIN_RECENT_AUCTION_SALES} sales`,
    );
  }

  return value.map((entry, index) => {
    if (!hasValidRecentAuctionRequiredFields(entry)) {
      throw new Error("Sale " + (index + 1) + " has missing or invalid fields");
    }

    return {
      title: entry.title.trim(),
      price: entry.price,
      summary: entry.summary.trim(),
      url: entry.url.trim(),
      saleDate: entry.sale_date,
      country: entry.country?.trim() || null,
      condition: entry.condition.trim(),
      saleType: entry.sale_type,
      bidCount: entry.bid_count ?? null,
      marketplace: entry.marketplace.trim(),
      productType: entry.product_type,
    };
  });
}

export function isRecentAuctionsPayload(
  value: unknown,
): value is RecentAuctionsPayload {
  return (
    hasFields(value, ["generatedAt", "sales"]) &&
    typeof value.generatedAt === "string" &&
    Number.isFinite(Date.parse(value.generatedAt)) &&
    Array.isArray(value.sales) &&
    value.sales.length >= MIN_RECENT_AUCTION_SALES &&
    value.sales.every(isRecentAuction)
  );
}
