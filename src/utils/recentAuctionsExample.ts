import exampleJson from "../../auction-response.json?raw";
import type {
  RecentAuction,
  RecentAuctionFormatGroup,
  RecentAuctionMarketGroup,
  RecentAuctionsPayload,
} from "../types/news";

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asRecord(value: unknown, path: string): UnknownRecord {
  if (!isRecord(value)) {
    throw new Error(`Example auctions: ${path} must be an object`);
  }
  return value;
}

function asText(value: unknown): string {
  return typeof value === "string" ? value : "";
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

function inferProductFamily(name: string): string {
  if (/elite trainer box/i.test(name)) return "Elite Trainer Box";
  if (/booster bundle/i.test(name)) return "Booster Bundle";
  if (/booster box/i.test(name)) return "Booster Box";
  if (/booster pack/i.test(name)) return "Booster Pack";
  return "";
}

function parseExampleAuction(value: unknown, sealed: boolean): RecentAuction {
  const record = asRecord(value, "auction entry");
  const metadata = isRecord(record.metadata) ? record.metadata : {};
  const name = asText(record.name);
  const base: RecentAuction = {
    name,
    id: asText(record.id),
    setName: asText(record.setName),
    variant: asText(record.variant),
    title: asText(record.title),
    summary: asText(record.summary),
    condition: asText(record.condition),
    url: asText(record.url),
    price: asNullablePrice(record.price),
    metadata: {
      saleDate: asNullableText(metadata.saleDate),
      bidCount: asNullableCount(metadata.bidCount),
      marketplace: asNullableText(metadata.marketplace),
      saleType: asNullableText(metadata.saleType),
      country: asNullableText(metadata.country),
      currency: asNullableText(metadata.currency),
    },
    imageUrl: asNullableText(record.imageUrl),
  };

  if (sealed) {
    return {
      ...base,
      productType: "sealed",
      productFamily:
        asText(record.productFamily) || inferProductFamily(name),
    };
  }

  return {
    ...base,
    ...(typeof record.cardNumber === "string" && {
      cardNumber: record.cardNumber,
    }),
    ...(typeof record.rarity === "string" && { rarity: record.rarity }),
  };
}

function parseExampleFormatGroup(
  value: unknown,
  sealed: boolean,
): RecentAuctionFormatGroup {
  const record = asRecord(value, "format group");
  const parseEra = (era: "modern" | "vintage") => {
    const entries = record[era];
    if (!Array.isArray(entries)) {
      throw new Error(`Example auctions: ${era} must be an array`);
    }
    return entries.map((entry) => parseExampleAuction(entry, sealed));
  };

  return { modern: parseEra("modern"), vintage: parseEra("vintage") };
}

function parseExampleMarketGroup(value: unknown): RecentAuctionMarketGroup {
  const record = asRecord(value, "market group");
  return {
    ungraded: parseExampleFormatGroup(record.ungraded, false),
    graded: parseExampleFormatGroup(record.graded, false),
    sealed: parseExampleFormatGroup(record.sealed, true),
  };
}

function createExamplePayload(): RecentAuctionsPayload {
  const response: unknown = JSON.parse(exampleJson);
  const record = asRecord(response, "response");
  return {
    generatedAt: new Date().toISOString(),
    "high-end": parseExampleMarketGroup(record["high-end"]),
    regular: parseExampleMarketGroup(record.regular),
  };
}

export const recentAuctionsExample = createExamplePayload();
