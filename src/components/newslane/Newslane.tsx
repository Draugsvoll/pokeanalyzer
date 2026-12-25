import { Component, useEffect, useState, type ReactNode } from "react";
import { isAbortError } from "../../hooks/useAbortableRequest";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  cacheNewsFeeds,
  fetchNewsFeeds,
  readCachedNewsFeeds,
} from "../../services/newsApi";
import {
  cacheMarketSummaries,
  fetchMarketSummaries,
  readCachedMarketSummaries,
} from "../../services/marketSummaryApi";
import {
  cacheRecentAuctions,
  fetchRecentAuctions,
  readCachedRecentAuctions,
} from "../../services/recentAuctionsApi";
import type { NewsFeedsResponse } from "../../types/news";
import { logClientError } from "../../utils/logClientError";
import { parseMarketSummaryPayload } from "../../utils/marketSummaryPayload";
import { ProductTypeSwitch } from "../productTypeSwitch/ProductTypeSwitch";
import { SelectDropdown } from "../selectDropdown/SelectDropdown";
import { GeneralNews } from "./news/general/GeneralNews";
import { MarketSummary } from "./news/summary/MarketSummary";
import {
  RECENT_AUCTIONS_SORT_OPTIONS,
  type RecentAuctionsSortOrder,
} from "./news/auctions/recentAuctionsSortOptions";
import {
  RecentAuctions,
  type RecentAuctionsView,
} from "./news/auctions/RecentAuctions";
import "./Newslane.scss";

type RecentAuctionsErrorBoundaryProps = {
  children: ReactNode;
};

type RecentAuctionsErrorBoundaryState = {
  hasError: boolean;
};

class RecentAuctionsErrorBoundary extends Component<
  RecentAuctionsErrorBoundaryProps,
  RecentAuctionsErrorBoundaryState
> {
  override state: RecentAuctionsErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RecentAuctionsErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error) {
    logClientError("Failed to render recent auctions", error);
  }

  override render() {
    return this.state.hasError ? null : this.props.children;
  }
}

