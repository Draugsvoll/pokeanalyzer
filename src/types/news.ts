export type GeneralNewsPayload = {
  date: string;
  items: Array<{
    headline: string;
    label: string;
    summary: string;
    action: string[];
    url: string;
  }>;
};

export const MARKET_SEGMENT_KEYS = [
  "vintage",
  "modern",
  "graded",
  "sealed",
] as const;

export type MarketSegmentKey = (typeof MARKET_SEGMENT_KEYS)[number];

export type MarketSummaryPayload = {
  generatedAt: string;
  marketScore: number | null;
  marketScoreExplanation: string[];
  marketTone: {
    label: string;
    headline: string;
  } | null;
  keyThemesAndChanges: Array<{
    title: string;
    label: string;
    theme: string;
  }>;
  marketDrivers: Array<{
    title: string;
    description: string;
  }>;
  segmentSummary: Array<{
    key: MarketSegmentKey;
    title: string;
    trend: string;
    description: string;
  }>;
  collectorOutlook: {
    label: string;
    outlook: string | string[];
  } | null;
  whatToWatch: Array<{
    title: string;
    description: string;
  }>;
};

export type NewsFeedsResponse = {
  generalNews: GeneralNewsPayload | null;
  updatedAt?: string | null;
};

export type MarketSummaryResponse = {
  marketSummary: MarketSummaryPayload | null;
};

export type RecentAuctionSaleType = "auction" | "fixed_price";

export type RecentAuctionProductType = "single" | "sealed";

export type RecentAuctionProductSubtype =
  | "Booster Box"
  | "Booster Case"
  | "Booster Pack"
  | "Elite Trainer Box"
  | "Collection Box"
  | "Theme Deck"
  | "Blister Pack"
  | "Tin"
  | "other";

export type RecentAuctionProductEra = "vintage" | "modern";

export type RecentAuction = {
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
  product_subtype: RecentAuctionProductSubtype | null;
  product_era: RecentAuctionProductEra;
  set_name: string;
  card_number?: string | null;
};

export type RecentAuctionsPayload = {
  generatedAt: string;
  sales: RecentAuction[];
};

export type RecentAuctionsResponse = {
  recentAuctions: RecentAuctionsPayload | null;
};
