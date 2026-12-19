import type { PokeTraceCatalogCard } from "./pokeTraceCatalog.js";
import { POKETRACE_CURRENCY } from "./pokeTraceCurrency.js";
import { calculateDisplayedPriceChangePercent } from "./pokeTracePriceChange.js";
import type { PriceChangePeriod } from "./priceChangePeriod.js";
import { selectUniqueSetCardsByPrice } from "./selectUniqueSetCards.js";

// Only set-list percentages and their gainers/losers rankings use this minimum.
const MINIMUM_SET_LIST_VALUE = 10;

export type PokeTraceSetSummary = {
  asOf: string;
  comparableCards: number;
  currency: string;
  oneDayChangePercent: number | null;
  pricedCards: number;
  setName: string;
  sevenDayChangePercent: number | null;
  thirtyDayChangePercent: number | null;
  uniqueCards: number;
};

export function getPokeTraceSetChangePercent(
  summary: PokeTraceSetSummary | undefined,
  period: PriceChangePeriod,
) {
  if (!summary) return null;
  if (period === "1d") return summary.oneDayChangePercent;
  if (period === "30d") return summary.thirtyDayChangePercent;
  return summary.sevenDayChangePercent;
}

function nearMintPrice(card: PokeTraceCatalogCard) {
  const price = card.conditionPrices.NEAR_MINT;
  return typeof price === "number" && Number.isFinite(price) && price > 0
    ? price
    : null;
}

function summarizeChange(
  uniqueCards: readonly PokeTraceCatalogCard[],
  period: PriceChangePeriod,
  totalValue: number,
) {
  if (totalValue < MINIMUM_SET_LIST_VALUE) return null;

  let currentValue = 0;
  let previousValue = 0;
  for (const card of uniqueCards) {
    const currentPrice = nearMintPrice(card);
    const previousPrice = card.priceSnapshots[period];
    if (
      currentPrice == null ||
      typeof previousPrice !== "number" ||
      !Number.isFinite(previousPrice) ||
      previousPrice <= 0
    ) {
      continue;
    }
    currentValue += currentPrice;
    previousValue += previousPrice;
  }

  return calculateDisplayedPriceChangePercent(currentValue, previousValue);
}

function summarizeSet(
  setName: string,
  cards: readonly PokeTraceCatalogCard[],
  asOf: string,
): PokeTraceSetSummary {
  const uniqueCards = selectUniqueSetCardsByPrice(cards, nearMintPrice);
  const currency = POKETRACE_CURRENCY;
  let comparableCards = 0;
  let pricedCards = 0;
  let totalValue = 0;

  for (const card of uniqueCards) {
    const currentPrice = nearMintPrice(card);
    if (currentPrice === null) continue;
    pricedCards += 1;
    totalValue += currentPrice;

    const previousPrice = card.priceSnapshots["7d"];
    if (
      typeof previousPrice !== "number" ||
      !Number.isFinite(previousPrice) ||
      previousPrice <= 0
    ) {
      continue;
    }

    comparableCards += 1;
  }

  return {
    asOf,
    comparableCards,
    currency,
    oneDayChangePercent: summarizeChange(uniqueCards, "1d", totalValue),
    pricedCards,
    setName,
    sevenDayChangePercent: summarizeChange(uniqueCards, "7d", totalValue),
    thirtyDayChangePercent: summarizeChange(uniqueCards, "30d", totalValue),
    uniqueCards: uniqueCards.length,
  };
}

export function createPokeTraceSetSummaries(
  cards: readonly PokeTraceCatalogCard[],
  asOf: string,
) {
  const cardsBySet = new Map<string, PokeTraceCatalogCard[]>();
  const setNames = new Map<string, string>();

  for (const card of cards) {
    const key = card.setName.trim().toLocaleLowerCase("en-US");
    if (!key) continue;
    setNames.set(key, card.setName.trim());
    const setCards = cardsBySet.get(key);
    if (setCards) setCards.push(card);
    else cardsBySet.set(key, [card]);
  }

  return [...cardsBySet.entries()]
    .map(([key, setCards]) =>
      summarizeSet(setNames.get(key) ?? setCards[0].setName, setCards, asOf),
    )
    .sort((left, right) =>
      left.setName.localeCompare(right.setName, "en-US", {
        sensitivity: "base",
      }),
    );
}