function formatPublishedAt(value: string): string {
  const timestamp = new Date(value);
  if (Number.isNaN(timestamp.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(timestamp);
}

export function NewsLane({
  sections = "all",
}: {
  sections?: "all" | "market" | "auctions";
}) {
  const showMarketSections = sections !== "auctions";
  const showAuctionSection = sections !== "market";
  const generalNewsRevealRef = useScrollReveal<HTMLElement>();
  const marketSummaryRevealRef = useScrollReveal<HTMLElement>();
  const recentAuctionsRevealRef = useScrollReveal<HTMLElement>();
  const [cachedNews] = useState(() =>
    showMarketSections ? readCachedNewsFeeds() : null,
  );
  const [newsFeeds, setNewsFeeds] = useState<NewsFeedsResponse | null>(() => {
    return cachedNews?.feeds ?? null;
  });
  const [cachedSummaries] = useState(() =>
    showMarketSections ? readCachedMarketSummaries() : null,
  );
  const [marketSummaries, setMarketSummaries] = useState<unknown[]>(
    () => cachedSummaries?.marketSummaries ?? [],
  );
  const marketSummary = parseMarketSummaryPayload(marketSummaries.at(-1));
  const [cachedRecentAuctions] = useState(() =>
    showAuctionSection ? readCachedRecentAuctions() : null,
  );
  const [recentAuctions, setRecentAuctions] = useState(
    () => cachedRecentAuctions?.recentAuctions ?? null,
  );
  const [recentAuctionsView, setRecentAuctionsView] =
    useState<RecentAuctionsView>("singles");
  const [recentAuctionsSort, setRecentAuctionsSort] =
    useState<RecentAuctionsSortOrder>("price-desc");
  useEffect(() => {
    const controller = new AbortController();

    if (!showMarketSections || cachedNews?.isFresh) {
      return () => controller.abort();
    }

    async function refreshNews() {
      let lastError: unknown;

      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const feeds = await fetchNewsFeeds(controller.signal);
          if (controller.signal.aborted) return;

          if (feeds.generalNews) {
            cacheNewsFeeds(feeds);
            setNewsFeeds(feeds);
            return;
          }

          lastError = new Error("News response did not contain any feeds");
        } catch (error: unknown) {
          if (isAbortError(error)) return;
          lastError = error;
        }
      }

      logClientError("Failed to refresh SQL news feeds", lastError);
    }

    void refreshNews();

    return () => controller.abort();
  }, [cachedNews, showMarketSections]);

  useEffect(() => {
    const controller = new AbortController();

    if (!showMarketSections || cachedSummaries?.isFresh) {
      return () => controller.abort();
    }

    async function refreshMarketSummary() {
      let lastError: unknown;

      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const summaries = await fetchMarketSummaries(controller.signal);
          if (controller.signal.aborted) return;

          if (summaries?.length) {
            cacheMarketSummaries(summaries);
            setMarketSummaries(summaries);
            if (parseMarketSummaryPayload(summaries.at(-1))) return;
          }

          lastError = new Error(
            "Market summary response did not contain a valid latest summary",
          );
        } catch (error: unknown) {
          if (isAbortError(error)) return;
          lastError = error;
        }
      }

      logClientError("Failed to refresh market summary", lastError);
    }

    void refreshMarketSummary();

    return () => controller.abort();
  }, [cachedSummaries, showMarketSections]);

  useEffect(() => {
    const controller = new AbortController();

    if (!showAuctionSection || cachedRecentAuctions?.isFresh) {
      return () => controller.abort();
    }

    async function refreshRecentAuctions() {
      let lastError: unknown;

      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const report = await fetchRecentAuctions(controller.signal);
          if (controller.signal.aborted) return;

          if (report) {
            cacheRecentAuctions(report);
            setRecentAuctions(report);
            return;
          }

          lastError = new Error(
            "Recent auctions response did not contain a report",
          );
        } catch (error: unknown) {
          if (isAbortError(error)) return;
          lastError = error;
        }
      }

      logClientError("Failed to refresh SQL recent auctions", lastError);
    }

    void refreshRecentAuctions();

    return () => controller.abort();
  }, [cachedRecentAuctions, showAuctionSection]);

  if (
    (!showMarketSections || !newsFeeds?.generalNews) &&
    (!showMarketSections || !marketSummary) &&
    (!showAuctionSection || !recentAuctions)
  ) {
    return null;
  }

  const summaryPublishedAt = marketSummary
    ? formatPublishedAt(marketSummary.generatedAt)
    : "";
  const newsUpdatedAt = newsFeeds?.updatedAt
    ? formatPublishedAt(newsFeeds.updatedAt)
    : "";
  const recentAuctionsPublishedAt = recentAuctions
    ? formatPublishedAt(recentAuctions.generatedAt)
    : "";

  return (
    <div className="news-lane" aria-label="News">
      {showMarketSections && newsFeeds?.generalNews && (
        <section
          aria-label="Weekly Market Brief"
          className="news-lane__section ui-scroll-reveal ui-render-fade"
          ref={generalNewsRevealRef}
        >
          <header className="news-lane__header">
            <h3 className="news-lane__title">Weekly Market Brief</h3>
            {newsUpdatedAt && (
              <span className="news-lane__updated">
                Updated {newsUpdatedAt}
              </span>
            )}
          </header>

          <div className="news-lane__panel">
            <GeneralNews payload={newsFeeds.generalNews} />
          </div>
        </section>
      )}

      {showMarketSections && marketSummary && (
        <section
          aria-label="Weekly Market Report"
          className="news-lane__section ui-scroll-reveal ui-render-fade"
          ref={marketSummaryRevealRef}
        >
          <header className="news-lane__header">
            <h3 className="news-lane__title">Weekly Market Report</h3>
            {summaryPublishedAt && (
              <span className="news-lane__updated">
                Published {summaryPublishedAt}
              </span>
            )}
          </header>

          <div className="news-lane__panel">
            <MarketSummary payload={marketSummary} />
          </div>
        </section>
      )}

      {showAuctionSection && recentAuctions && (
        <RecentAuctionsErrorBoundary>
          <section
            aria-label="Notable Sales"
            className="news-lane__section ui-scroll-reveal ui-render-fade"
            ref={recentAuctionsRevealRef}
          >
            <header className="news-lane__header news-lane__header--auctions">
              <div className="news-lane__header-main">
                <h3 className="news-lane__title">Notable Sales</h3>
                <ProductTypeSwitch
                  onChange={setRecentAuctionsView}
                  value={recentAuctionsView}
                  variant="pill"
                />
              </div>
              <div className="news-lane__header-aside">
                <SelectDropdown
                  ariaLabel="Sort auction results"
                  className="recent-auctions__sort"
                  onChange={setRecentAuctionsSort}
                  options={RECENT_AUCTIONS_SORT_OPTIONS}
                  value={recentAuctionsSort}
                />
                {recentAuctionsPublishedAt && (
                  <span className="news-lane__updated">
                    Updated {recentAuctionsPublishedAt}
                  </span>
                )}
              </div>
            </header>

            <div className="news-lane__panel">
              <RecentAuctions
                payload={recentAuctions}
                sort={recentAuctionsSort}
                view={recentAuctionsView}
              />
            </div>
          </section>
        </RecentAuctionsErrorBoundary>
      )}
    </div>
  );
}
