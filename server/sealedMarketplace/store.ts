import { ensurePokeTraceReady, pokeTraceDb } from "../db/pokeTraceDb.js";
import { EBAY_CACHE_MS } from "../db/ebayStore.js";
import { TCG_CACHE_MS } from "../tcg/store.js";
import {
  isSealedEbayListingsResponse,
  isSealedTcgSnapshot,
  type SealedEbayMode,
  type SealedEbayListingsResponse,
  type SealedTcgSnapshot,
} from "../../shared/sealedMarketplace.js";
import { isEbayListings, type EbayListings } from "../../shared/ebaySearch.js";
import { parsePokeTraceSavedResponses } from "../../shared/pokeTraceSavedResponses.js";

export type SealedMarketplaceContext = {
  id: string;
  name: string;
  setName: string;
  productFamily: string;
  variant: string;
  tcgplayerId: number | null;
  savedResponses: Record<string, unknown>;
};

function positiveInteger(value: unknown) {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

export async function getSealedMarketplaceContext(productId: string) {
  await ensurePokeTraceReady();
  const result = await pokeTraceDb.execute({
    sql: `SELECT id, name, set_name, product_family, variant,
                 tcgplayer_id, saved_responses
          FROM poketrace_sealed_products WHERE id = ?`,
    args: [productId],
  });
  const row = result.rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    name: String(row.name ?? "").trim(),
    setName: String(row.set_name ?? "").trim(),
    productFamily: String(row.product_family ?? "").trim(),
    variant: String(row.variant ?? "").trim(),
    tcgplayerId: positiveInteger(row.tcgplayer_id),
    savedResponses: parsePokeTraceSavedResponses(row.saved_responses),
  } satisfies SealedMarketplaceContext;
}

function ebayCacheField(mode: SealedEbayMode) {
  return mode === "new" ? "sealed_ebay_new" : "sealed_ebay_used";
}

export function getCachedSealedEbayResponse(
  savedResponses: Record<string, unknown>,
  query: string,
  mode: SealedEbayMode,
  now = Date.now(),
): SealedEbayListingsResponse | null {
  const value = savedResponses[ebayCacheField(mode)];
  if (
    !isSealedEbayListingsResponse(value) ||
    !isEbayListings(value.sold) ||
    !isEbayListings(value.active) ||
    value.request_query !== query ||
    typeof value.timestamp !== "string"
  ) {
    return null;
  }
  const timestamp = Date.parse(value.timestamp);
  const age = now - timestamp;
  return Number.isFinite(timestamp) && age >= 0 && age < EBAY_CACHE_MS
    ? value
    : null;
}

export async function saveSealedEbayResponse(
  productId: string,
  mode: SealedEbayMode,
  response: SealedEbayListingsResponse,
) {
  if (
    !isSealedEbayListingsResponse(response) ||
    !isEbayListings(response.sold) ||
    !isEbayListings(response.active) ||
    !response.request_query.trim()
  ) {
    return null;
  }
  const stored = { ...response, timestamp: new Date().toISOString() };
  await ensurePokeTraceReady();
  const result = await pokeTraceDb.execute({
    sql: `UPDATE poketrace_sealed_products
          SET saved_responses = json_set(saved_responses, ?, json(?))
          WHERE id = ?`,
    args: [`$.${ebayCacheField(mode)}`, JSON.stringify(stored), productId],
  });
  if (result.rowsAffected !== 1) {
    throw new Error("Sealed product was not updated");
  }
  return stored;
}

export function getCachedSealedTcgSnapshot(
  savedResponses: Record<string, unknown>,
  productId: number,
  now = Date.now(),
): SealedTcgSnapshot | null {
  const value = savedResponses.sealed_tcg_listings;
  if (
    !isSealedTcgSnapshot(value) ||
    value.productId !== productId ||
    value.sales === null ||
    value.offers === null
  ) {
    return null;
  }
  const timestamp = Date.parse(value.fetchedAt);
  const age = now - timestamp;
  return Number.isFinite(timestamp) && age >= 0 && age < TCG_CACHE_MS
    ? value
    : null;
}

export async function saveSealedTcgSnapshot(
  productId: string,
  snapshot: SealedTcgSnapshot,
) {
  if (
    !isSealedTcgSnapshot(snapshot) ||
    snapshot.sales === null ||
    snapshot.offers === null
  ) {
    throw new Error("Cannot save incomplete TCG sealed listings");
  }
  await ensurePokeTraceReady();
  const result = await pokeTraceDb.execute({
    sql: `UPDATE poketrace_sealed_products
          SET saved_responses = json_set(saved_responses, '$.sealed_tcg_listings', json(?))
          WHERE id = ?`,
    args: [JSON.stringify(snapshot), productId],
  });
  if (result.rowsAffected !== 1) {
    throw new Error("Sealed product was not updated");
  }
}

export function isCompleteSealedEbayResponse(
  value: unknown,
): value is SealedEbayListingsResponse & {
  sold: EbayListings;
  active: EbayListings;
} {
  return (
    isSealedEbayListingsResponse(value) &&
    isEbayListings(value.sold) &&
    isEbayListings(value.active)
  );
}
