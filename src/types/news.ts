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
};

export type MarketSummaryResponse = {
  marketSummary: MarketSummaryPayload | null;
};

export type RecentAuctionMetadata = {
  saleDate: string | null;
  bidCount: number | null;
  marketplace: string | null;
  saleType: string | null;
  country: string | null;
  currency?: string | null;
};

export type RecentAuction = {
  name: string;
  id: string;
  setName: string;
  variant: string;
  title: string;
  summary: string;
  condition: string;
  url: string;
  price: number | null;
  metadata: RecentAuctionMetadata;
  imageUrl: string | null;
  cardNumber?: string;
  rarity?: string;
  productType?: string;
  productFamily?: string;
};

export type RecentAuctionFormatGroup = {
  modern: RecentAuction[];
  vintage: RecentAuction[];
};

export type RecentAuctionMarketGroup = {
  ungraded: RecentAuctionFormatGroup;
  graded: RecentAuctionFormatGroup;
  sealed: RecentAuctionFormatGroup;
};

export type RecentAuctionsPayload = {
  generatedAt: string;
  "high-end": RecentAuctionMarketGroup;
  regular: RecentAuctionMarketGroup;
};

export type RecentAuctionsResponse = {
  recentAuctions: RecentAuctionsPayload | null;
};
