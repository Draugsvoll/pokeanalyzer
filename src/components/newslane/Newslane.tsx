import { Component, useEffect, useState, type ReactNode } from "react";
import { isAbortError } from "../../hooks/useAbortableRequest";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  cacheNewsFeeds,
  fetchNewsFeeds,
  readCachedNewsFeeds,
} from "../../services/newsApi";
import {
  cacheMarketSummary,
  fetchMarketSummary,
  readCachedMarketSummary,
} from "../../services/marketSummaryApi";
import {
  cacheRecentAuctions,
  fetchRecentAuctions,
  readCachedRecentAuctions,
} from "../../services/recentAuctionsApi";
import type { MarketSummaryPayload, NewsFeedsResponse } from "../../types/news";
import { logClientError } from "../../utils/logClientError";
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

export function NewsLane() {
  const marketSummaryRevealRef = useScrollReveal<HTMLElement>();
  const recentAuctionsRevealRef = useScrollReveal<HTMLElement>();
  const [cachedNews] = useState(() => readCachedNewsFeeds());
  const [newsFeeds, setNewsFeeds] = useState<NewsFeedsResponse | null>(() => {
    return cachedNews?.feeds ?? null;
  });
  const [cachedSummary] = useState(() => readCachedMarketSummary());
  const [marketSummary, setMarketSummary] =
    useState<MarketSummaryPayload | null>(
      () => cachedSummary?.marketSummary ?? null,
    );
  const [cachedRecentAuctions] = useState(() => readCachedRecentAuctions());
  const [recentAuctions, setRecentAuctions] = useState(
    () => cachedRecentAuctions?.recentAuctions ?? null,
  );
  const [recentAuctionsView, setRecentAuctionsView] =
    useState<RecentAuctionsView>("singles");
  const [recentAuctionsSort, setRecentAuctionsSort] =
    useState<RecentAuctionsSortOrder>("price-desc");
  useEffect(() => {
    const controller = new AbortController();

    if (cachedNews?.isFresh) {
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
  }, [cachedNews]);

  useEffect(() => {
    const controller = new AbortController();

    if (cachedSummary?.isFresh) {
      return () => controller.abort();
    }

    async function refreshMarketSummary() {
      let lastError: unknown;

      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const summary = await fetchMarketSummary(controller.signal);
          if (controller.signal.aborted) return;

          if (summary) {
            cacheMarketSummary(summary);
            setMarketSummary(summary);
            return;
          }

          lastError = new Error(
            "Market summary response did not contain a summary",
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
  }, [cachedSummary]);

  useEffect(() => {
    const controller = new AbortController();

    if (cachedRecentAuctions?.isFresh) {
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
  }, [cachedRecentAuctions]);

  if (!newsFeeds?.generalNews && !marketSummary && !recentAuctions) return null;

  const summaryPublishedAt = marketSummary
    ? formatPublishedAt(marketSummary.generatedAt)
    : "";
  const recentAuctionsPublishedAt = recentAuctions
    ? formatPublishedAt(recentAuctions.generatedAt)
    : "";

  return (
    <div className="news-lane" aria-label="News">
      {newsFeeds?.generalNews && (
        <section
          aria-label="Weekly News"
          className="news-lane__section ui-render-fade"
        >
          <header className="news-lane__header">
            <h3 className="news-lane__title">Weekly News</h3>
          </header>

          <div className="news-lane__panel">
            <GeneralNews payload={newsFeeds.generalNews} />
          </div>
        </section>
      )}

      {marketSummary && (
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

      {recentAuctions && (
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
