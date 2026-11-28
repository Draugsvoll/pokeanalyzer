import { DatabaseSearch } from "../../components/databaseSearch/DatabaseSearch";
import { useCallback } from "react";
import { GradingOpportunitiesGrid } from "../../components/gradingOpportunitiesGrid/GradingOpportunitiesGrid";
import { MarketMoversGrid } from "../../components/marketMoversGrid/MarketMoversGrid";
import { MostSoldGrid } from "../../components/mostSoldGrid/MostSoldGrid";
import { PriceGapGrid } from "../../components/priceGapGrid/PriceGapGrid";
import {
  tcgNearMintMovers,
  mostSoldEbayCards,
} from "../../services/marketCategoriesApi";
import type { ProductType } from "../../components/productTypeSwitch/ProductTypeSwitch";
import "./Search.scss";

export default function Search({
  initialProductType = "singles",
}: {
  initialProductType?: ProductType;
}) {
  const loadLosers = useCallback(
    (period: "1d" | "7d" | "30d", signal?: AbortSignal) =>
      tcgNearMintMovers(
        "losers",
        Number.parseInt(period, 10) as 1 | 7 | 30,
        signal,
      ),
    [],
  );
  const loadGainers = useCallback(
    (period: "1d" | "7d" | "30d", signal?: AbortSignal) =>
      tcgNearMintMovers(
        "gainers",
        Number.parseInt(period, 10) as 1 | 7 | 30,
        signal,
      ),
    [],
  );
  return (
    <div className="search-page">
      <DatabaseSearch initialProductType={initialProductType} />
      <GradingOpportunitiesGrid minimized title="Grading opportunities" />
      <PriceGapGrid minimized title="Price gap - TCG and Cardmarket" />
      <MostSoldGrid minimized title="TCG high volume this week" />
      <MostSoldGrid
        minimized
        loadCards={mostSoldEbayCards}
        title="Ebay high volume this week"
      />
      <MarketMoversGrid
        minimized
        changeLabel="Change in the TCGPlayer Near Mint price"
        loadMoversByPeriod={loadLosers}
        showMarketLabel={false}
        subtitle=""
        title="TCG Losers"
      />
      <MarketMoversGrid
        minimized
        changeLabel="Change in the TCGPlayer Near Mint price"
        loadMoversByPeriod={loadGainers}
        showMarketLabel={false}
        subtitle=""
        title="TCG Gainers"
      />
    </div>
  );
}
