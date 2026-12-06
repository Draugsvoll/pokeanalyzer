import { CompSniperRateLimitError } from "./compsniperErrors.js";
import { getTcgApiConfig } from "./tcgCompsApi.js";
import {
  isRecord,
  isTcgOffer,
  isTcgSale,
  type TcgOffer,
  type TcgSale,
} from "../../shared/tcgExplorer.js";

type ApiConfig = ReturnType<typeof getTcgApiConfig>;

function number(value: unknown) {
  if (typeof value === "string" && /^\d+(?:\.\d+)?$/.test(value)) {
    return Number(value);
  }
  return value;
}

function hasSellerPhotos(value: unknown) {
  return (
    value === true ||
    (typeof value === "string" &&
      value.trim().toLocaleLowerCase("en-US") === "true")
  );
}

function getImageUrl(value: unknown) {
  if (typeof value !== "string") return null;
  const imageUrl = value.trim();
  return /^https?:\/\/[^\s]+$/i.test(imageUrl) ? imageUrl : null;
}

function requestUrl(
  endpoint: string,
  productId: number,
  side: "sold" | "active",
) {
  const url = new URL(endpoint);
  url.searchParams.set("productId", String(productId));
  url.searchParams.delete("keyword");
  url.searchParams.delete("variant");
  url.searchParams.delete("language");
  url.searchParams.delete("condition");
  url.searchParams.set("count", side === "sold" ? "250" : "50");
  if (side === "sold") url.searchParams.set("history", "none");
  else url.searchParams.set("page", "1");
  return url;
}

async function requestItems(
  endpoint: string,
  productId: number,
  side: "sold" | "active",
  signal: AbortSignal,
  config: ApiConfig,
) {
  const response = await fetch(requestUrl(endpoint, productId, side), {
    headers: { Authorization: `Bearer ${config.key}` },
    signal: AbortSignal.any([signal, AbortSignal.timeout(30_000)]),
  });
  if (!response.ok) {
    await response.body?.cancel();
    if (response.status === 429) throw new CompSniperRateLimitError();
    throw new Error(`TCGplayer sealed search failed (${response.status})`);
  }
  const data: unknown = await response.json();
  if (
    !isRecord(data) ||
    !isRecord(data.product) ||
    Number(data.product.productId) !== productId ||
    data.product.sealed !== true ||
    !Array.isArray(data.items)
  ) {
    throw new Error("TCGplayer did not confirm the requested sealed product");
  }
  return data.items.filter(
    (row) =>
      side !== "sold" || !isRecord(row) || !hasSellerPhotos(row.hasPhotos),
  );
}

function common(row: Record<string, unknown>) {
  return {
    price: number(row.price),
    shippingPrice: number(row.shipping),
    condition: row.condition == null ? null : String(row.condition),
    language: row.language == null ? null : String(row.language),
    quantity: row.quantity == null ? null : number(row.quantity),
    imageUrl: getImageUrl(row.imageUrl),
  };
}

export async function fetchSealedTcgSales(
  productId: number,
  signal: AbortSignal,
  config = getTcgApiConfig(),
): Promise<TcgSale[]> {
  const items = await requestItems(
    config.salesUrl,
    productId,
    "sold",
    signal,
    config,
  );
  return items.map((item) => {
    if (!isRecord(item)) throw new Error("Invalid TCGplayer sealed sale");
    const sale = {
      ...common(item),
      variant: item.variant == null ? null : String(item.variant),
      soldDate: item.soldAt == null ? null : String(item.soldAt),
    };
    if (!isTcgSale(sale)) throw new Error("Invalid TCGplayer sealed sale");
    return sale;
  });
}

export async function fetchSealedTcgOffers(
  productId: number,
  signal: AbortSignal,
  config = getTcgApiConfig(),
): Promise<{ offers: TcgOffer[]; offersMatched: boolean }> {
  const items = await requestItems(
    config.listingsUrl,
    productId,
    "active",
    signal,
    config,
  );
  const offers = items.map((item) => {
    if (!isRecord(item)) throw new Error("Invalid TCGplayer sealed listing");
    const offer = {
      ...common(item),
      printing: item.variant == null ? null : String(item.variant),
      sellerName: item.sellerName == null ? null : String(item.sellerName),
      sellerRating: number(item.sellerRating) ?? null,
      verifiedSeller:
        typeof item.verifiedSeller === "boolean" ? item.verifiedSeller : null,
      directSeller:
        typeof item.directSeller === "boolean" ? item.directSeller : null,
      goldSeller: typeof item.goldSeller === "boolean" ? item.goldSeller : null,
      sellerSales: item.sellerSales == null ? null : number(item.sellerSales),
      sellerLocation:
        item.sellerLocation == null ? null : String(item.sellerLocation),
    };
    if (!isTcgOffer(offer)) throw new Error("Invalid TCGplayer sealed listing");
    return offer;
  });
  return { offers, offersMatched: true };
}

export const sealedTcgApi = { fetchSealedTcgOffers, fetchSealedTcgSales };
