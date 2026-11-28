import type { GradingOpportunitiesOptions } from "../services/gradingOpportunities.js";
import { GRADING_OPPORTUNITY_QUALIFICATIONS } from "./gradingOpportunities.js";
import type {
  MostSoldOptions,
  PriceMoversOptions,
} from "../services/marketCategoryQueries.js";
import { PRICE_GAP_QUALIFICATIONS } from "./priceGaps.js";
import type { PriceGapOptions } from "../services/priceGaps.js";

type PriceMoversCategoryDefinition = {
  id: string;
  parameters: Partial<PriceMoversOptions>;
  query: "priceMovers";
  title: string;
};

type MostSoldCategoryDefinition = {
  id: string;
  parameters: Partial<MostSoldOptions>;
  query: "mostSold";
  title: string;
};

type PriceGapsCategoryDefinition = {
  id: string;
  parameters: Partial<PriceGapOptions>;
  query: "priceGaps";
  title: string;
};

type GradingOpportunitiesCategoryDefinition = {
  id: string;
  parameters: Partial<GradingOpportunitiesOptions>;
  query: "gradingOpportunities";
  title: string;
};

export type MarketCategoryDefinition =
  | GradingOpportunitiesCategoryDefinition
  | MostSoldCategoryDefinition
  | PriceGapsCategoryDefinition
  | PriceMoversCategoryDefinition;

const priceMoverCategory = (
  direction: "gainers" | "losers",
  periodDays: 1 | 7 | 30,
  timeframe = false,
): PriceMoversCategoryDefinition => ({
  id: timeframe
    ? `timeframe-${periodDays}d-tcg-near-mint-${direction}`
    : `daily-tcg-near-mint-${direction}`,
  parameters: {
    condition: "NEAR_MINT",
    direction,
    limit: 12,
    minimumChange: 0,
    minimumChangePercent: 0,
    minimumPrice: 20,
    minimumSales: 175,
    minimumSalesIncrease: periodDays === 7 ? 4 : periodDays === 30 ? 6 : 2,
    periodDays,
    ...(periodDays === 1 && { useCachedOneDayComparison: true }),
    sortBy: "percentage",
    source: "tcgplayer",
  },
  query: "priceMovers",
  title: timeframe
    ? `${periodDays}-day TCGPlayer Near Mint ${direction}`
    : `Daily TCGPlayer Near Mint ${direction}`,
});

const OTHER_MARKET_CATEGORIES = [
  {
    id: "most-sold",
    parameters: {
      condition: "ALL",
      limit: 12,
      minimumPrice: 20,
      minimumNewSales: 1,
      requireThreeSnapshotIncrease: true,
      source: "tcgplayer",
    },
    query: "mostSold",
    title: "TCG high volume this week",
  },
  {
    id: "most-sold-ebay",
    parameters: {
      condition: "NEAR_MINT",
      limit: 12,
      minimumPrice: 20,
      minimumNewSales: 1,
      minimumSaleCount: 150,
      requireThreeSnapshotIncrease: true,
      source: "ebay",
    },
    query: "mostSold",
    title: "Ebay high volume this week",
  },
  {
    id: "tcg-cardmarket-price-gaps",
    parameters: {
      ...PRICE_GAP_QUALIFICATIONS,
      limit: 12,
    },
    query: "priceGaps",
    title: "Price gap - TCG and Cardmarket",
  },
  {
    id: "grading-opportunities",
    parameters: {
      ...GRADING_OPPORTUNITY_QUALIFICATIONS,
      limit: 12,
    },
    query: "gradingOpportunities",
    title: "Grading opportunities",
  },
] satisfies MarketCategoryDefinition[];

export const MARKET_CATEGORY_DEFINITIONS = [
  priceMoverCategory("gainers", 1),
  priceMoverCategory("losers", 1),
  ...OTHER_MARKET_CATEGORIES,
] satisfies MarketCategoryDefinition[];

export const TIMEFRAME_MARKET_CATEGORY_DEFINITIONS = (
  [1, 7, 30] as const
).flatMap((period) => [
  priceMoverCategory("gainers", period, true),
  priceMoverCategory("losers", period, true),
]) satisfies MarketCategoryDefinition[];

export const ACTIVE_MARKET_CATEGORY_DEFINITIONS = [
  ...OTHER_MARKET_CATEGORIES,
  ...TIMEFRAME_MARKET_CATEGORY_DEFINITIONS,
] satisfies MarketCategoryDefinition[];
