import { DatabaseSearch } from "../../components/databaseSearch/DatabaseSearch";
import { useCallback, useState } from "react";
import { GradingOpportunitiesGrid } from "../../components/gradingOpportunitiesGrid/GradingOpportunitiesGrid";
import { MarketMoversGrid } from "../../components/marketMoversGrid/MarketMoversGrid";
import { MostSoldGrid } from "../../components/mostSoldGrid/MostSoldGrid";
import { PriceGapGrid } from "../../components/priceGapGrid/PriceGapGrid";
import { SealedMostSoldGrid } from "../../components/sealedMostSoldGrid/SealedMostSoldGrid";
import {
  tcgNearMintMovers,
  mostSoldEbayCards,
  sealedTcgMovers,
} from "../../services/marketCategoriesApi";
import {
  ProductTypeSwitch,
  type ProductType,
} from "../../components/productTypeSwitch/ProductTypeSwitch";
import "./Search.scss";

export default function Search({
  initialProductType = "singles",
  showSearchSection = true,
}: {
  initialProductType?: ProductType;
  showSearchSection?: boolean;
}) {
  const [productType, setProductType] =
    useState<ProductType>(initialProductType);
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
  const loadSealedLosers = useCallback(
    (period: "1d" | "7d" | "30d", signal?: AbortSignal) =>
      sealedTcgMovers("losers", period, signal),
    [],
  );
  const loadSealedGainers = useCallback(
    (period: "1d" | "7d" | "30d", signal?: AbortSignal) =>
      sealedTcgMovers("gainers", period, signal),
    [],
  );
  return (
    <div className="search-page">
      {showSearchSection ? (
        <DatabaseSearch
          initialProductType={initialProductType}
          onProductTypeChange={setProductType}
        />
      ) : (
        <header className="search-page__explore-header">
          <h1>Explore Pokémon cards</h1>
          <ProductTypeSwitch
            onChange={setProductType}
            size="smedium"
            value={productType}
            variant="pill"
          />
        </header>
      )}
      {productType === "singles" ? (
        <>
          <GradingOpportunitiesGrid minimized title="Grading opportunities" />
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
          <PriceGapGrid minimized title="Price gaps - TCG and Cardmarket" />
        </>
      ) : (
        <>
          <SealedMostSoldGrid />
          <SealedMostSoldGrid
            categoryId="sealed-most-sold-ebay"
            title="Ebay high volume this week"
          />
          <MarketMoversGrid
            minimized
            productType="sealed"
            changeLabel="Change in the sealed TCGPlayer price"
            loadMoversByPeriod={loadSealedLosers}
            showMarketLabel={false}
            subtitle=""
            title="TCG Losers"
          />
          <MarketMoversGrid
            minimized
            productType="sealed"
            changeLabel="Change in the sealed TCGPlayer price"
            loadMoversByPeriod={loadSealedGainers}
            showMarketLabel={false}
            subtitle=""
            title="TCG Gainers"
          />
        </>
      )}
    </div>
  );
}
