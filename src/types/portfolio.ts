import type { PokemonCard } from "./pokemon";
import type { PriceChangePeriod } from "../../shared/priceChangePeriod";
import type { PokeTraceSealedCatalogProduct } from "../../shared/pokeTraceSealed";

export type PortfolioItemType = "single" | "sealed";

export type PortfolioReference = {
  id: string;
  type: PortfolioItemType;
  quantity: number;
  purchasePrice?: number | null;
  setName?: string;
};

export type PortfolioSingle = PokemonCard & {
  quantity: number;
  purchasePrice?: number | null;
  priceSnapshots?: Partial<
    Record<PortfolioComparisonPeriod, PortfolioPriceSnapshot>
  >;
  type: "single";
};

export type PortfolioSealedProduct = PokeTraceSealedCatalogProduct & {
  quantity: number;
  purchasePrice?: number | null;
  type: "sealed";
};

export type PortfolioItem = PortfolioSingle | PortfolioSealedProduct;

export type PortfolioPnl = {
  amount: number | null;
  purchasePrice: number | null;
  quantity: number;
};

export type PortfolioComparisonPeriod = PriceChangePeriod;

export type PortfolioPriceSnapshot = {
  recordedAt: string | null;
  marketPrice: number;
  sourceUpdatedAt: string | null;
};

export type PortfolioReferencesResponse = {
  entries: PortfolioReference[];
};

export type HydratedPortfolioResponse = PortfolioReferencesResponse & {
  items: PortfolioItem[];
  missingItems: PortfolioReference[];
};

export type AddPortfolioItemResponse = {
  created: boolean;
  entry: PortfolioReference;
};
