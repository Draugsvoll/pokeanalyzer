import { formatCardNumber } from "../../../shared/formatCardNumber";
import { MINIMUM_GAINER_LOSER_PRICE } from "../../../shared/pokeTracePriceChange";
import type {
  PortfolioComparisonPeriod,
  PortfolioItem,
  PortfolioPnl,
  PortfolioSingle,
  PortfolioPriceSnapshot,
} from "../../types/portfolio";
import {
  resolveDisplayedPokeTracePriceChange,
  resolvePokeTraceCardPrice,
} from "../../utils/pokeTracePricing";

export type PortfolioSort =
  | "unsorted"
  | "name-az"
  | "price-high"
  | "price-low"
  | "change-high"
  | "change-low"
  | "pnl-high"
  | "pnl-low";

export type PortfolioFeaturedMetric = {
  item: PortfolioItem;
  change: number | null;
  value: number;
};

export type PortfolioPerformancePeriod = {
  period: PortfolioComparisonPeriod;
  amount: number | null;
  percent: number | null;
  pnlAmount: number | null;
  pnlPercent: number | null;
  missingAssets: number;
};

export function getPortfolioPerformance(items: PortfolioItem[]) {
  const periods: PortfolioPerformancePeriod[] = (
    ["1d", "7d", "30d"] as const
  ).map((period) => {
    let currentValue = 0;
    let previousValue = 0;
    let purchaseBasis = 0;
    let pnlMarketValue = 0;
    let included = 0;
    let pnlIncluded = 0;
    for (const item of items) {
      const current = portfolioPrice(item);
      const previous = portfolioComparisonPrice(item, period);
      const quantity = portfolioQuantity(item);
      if (current != null && previous != null && previous > 0) {
        currentValue += current * quantity;
        previousValue += previous * quantity;
        included++;
      }

      const cost = item.purchasePrice ?? current;
      if (previous != null && previous > 0 && cost != null && cost > 0) {
        pnlMarketValue += previous * quantity;
        purchaseBasis += cost * quantity;
        pnlIncluded++;
      }
    }
    const amount = included ? currentValue - previousValue : null;
    const pnlAmount = pnlIncluded ? pnlMarketValue - purchaseBasis : null;
    return {
      period,
      amount,
      pnlAmount,
      percent:
        amount != null && previousValue > 0
          ? (amount / previousValue) * 100
          : null,
      pnlPercent:
        pnlAmount != null && purchaseBasis > 0
          ? (pnlAmount / purchaseBasis) * 100
          : null,
      missingAssets: items.length - included,
    };
  });

  let currentValue = 0;
  let costBasis = 0;
  let missingPurchasePrices = 0;
  for (const item of items) {
    if (item.purchasePrice == null) missingPurchasePrices += 1;
    const current = portfolioPrice(item);
    if (current == null) continue;
    const quantity = portfolioQuantity(item);
    currentValue += current * quantity;
    costBasis += (item.purchasePrice ?? current) * quantity;
  }

  return {
    periods,
    currentPnl: currentValue - costBasis,
    currentPnlPercent:
      costBasis > 0 ? ((currentValue - costBasis) / costBasis) * 100 : null,
    missingPurchasePrices,
  };
}

export function portfolioQuantity(item: PortfolioItem) {
  return Number.isSafeInteger(item.quantity) && item.quantity > 0
    ? item.quantity
    : 1;
}

export function portfolioPrice(item: PortfolioItem) {
  return item.type === "single"
    ? (resolvePokeTraceCardPrice(item)?.price ?? null)
    : item.price;
}

export function portfolioPnl(item: PortfolioItem): PortfolioPnl {
  const quantity = portfolioQuantity(item);
  const purchasePrice =
    typeof item.purchasePrice === "number" &&
    Number.isFinite(item.purchasePrice) &&
    item.purchasePrice >= 0
      ? item.purchasePrice
      : null;
  const currentPrice = portfolioPrice(item);

  return {
    amount:
      purchasePrice == null || currentPrice == null
        ? null
        : (currentPrice - purchasePrice) * quantity,
    purchasePrice,
    quantity,
  };
}

export function portfolioComparisonPrice(
  item: PortfolioItem,
  period: PortfolioComparisonPeriod,
) {
  return item.type === "single"
    ? (portfolioComparisonSnapshot(item, period)?.marketPrice ?? null)
    : item.priceSnapshots[period];
}

export function portfolioComparisonSnapshot(
  item: PortfolioSingle,
  period: PortfolioComparisonPeriod,
): PortfolioPriceSnapshot | null {
  const snapshot =
    item.priceSnapshots?.[period] ??
    item.pokeTrace.marketComparisons?.comparisons[period];
  if (snapshot) return snapshot;
  // Newly saved search results already carry comparison prices, but no dates.
  const marketPrice = item.pokeTrace.marketPriceSnapshots?.[period];
  return typeof marketPrice === "number" &&
    Number.isFinite(marketPrice) &&
    marketPrice > 0
    ? { marketPrice, recordedAt: null, sourceUpdatedAt: null }
    : null;
}

