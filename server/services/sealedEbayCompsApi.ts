import { CompSniperRateLimitError } from "./compsniperErrors.js";
import { isEbayListings, type EbayListings } from "../../shared/ebaySearch.js";
import {
  SEALED_EBAY_POKEMON_TITLE_FILTER_SET,
  type SealedEbayMode,
} from "../../shared/sealedMarketplace.js";
import type { SealedMarketplaceContext } from "../sealedMarketplace/store.js";

const CATEGORY_BY_FAMILY: Record<string, string> = {
  // eBay US: CCG Sealed Boxes.
  booster_box: "261044",
  booster_bundle: "261044",
  box_collection: "261044",
  collection_box: "261044",
  elite_trainer_box: "261044",
  tin: "261044",
  // eBay US: CCG Sealed Packs.
  blister: "183456",
  booster_pack: "183456",
  // eBay US: CCG Sealed Cases.
  booster_case: "261045",
  sealed_case: "261045",
  // eBay US: CCG Sealed Decks & Kits.
  deck: "183457",
  kit: "183457",
};

const NEGATIVE_TERMS_BY_FAMILY: Record<string, string[]> = {
  blister: ["-case"],
  booster_box: ["-case"],
  booster_bundle: ["-case"],
  elite_trainer_box: ["-case"],
  box_collection: ["-case"],
  collection_box: ["-case"],
  booster_pack: ["-case"],
  deck: ["-case"],
  kit: ["-case"],
  tin: ["-case"],
};

const EXPLICIT_LANGUAGES = [
  "English",
  "Japanese",
  "Korean",
  "Chinese",
  "French",
  "German",
  "Italian",
  "Spanish",
  "Portuguese",
] as const;

function normalizeFamily(value: string) {
  return value
    .trim()
    .toLocaleLowerCase("en-US")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function normalizeText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("en-US")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function isMiscellaneousCardsAndProductsSet(setName: string) {
  return (
    normalizeText(setName) ===
    normalizeText(SEALED_EBAY_POKEMON_TITLE_FILTER_SET)
  );
}

function findExplicitLanguage(context: SealedMarketplaceContext) {
  const text = `${context.name} ${context.variant}`;
  for (const language of EXPLICIT_LANGUAGES) {
    if (new RegExp(`\\b${language}\\b`, "i").test(text)) return language;
  }
  return undefined;
}

function buildKeyword(context: SealedMarketplaceContext) {
  const parts = [context.name];
  const normalizedName = normalizeText(context.name);
  const normalizedSet = normalizeText(context.setName);
  if (
    context.setName &&
    !isMiscellaneousCardsAndProductsSet(context.setName) &&
    !normalizedName.includes(normalizedSet)
  ) {
    parts.push(context.setName);
  }
  const normalizedVariant = normalizeText(context.variant);
  if (
    context.variant &&
    normalizedVariant !== "normal" &&
    !normalizedName.includes(normalizedVariant)
  ) {
    parts.push(context.variant);
  }
  const language = findExplicitLanguage(context);
  if (
    language &&
    !normalizeText(parts.join(" ")).includes(language.toLowerCase())
  ) {
    parts.push(language);
  }

  const family = normalizeFamily(context.productFamily);
  const negativeTerms = NEGATIVE_TERMS_BY_FAMILY[family] ?? [];
  return [...parts.filter(Boolean), ...negativeTerms].join(" ").trim();
}

export function buildSealedEbaySearch(
  context: SealedMarketplaceContext,
  mode: SealedEbayMode,
  side: "sold" | "active",
) {
  const keyword = buildKeyword(context);
  const family = normalizeFamily(context.productFamily);
  const categoryId = CATEGORY_BY_FAMILY[family];
  const exactMatch = isMiscellaneousCardsAndProductsSet(context.setName);
  const aspectFilter: Record<string, string> = { Game: "Pokémon TCG" };
  const language = findExplicitLanguage(context);
  if (language) aspectFilter.Language = language;

  const params = new URLSearchParams({
    keyword,
    ebaySite: "ebay.com",
    itemCondition: mode,
    count: "240",
    page: "1",
    bestOfferPrice: "true",
    relevance: "true",
    exactMatch: String(exactMatch),
  });
  if (categoryId) params.set("categoryId", categoryId);
  params.set("aspectFilter", JSON.stringify(aspectFilter));
  if (side === "active") params.set("sold", "false");

  const cacheKey = JSON.stringify({
    ebaySite: "ebay.com",
    keyword,
    itemCondition: mode,
    categoryId: categoryId ?? null,
    aspectFilter,
    count: 240,
    bestOfferPrice: true,
    relevance: true,
    exactMatch,
  });

  return {
    keyword,
    cacheKey,
    url: `https://api.compsniper.com/v1/scrape?${params.toString()}`,
  };
}

function hasClearlyUnsealedTitle(title: string) {
  const withoutNegatedOpened = title.replace(
    /\b(?:never|not)(?:\s+(?:yet|been))*\s+opened\b/gi,
    " ",
  );
  return /\b(?:re[\s-]?sealed|un[\s-]?sealed|open[\s-]+box|empty|opened)\b/i.test(
    withoutNegatedOpened,
  );
}

function filterNewSealedEbayResponse(data: EbayListings): EbayListings {
  const items = data.items.filter((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return true;
    const title = (item as Record<string, unknown>).title;
    return typeof title !== "string" || !hasClearlyUnsealedTitle(title);
  });

  if (items.length === data.items.length) return data;
  return { ...data, items, totalItems: items.length };
}

export async function fetchSealedEbayComps(
  context: SealedMarketplaceContext,
  mode: SealedEbayMode,
  side: "sold" | "active",
  signal: AbortSignal,
): Promise<EbayListings> {
  const apiKey = process.env.COMPSNIPER_API_KEY;
  if (!apiKey) throw new Error("COMPSNIPER_API_KEY is not configured");
  const request = buildSealedEbaySearch(context, mode, side);
  const response = await fetch(request.url, {
    headers: { Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.any([signal, AbortSignal.timeout(30_000)]),
  });
  if (!response.ok) {
    await response.body?.cancel();
    if (response.status === 429) throw new CompSniperRateLimitError();
    throw new Error(
      `CompSniper sealed eBay request failed (${response.status})`,
    );
  }
  const data: unknown = await response.json();
  if (!isEbayListings(data)) throw new Error("Invalid sealed eBay response");
  return mode === "new" ? filterNewSealedEbayResponse(data) : data;
}

export function sealedEbayCacheKey(
  context: SealedMarketplaceContext,
  mode: SealedEbayMode,
) {
  return buildSealedEbaySearch(context, mode, "sold").cacheKey;
}
