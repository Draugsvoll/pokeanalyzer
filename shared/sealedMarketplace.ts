import { isEbayListings, type EbayListings } from "./ebaySearch.js";
import {
  isRecord,
  isTcgOffer,
  isTcgSale,
  type TcgOffer,
  type TcgSale,
} from "./tcgExplorer.js";

export const SEALED_EBAY_MODES = ["used", "new"] as const;
export type SealedEbayMode = (typeof SEALED_EBAY_MODES)[number];
export const SEALED_EBAY_POKEMON_TITLE_FILTER_SET =
  "Miscellaneous Cards & Products";

export function isSealedEbayMode(value: unknown): value is SealedEbayMode {
  return value === "used" || value === "new";
}

export type SealedEbayListingsResponse = {
  sold: EbayListings | null;
  active: EbayListings | null;
  request_query: string;
  timestamp?: string;
};

export function isSealedEbayListingsResponse(
  value: unknown,
): value is SealedEbayListingsResponse {
  if (!isRecord(value)) return false;
  return (
    (value.sold === null || isEbayListings(value.sold)) &&
    (value.active === null || isEbayListings(value.active)) &&
    typeof value.request_query === "string" &&
    (value.timestamp === undefined || typeof value.timestamp === "string")
  );
}

export type SealedTcgSnapshot = {
  productId: number;
  fetchedAt: string;
  sales: TcgSale[] | null;
  offers: TcgOffer[] | null;
  offersMatched: boolean;
};

export function isSealedTcgSnapshot(
  value: unknown,
): value is SealedTcgSnapshot {
  return (
    isRecord(value) &&
    Number.isSafeInteger(value.productId) &&
    typeof value.productId === "number" &&
    value.productId > 0 &&
    typeof value.fetchedAt === "string" &&
    Number.isFinite(Date.parse(value.fetchedAt)) &&
    (value.sales === null ||
      (Array.isArray(value.sales) && value.sales.every(isTcgSale))) &&
    (value.offers === null ||
      (Array.isArray(value.offers) && value.offers.every(isTcgOffer))) &&
    typeof value.offersMatched === "boolean"
  );
}
