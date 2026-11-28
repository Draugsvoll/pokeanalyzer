import { NewsLane } from "../../components/newslane/Newslane";
import { useCallback } from "react";
import { MarketMoversGrid } from "../../components/marketMoversGrid/MarketMoversGrid";
import { HomeFeatureRow } from "../../components/homeFeatureRow/HomeFeatureRow";
import {
  WelcomeDemoLink,
  WelcomeView,
} from "../../components/welcomeView/WelcomeView";
import { useAuth } from "../../context/authContextValue";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { tcgNearMintMovers } from "../../services/marketCategoriesApi";
import "./Homepage.scss";

export default function Homepage() {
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

  return (
    <div className="page-container homepage">
      <WelcomeView />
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
      <MarketMoversGrid
        waitForImages
        minimized
        changeLabel="Change in the TCGPlayer Near Mint price"
        loadMoversByPeriod={loadGainers}
        showMarketLabel={false}
        subtitle=""
        title="TCG Gainers"
      />
      <NewsLane />
    </div>
  );
}
