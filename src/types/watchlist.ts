import type {
  PortfolioReference,
  PortfolioSingle,
  PortfolioSealedProduct,
} from "./portfolio";

export type WatchlistReference = Omit<
  PortfolioReference,
  "quantity" | "purchasePrice"
>;
export type WatchlistItem =
  | Omit<PortfolioSingle, "quantity" | "purchasePrice">
  | Omit<PortfolioSealedProduct, "quantity" | "purchasePrice">;
export type HydratedWatchlistResponse = {
  entries: WatchlistReference[];
  items: WatchlistItem[];
  missingItems: WatchlistReference[];
};