export function portfolioPriceChange(
  item: PortfolioItem,
  period: PortfolioComparisonPeriod,
) {
  if (item.type === "single") {
    return resolveDisplayedPokeTracePriceChange(item, {
      comparisonPriceSnapshot: portfolioComparisonSnapshot(item, period),
    }).percent;
  }
  const current = item.price;
  const previous = item.priceSnapshots[period];
  if (current == null || previous == null || previous <= 0) return null;
  return ((current - previous) / previous) * 100;
}

export function portfolioItemNumber(item: PortfolioItem) {
  return item.type === "single" ? formatCardNumber(item) : undefined;
}

function compareText(left: string | undefined, right: string | undefined) {
  return (left ?? "").localeCompare(right ?? "", undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

function compareNullableNumbers(
  left: number | null,
  right: number | null,
  direction: "ascending" | "descending",
) {
  if (left == null && right == null) return 0;
  if (left == null) return 1;
  if (right == null) return -1;
  return direction === "descending" ? right - left : left - right;
}

export function getVisiblePortfolioItems(
  items: PortfolioItem[],
  filter: string,
  sort: PortfolioSort,
  period: PortfolioComparisonPeriod,
) {
  const terms = filter.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = terms.length
    ? items.filter((item) => {
        const searchable =
          item.type === "single"
            ? [
                item.name,
                item.set?.name,
                item.number,
                formatCardNumber(item),
                item.rarity,
                item.pokeTrace.variant?.replaceAll("_", " "),
                "single",
              ]
            : [
                item.name,
                item.setName,
                item.productFamily.replaceAll("_", " "),
                item.variant?.replaceAll("_", " "),
                "sealed",
              ];
        const text = searchable.filter(Boolean).join(" ").toLowerCase();
        return terms.every((term) => text.includes(term));
      })
    : items;

  if (sort === "unsorted") return filtered;

  return [...filtered].sort((left, right) => {
    let comparison: number;
    if (sort === "name-az") {
      comparison = compareText(left.name, right.name);
    } else if (sort === "price-high" || sort === "price-low") {
      comparison = compareNullableNumbers(
        portfolioPrice(left),
        portfolioPrice(right),
        sort === "price-high" ? "descending" : "ascending",
      );
    } else if (sort === "change-high" || sort === "change-low") {
      comparison = compareNullableNumbers(
        portfolioPriceChange(left, period),
        portfolioPriceChange(right, period),
        sort === "change-high" ? "descending" : "ascending",
      );
    } else {
      comparison = compareNullableNumbers(
        portfolioPnl(left).amount,
        portfolioPnl(right).amount,
        sort === "pnl-high" ? "descending" : "ascending",
      );
    }
    const leftSet = left.type === "single" ? left.set?.name : left.setName;
    const rightSet = right.type === "single" ? right.set?.name : right.setName;
    return (
      comparison ||
      compareText(left.name, right.name) ||
      compareText(leftSet, rightSet) ||
      compareText(left.id, right.id)
    );
  });
}

export function getPortfolioStats(
  items: PortfolioItem[],
  period: PortfolioComparisonPeriod,
) {
  let totalAssets = 0;
  let singleAssets = 0;
  let sealedAssets = 0;
  let totalValue = 0;
  let comparableCurrentValue = 0;
  let comparablePreviousValue = 0;
  let pricedAssets = 0;
  let bestPerformer: (PortfolioFeaturedMetric & { change: number }) | null =
    null;
  let weakestPerformer: (PortfolioFeaturedMetric & { change: number }) | null =
    null;
  let mostValuable: PortfolioFeaturedMetric | null = null;
  for (const item of items) {
    const quantity = portfolioQuantity(item);
    const currentPrice = portfolioPrice(item);
    const comparisonPrice = portfolioComparisonPrice(item, period);
    totalAssets += quantity;
    if (item.type === "single") singleAssets += quantity;
    else sealedAssets += quantity;

    if (currentPrice != null) {
      pricedAssets += quantity;
      const holdingValue = currentPrice * quantity;
      const change = portfolioPriceChange(item, period);
      const isGainerLoserEligible = currentPrice >= MINIMUM_GAINER_LOSER_PRICE;
      totalValue += holdingValue;
      if (!mostValuable || currentPrice > mostValuable.value) {
        mostValuable = { item, change, value: currentPrice };
      }
      if (
        isGainerLoserEligible &&
        change != null &&
        (!bestPerformer || change > bestPerformer.change)
      ) {
        bestPerformer = { item, change, value: currentPrice };
      }
      if (
        isGainerLoserEligible &&
        change != null &&
        (!weakestPerformer || change < weakestPerformer.change)
      ) {
        weakestPerformer = { item, change, value: currentPrice };
      }
      if (comparisonPrice != null && comparisonPrice > 0) {
        comparableCurrentValue += holdingValue;
        comparablePreviousValue += comparisonPrice * quantity;
      }
    }
  }

  const changeAmount = comparableCurrentValue - comparablePreviousValue;
  const changePercent =
    comparablePreviousValue > 0
      ? (changeAmount / comparablePreviousValue) * 100
      : null;

  return {
    bestPerformer,
    weakestPerformer,
    changePercent,
    pricedAssets,
    sealedAssets,
    singleAssets,
    mostValuable,
    totalAssets,
    totalValue,
    uniqueAssets: items.length,
  };
}
