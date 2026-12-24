export type CollectorPickSource = {
  title: string;
  url: string;
};

export type CollectorPickRisk = {
  risk_score: number;
  risk_summary: string | string[];
};

export type CollectorPick = {
  card_in_database: {
    card_id: string;
    card_image_url: string;
  };
  pokemon_name: string;
  set_name: string;
  card_number: string;
  rarity?: string;
  variant?: string;
  opportunity_title: string;
  opportunity_score: number;
  opportunity_badge?: string;
  market_value: number;
  target_buy_range: {
    range_low: number;
    range_high: number;
    explanation: string;
  };
  synopsis: string;
  opportunity_score_explanation: string[];
  risk?: CollectorPickRisk;
  sources: CollectorPickSource[];
};

export type CollectorPicksPayload = {
  generatedAt: string;
  vintage: CollectorPick[];
  modern: CollectorPick[];
  skipped: number;
};

export type CollectorPicksResponse = Omit<CollectorPicksPayload, "generatedAt">;
