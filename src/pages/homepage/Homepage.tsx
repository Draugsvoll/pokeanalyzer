import { NewsLane } from "../../components/newslane/Newslane";
import { CollectorPicks } from "../market/CollectorPicks";
import { useCallback, useState } from "react";
import { MarketMoversGrid } from "../../components/marketMoversGrid/MarketMoversGrid";
import { HomeFeatureRow } from "../../components/homeFeatureRow/HomeFeatureRow";
import {
  WelcomeDemoLink,
  WelcomeView,
} from "../../components/welcomeView/WelcomeView";
import { useAuth } from "../../context/authContextValue";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  sealedTcgMovers,
  tcgNearMintMovers,
} from "../../services/marketCategoriesApi";
import "./Homepage.scss";
import type { ProductType } from "../../components/productTypeSwitch/ProductTypeSwitch";

export default function Homepage() {
  const [productType, setProductType] = useState<ProductType>("singles");
  const { user, loading: authLoading } = useAuth();
  const featuresRevealRef = useScrollReveal<HTMLDivElement>();
  const loadGainers = useCallback(
    (period: "1d" | "7d" | "30d", signal?: AbortSignal) =>
      tcgNearMintMovers(
        "gainers",
        Number.parseInt(period, 10) as 1 | 7 | 30,
        signal,
      ),
    [],
  );
  const loadSealedGainers = useCallback(
    (period: "1d" | "7d" | "30d", signal?: AbortSignal) =>
      sealedTcgMovers("gainers", period, signal),
    [],
  );

  return (
    <div className="page-container homepage">
      <WelcomeView onProductTypeChange={setProductType} />
      {!authLoading && !user && (
        <div
          className="homepage__features ui-scroll-reveal"
          ref={featuresRevealRef}
        >
          <div className="homepage__features-action">
            <WelcomeDemoLink />
          </div>
          <HomeFeatureRow />
        </div>
      )}
      {productType === "singles" ? (
        <MarketMoversGrid
          key="singles"
          waitForImages
          minimized
          changeLabel="Change in the TCGPlayer Near Mint price"
          loadMoversByPeriod={loadGainers}
          showMarketLabel={false}
          subtitle=""
          title="TCG Gainers"
        />
      ) : (
        <MarketMoversGrid
          key="sealed"
          minimized
          productType="sealed"
          changeLabel="Change in the sealed TCGPlayer price"
          loadMoversByPeriod={loadSealedGainers}
          showMarketLabel={false}
          subtitle=""
          title="TCG Gainers"
        />
      )}
      <NewsLane sections="auctions" />
      <CollectorPicks />
    </div>
  );
}
