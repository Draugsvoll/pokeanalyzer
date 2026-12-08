import { OverviewScopeControl } from "../../components/overviewPanel/OverviewScopeControl";
import { OverviewWarningMessage } from "../../components/overviewPanel/OverviewWarningMessage";
import { useWatchlistCache } from "../../context/watchlistCacheContextValue";
import { getHydratedWatchlist } from "../../services/watchlistApi";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ChevronDown,
  LogIn,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatPokeTraceMoney } from "../../../shared/pokeTraceCurrency";
import { formatPriceChangePeriodLong } from "../../../shared/priceChangePeriod";
import Button from "../../components/button/Button";
import { CardIdentity } from "../../components/cardIdentity/CardIdentity";
import { EmbeddedCardSearchDialog } from "../../components/embeddedCardSearchDialog/EmbeddedCardSearchDialog";
import { FilterInput } from "../../components/filterInput/FilterInput";
import { RarityFilter } from "../../components/rarityFilter/RarityFilter";
import { SetNameFilter } from "../../components/setNameFilter/SetNameFilter";
import { useGradingOpportunityFilter } from "../../hooks/useGradingOpportunityFilter";
import { GradingOpportunityFilter } from "../../components/gradingOpportunitiesGrid/GradingOpportunityFilter";
import { GradingOpportunityBadge } from "../../components/gradingOpportunitiesGrid/GradingOpportunityBadge";
import { GridView } from "../../components/gridView/GridView";
import LoginModal from "../../components/loginmodal/Loginmodal";
import {
  OverviewMetric,
  OverviewPanel,
} from "../../components/overviewPanel/OverviewPanel";
import {
  PokemonCardView,
  PokemonCardPortfolioView,
} from "../../components/pokemonCardView/PokemonCardView";
import { PriceChange } from "../../components/priceChange/PriceChange";
import { PriceChangePeriodSelector } from "../../components/priceChangePeriodSelector/PriceChangePeriodSelector";
import type { ProductType } from "../../components/productTypeSwitch/ProductTypeSwitch";
import {
  SealedProductView,
  SealedProductPortfolioView,
} from "../../components/sealedProductView/SealedProductView";
import { SelectDropdown } from "../../components/selectDropdown/SelectDropdown";
import { useAuth } from "../../context/authContextValue";
import { usePortfolioCache } from "../../context/portfolioCacheContextValue";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  getDemoPortfolio,
  getHydratedPortfolio,
} from "../../services/portfolioApi";
import type {
  PortfolioComparisonPeriod,
  HydratedPortfolioResponse,
  PortfolioItem,
} from "../../types/portfolio";
import { logClientError } from "../../utils/logClientError";
import {
  getPortfolioStats,
  getPortfolioPerformance,
  getVisiblePortfolioItems,
  portfolioItemNumber,
  portfolioQuantity,
  portfolioPrice,
  portfolioPnl,
  portfolioComparisonSnapshot,
  type PortfolioFeaturedMetric,
  type PortfolioSort,
} from "./portfolioUtils";
import "./Portfolio.scss";

const integer = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

function portfolioItemSetName(item: PortfolioItem) {
  return item.type === "single" ? item.set?.name : item.setName;
}

const SORT_OPTIONS: { value: PortfolioSort; label: string }[] = [
  { value: "name-az", label: "Name: A–Z" },
  { value: "price-high", label: "Price: high–low" },
  { value: "price-low", label: "Price: low–high" },
  { value: "change-high", label: "% Change: high–low" },
  { value: "change-low", label: "% Change: low–high" },
];

function formatSignedPercent(value: number) {
  if (value === 0) return "0.0%";
  return `${value > 0 ? "+" : "−"}${Math.abs(value).toFixed(1)}%`;
}

type FeaturedAssetMetricProps = {
  breakBefore?: boolean;
  item: PortfolioFeaturedMetric | null;
  label: string;
  onFilter: (value: string) => void;
  period: PortfolioComparisonPeriod;
  unavailableLabel: string;
};

function FeaturedAssetMetric({
  breakBefore = false,
  item,
  label,
  onFilter,
  period,
  unavailableLabel,
}: FeaturedAssetMetricProps) {
  const itemNumber = item ? portfolioItemNumber(item.item) : undefined;
  const filterValue = [item?.item.name, itemNumber].filter(Boolean).join(" ");
  const periodLong = formatPriceChangePeriodLong(period);

  return (
    <OverviewMetric
      action={
        item
          ? {
              label: `${label}: filter by ${filterValue}`,
              onClick: () => onFilter(filterValue),
            }
          : undefined
      }
      breakBefore={breakBefore}
      className="portfolio__metric"
      detail={
        item ? (
          <CardIdentity name={item.item.name} number={itemNumber} />
        ) : (
          unavailableLabel
        )
      }
      imageSrc={item?.item.image}
      label={label}
      value={
        <>
          {item ? formatPokeTraceMoney(item.value) : "—"}
          {item?.change != null && (
            <PriceChange
              ariaLabel={`${periodLong} price change ${formatSignedPercent(item.change)}`}
              percent={item.change}
              period={period}
              title={`${periodLong} price change`}
            />
          )}
        </>
      }
      valueClassName="portfolio__holding-value"
    />
  );
}

function PortfolioPageHeader({
  demo = false,
  actions,
  mode = "collection",
}: {
  demo?: boolean;
  actions?: ReactNode;
  mode?: ListMode;
}) {
  return (
    <header className="portfolio__page-header">
      <div>
        <span className="portfolio__eyebrow">Portfolio</span>
        <h1>{demo ? `Demo ${mode}` : `My ${mode}`}</h1>
      </div>
      {actions && <div className="portfolio__page-actions">{actions}</div>}
    </header>
  );
}

function PortfolioLoading({
  showHeader = true,
  mode = "collection",
}: {
  showHeader?: boolean;
  mode?: ListMode;
}) {
  return (
    <div className="portfolio portfolio--loading" aria-busy="true">
      {showHeader && <PortfolioPageHeader mode={mode} />}
      <div className="portfolio__loading-panel" role="status">
        <span className="app-btn__spinner" aria-hidden="true" />
        <span>{showHeader ? `Loading ${mode}` : "Loading"}</span>
      </div>
    </div>
  );
}

function PortfolioGuest() {
  const navigate = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <div className="portfolio portfolio--guest">
      <section
        className="portfolio__guest-state default-container ui-scroll-reveal"
        aria-labelledby="portfolio-guest-title"
        ref={revealRef}
      >
        <h2 id="portfolio-guest-title">Log in to view your collection</h2>
        <p>Your saved assets and portfolio details are tied to your account.</p>
        <div className="portfolio__guest-actions">
          <Button onClick={() => setLoginOpen(true)}>
            <LogIn aria-hidden="true" /> Log in
          </Button>
          <Button fill="ghost" onClick={() => navigate("/signup")}>
            Create account
          </Button>
        </div>
      </section>

      <div className="portfolio__demo-action">
        <Button
          fill="ghost"
          size="large"
          onClick={() => navigate("/portfolio/demo")}
        >
          Demo portfolio
        </Button>
      </div>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}

type ListMode = "collection" | "watchlist";
async function fetchWatchlistItems(userId: string, signal: AbortSignal) {
  const response = await getHydratedWatchlist(userId, signal);
  return {
    entries: response.entries,
    items: response.items.map((item) => ({ ...item, quantity: 1 })),
  };
}
const LIST_OPTIONS = [
  { label: "Collection", value: "collection" },
  { label: "Watchlist", value: "watchlist" },
] as const;

function PortfolioList({ demo = false }: { demo?: boolean }) {
  const [mode, setMode] = useState<ListMode>("collection");
  const navigate = useNavigate();
  const collection = usePortfolioCache();
  const watchlist = useWatchlistCache();
  const hydrateCollection = collection.hydrate;
  const hydrateWatchlist = watchlist.hydrate;
  const [demoPortfolios, setDemoPortfolios] = useState<
    Partial<Record<ListMode, HydratedPortfolioResponse>>
  >({});
  const { items, missingItems } = demo
    ? (demoPortfolios[mode] ?? { items: [], missingItems: [] })
    : mode === "watchlist"
      ? watchlist
      : collection;
  const isWatchlist = mode === "watchlist";
  const collectionPnlEnabled = !demo && !isWatchlist;
  const cardPnlEnabled = !isWatchlist;
  const listLabel = isWatchlist ? "Watchlist" : "Collection";
  const requestControllerRef = useRef<AbortController | null>(null);
  const initialLoadCompleteRef = useRef(false);
  const [loadedLists, setLoadedLists] = useState<
    Partial<Record<ListMode, boolean>>
  >({});
  const hasCachedList = Boolean(loadedLists[mode]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [rarity, setRarity] = useState("");
  const [setName, setSetName] = useState("");
  const filterInputRef = useRef<HTMLInputElement>(null);

  const [sort, setSort] = useState<PortfolioSort>("unsorted");
  const [showPnl, setShowPnl] = useState(false);
  const [productSearchOpen, setProductSearchOpen] = useState(false);
  const [searchProductType, setSearchProductType] =
    useState<ProductType>("singles");
  const productSearchTriggerRef = useRef<HTMLButtonElement>(null);
  const [changePeriod, setChangePeriod] =
    useState<PortfolioComparisonPeriod>("7d");
  const [performanceOpen, setPerformanceOpen] = useState(false);
  const summaryRevealRef = useScrollReveal<HTMLElement>();
  const restoreSelectorFocusRef = useRef(false);
  const summaryRef = useCallback(
    (element: HTMLElement | null) => {
      summaryRevealRef(element);
      if (element && restoreSelectorFocusRef.current) {
        element
          .querySelector<HTMLInputElement>(
            `input[type="radio"][value="${mode}"]`,
          )
          ?.focus({ preventScroll: true });
        restoreSelectorFocusRef.current = false;
      }
    },
    [summaryRevealRef, mode],
  );
  const noticeRevealRef = useScrollReveal<HTMLDivElement>();
  const emptyRevealRef = useScrollReveal<HTMLElement>();
  const controlsRevealRef = useScrollReveal<HTMLElement>();
  const load = useCallback(async () => {
    requestControllerRef.current?.abort();
    const controller = new AbortController();
    requestControllerRef.current = controller;
    setLoading(true);
    setError("");
    try {
      if (demo) {
        const [collection, watchlist] = await Promise.all([
          getDemoPortfolio("collection", controller.signal),
          getDemoPortfolio("watchlist", controller.signal),
        ]);
        if (controller.signal.aborted) return;
        setDemoPortfolios({ collection, watchlist });
        setLoadedLists({ collection: true, watchlist: true });
        return;
      }
      const modes: ListMode[] = initialLoadCompleteRef.current
        ? [mode]
        : ["collection", "watchlist"];
      const results = await Promise.allSettled(
        modes.map((target) =>
          target === "watchlist"
            ? hydrateWatchlist(fetchWatchlistItems, controller.signal)
            : hydrateCollection(getHydratedPortfolio, controller.signal),
        ),
      );
      if (controller.signal.aborted) return;
      initialLoadCompleteRef.current = true;
      const loaded: Partial<Record<ListMode, boolean>> = {};
      results.forEach((result, index) => {
        const target = modes[index];
        if (result.status === "fulfilled") {
          loaded[target] = true;
        } else {
          logClientError(`Failed to load ${target} assets`, result.reason);
          if (target === mode) setError("Please try again in a moment.");
        }
      });
      setLoadedLists((current) => ({ ...current, ...loaded }));
    } catch (error) {
      if (!controller.signal.aborted) {
        logClientError("Failed to load demo portfolio", error);
        setError("Please try again in a moment.");
      }
    } finally {
      if (requestControllerRef.current === controller) {
        requestControllerRef.current = null;
        setLoading(false);
      }
    }
  }, [demo, mode, hydrateCollection, hydrateWatchlist]);

  function handleFeaturedFilter(value: string) {
    setRarity("");
    setSetName("");
    setFilter(value);
    requestAnimationFrame(() => {
      filterInputRef.current?.focus();
    });
  }

  function openProductSearch(
    productType: ProductType,
    trigger: HTMLButtonElement,
  ) {
    productSearchTriggerRef.current = trigger;
    setSearchProductType(productType);
    setProductSearchOpen(true);
  }

  useEffect(() => {
    const timer = hasCachedList
      ? undefined
      : window.setTimeout(() => void load(), 0);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      const controller = requestControllerRef.current;
      requestControllerRef.current = null;
      controller?.abort();
    };
  }, [load, hasCachedList]);

  const {
    available: gradingAvailable,
    active: gradingActive,
    setEnabled: setGradingEnabled,
    multiplier: gradingMultiplier,
  } = useGradingOpportunityFilter(!loading && items.length > 0);
  const visibleItems = useMemo(
    () =>
      getVisiblePortfolioItems(
        items.filter(
          (item) =>
            (!rarity ||
              (item.type === "single" && item.rarity?.trim() === rarity)) &&
            (!setName || portfolioItemSetName(item)?.trim() === setName) &&
            (!gradingActive ||
              (item.type === "single" && gradingMultiplier(item) !== null)),
        ),
        filter,
        sort,
        changePeriod,
      ),
    [
      items,
      changePeriod,
      filter,
      sort,
      rarity,
      setName,
      gradingActive,
      gradingMultiplier,
    ],
  );
  const sortOptions = cardPnlEnabled
    ? [
        ...SORT_OPTIONS,
        { value: "pnl-high" as const, label: "P&L: high–low" },
        { value: "pnl-low" as const, label: "P&L: low–high" },
      ]
    : SORT_OPTIONS;
  const stats = useMemo(
    () => getPortfolioStats(items, changePeriod),
    [items, changePeriod],
  );
  const performance = useMemo(() => getPortfolioPerformance(items), [items]);
  const changePeriodLong = formatPriceChangePeriodLong(changePeriod);
  const pnlToggleAmount =
    performance.currentPnlPercent == null
      ? "—"
      : `${performance.currentPnl > 0 ? "+" : ""}${formatPokeTraceMoney(performance.currentPnl)}`;

  if (loading) return <PortfolioLoading mode={mode} />;

  const pnlToggle = !isWatchlist ? (
    <Button
      aria-label={
        performanceOpen
          ? `Hide portfolio performance. Total P&L ${pnlToggleAmount}`
          : `Show portfolio performance. Total P&L ${pnlToggleAmount}`
      }
      aria-expanded={performanceOpen}
      aria-controls="portfolio-performance-panels"
      className="portfolio__pnl-toggle"
      onClick={() => setPerformanceOpen((open) => !open)}
      size="xsmall"
      type="button"
      variant="micro"
    >
      <span>P&amp;L</span>
      <span
        className="portfolio__pnl-toggle-amount"
        data-tone={
          performance.currentPnlPercent == null || performance.currentPnl === 0
            ? "neutral"
            : performance.currentPnl > 0
              ? "positive"
              : "negative"
        }
      >
        {pnlToggleAmount}
      </span>
      <ChevronDown aria-hidden="true" />
    </Button>
  ) : undefined;

  const renderScopeControl = () => {
    const missingPriceCount =
      loading || error
        ? 0
        : items.filter((item) => portfolioPrice(item) == null).length;

    return (
      <OverviewScopeControl
        ariaLabel="Saved list"
        missingPrices={missingPriceCount}
        itemLabel="asset"
        onChange={(nextMode) => {
          if (nextMode === mode) return;
          restoreSelectorFocusRef.current = true;
          requestControllerRef.current?.abort();
          setLoading(!loadedLists[nextMode]);
          setError("");
          setMode(nextMode);
          setGradingEnabled(false);
          setSort("unsorted");
          setShowPnl(false);
          setRarity("");
          setSetName("");
        }}
        options={LIST_OPTIONS}
        value={mode}
      />
    );
  };

  const scopeControl = renderScopeControl();

  return (
    <div className="portfolio">
      <PortfolioPageHeader
        demo={demo}
        mode={mode}
        actions={
          demo ? (
            <Button fill="ghost" onClick={() => navigate("/")}>
              <ArrowLeft aria-hidden="true" /> Home
            </Button>
          ) : items.length === 0 && error ? (
            scopeControl
          ) : items.length > 0 && !error ? (
            <>
              <Button
                aria-expanded={
                  productSearchOpen && searchProductType === "sealed"
                }
                fill="ghost"
                onClick={(event) =>
                  openProductSearch("sealed", event.currentTarget)
                }
              >
                <Plus aria-hidden="true" /> Add sealed
              </Button>
              <Button
                aria-expanded={
                  productSearchOpen && searchProductType === "singles"
                }
                onClick={(event) =>
                  openProductSearch("singles", event.currentTarget)
                }
              >
                <Plus aria-hidden="true" /> Add singles
              </Button>
            </>
          ) : undefined
        }
      />

      {items.length > 0 && (
        <OverviewPanel
          ariaLabel={`${listLabel} summary`}
          className="portfolio__summary ui-scroll-reveal"
          ref={summaryRef}
        >
          <OverviewMetric
            className="portfolio__metric portfolio__metric--value"
            detail={renderScopeControl()}
            label={`${listLabel} value`}
            primary
            value={
              <>
                {stats.pricedAssets > 0
                  ? formatPokeTraceMoney(stats.totalValue)
                  : "—"}
                {stats.changePercent != null && (
                  <PriceChange
                    ariaLabel={`${changePeriodLong} ${mode} value change ${formatSignedPercent(stats.changePercent)}`}
                    percent={stats.changePercent}
                    period={changePeriod}
                    title={`${changePeriodLong} ${mode} value change`}
                  />
                )}
                {pnlToggle}
              </>
            }
            valueClassName="portfolio__collection-value"
          />
          <OverviewMetric
            key={`assets:${stats.totalAssets}:${stats.singleAssets}:${stats.sealedAssets}`}
            className="portfolio__metric"
            detail={
              <>
                {integer.format(stats.singleAssets)}{" "}
                {stats.singleAssets === 1 ? "single" : "singles"}
                <br />
                {integer.format(stats.sealedAssets)} sealed
              </>
            }
            label="Assets"
            size="compact"
            value={integer.format(stats.totalAssets)}
          />
          <FeaturedAssetMetric
            key={`best:${stats.bestPerformer?.item.type ?? "none"}:${stats.bestPerformer?.item.id ?? "none"}:${stats.bestPerformer?.value ?? "none"}:${changePeriod}:${stats.bestPerformer?.change ?? "none"}`}
            item={stats.bestPerformer}
            label="Best performer"
            onFilter={handleFeaturedFilter}
            period={changePeriod}
            unavailableLabel="Price change unavailable"
          />
          <FeaturedAssetMetric
            breakBefore
            key={`weakest:${stats.weakestPerformer?.item.type ?? "none"}:${stats.weakestPerformer?.item.id ?? "none"}:${stats.weakestPerformer?.value ?? "none"}:${changePeriod}:${stats.weakestPerformer?.change ?? "none"}`}
            item={stats.weakestPerformer}
            label="Worst performer"
            onFilter={handleFeaturedFilter}
            period={changePeriod}
            unavailableLabel="Price change unavailable"
          />
          <FeaturedAssetMetric
            key={`valuable:${stats.mostValuable?.item.type ?? "none"}:${stats.mostValuable?.item.id ?? "none"}:${stats.mostValuable?.value ?? "none"}:${stats.mostValuable ? portfolioQuantity(stats.mostValuable.item) : 0}:${changePeriod}:${stats.mostValuable?.change ?? "none"}`}
            item={stats.mostValuable}
            label="Most valuable"
            onFilter={handleFeaturedFilter}
            period={changePeriod}
            unavailableLabel="No priced assets"
          />
        </OverviewPanel>
      )}

      {!isWatchlist && items.length > 0 && (
        <div
          aria-hidden={!performanceOpen}
          className="portfolio__performance-expand"
          data-open={performanceOpen}
        >
          <div className="portfolio__performance-expand-inner">
            <section
              id="portfolio-performance-panels"
              className="portfolio__performance"
              aria-label="Portfolio performance"
            >
              {[
                { title: "Portfolio performance", pnl: false },
                { title: "Profit & Loss", pnl: true },
              ].map((panel) => (
                <article
                  className="portfolio__performance-panel"
                  key={panel.title}
                >
                  <h2>{panel.title}</h2>
                  <p className="portfolio__performance-description">
                    {panel.pnl
                      ? "Compares your purchase prices with today's market prices."
                      : "Recent performance of your collection."}
                  </p>
                  <div className="portfolio__performance-periods">
                    {performance.periods.map((period) => {
                      const isTotalPnl = panel.pnl && period.period === "1d";
                      const amount = isTotalPnl
                        ? performance.currentPnl
                        : panel.pnl
                          ? period.pnlAmount
                          : period.amount;
                      const changePercent = isTotalPnl
                        ? performance.currentPnlPercent
                        : panel.pnl
                          ? period.pnlPercent
                          : period.percent;

                      return (
                        <div
                          className="portfolio__performance-period"
                          key={period.period}
                        >
                          <span className="app-overview-label">
                            {isTotalPnl
                              ? "TOTAL"
                              : `${period.period.slice(0, -1)} ${period.period === "1d" ? "DAY" : "DAYS"}`}
                          </span>
                          <strong
                            data-tone={
                              amount == null || amount === 0
                                ? "neutral"
                                : amount > 0
                                  ? "positive"
                                  : "negative"
                            }
                          >
                            {amount == null
                              ? "—"
                              : `${amount > 0 ? "+" : ""}${formatPokeTraceMoney(amount)}`}
                          </strong>
                          {changePercent != null && (
                            <PriceChange
                              className="portfolio__performance-change"
                              percent={changePercent}
                              title={`${panel.title} ${isTotalPnl ? "total" : formatPriceChangePeriodLong(period.period)} change`}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {!panel.pnl &&
                    performance.periods.some(
                      (period) => period.missingAssets > 0,
                    ) && (
                      <p>
                        {performance.periods
                          .filter((period) => period.missingAssets > 0)
                          .map((period) => {
                            const count = period.missingAssets;
                            const periodLabel = period.period.replace(
                              "d",
                              "-day",
                            );

                            return `${integer.format(count)} ${count === 1 ? "asset is" : "assets are"} missing ${periodLabel} price history.`;
                          })
                          .join(" ")}
                      </p>
                    )}
                  {panel.pnl && performance.missingPurchasePrices > 0 && (
                    <div className="portfolio__performance-warning">
                      <OverviewWarningMessage>
                        {performance.missingPurchasePrices === 1
                          ? "1 asset has no entered purchase price."
                          : `${integer.format(performance.missingPurchasePrices)} assets have no entered purchase price.`}
                      </OverviewWarningMessage>
                    </div>
                  )}
                </article>
              ))}
            </section>
          </div>
        </div>
      )}

      {!loading && error && (
        <section className="portfolio__empty default-container" role="alert">
          <h2>We couldn&apos;t load your {mode}</h2>
          <p>{error}</p>
          <div className="portfolio__status-actions">
            <Button onClick={() => void load()}>Try again</Button>
            <Button fill="ghost" onClick={() => navigate("/search")}>
              Explore cards
            </Button>
          </div>
        </section>
      )}

      {missingItems.length > 0 && (
        <div
          className="portfolio__notice ui-scroll-reveal"
          ref={noticeRevealRef}
          role="status"
        >
          <AlertTriangle aria-hidden="true" />
          <span>
            {missingItems.length} saved{" "}
            {missingItems.length === 1 ? "asset is" : "assets are"} currently
            unavailable in the catalogue.
          </span>
        </div>
      )}

      {!loading &&
        !error &&
        (items.length === 0 ? (
          <section
            className="portfolio__empty portfolio__empty--list default-container ui-scroll-reveal"
            ref={summaryRef}
          >
            <div className="portfolio__empty-switch">{scopeControl}</div>
            <div className="portfolio__empty-content">
              <h2>
                {missingItems.length > 0
                  ? "No assets available"
                  : `Your ${mode} is empty`}
              </h2>
              <p>
                {missingItems.length > 0
                  ? "Your saved assets could not be loaded from the catalogue."
                  : `Add singles or sealed products to start tracking your ${mode}.`}
              </p>
              <div className="portfolio__status-actions">
                <Button
                  aria-expanded={
                    productSearchOpen && searchProductType === "singles"
                  }
                  onClick={(event) =>
                    openProductSearch("singles", event.currentTarget)
                  }
                >
                  <Plus aria-hidden="true" /> Add singles
                </Button>
                <Button
                  aria-expanded={
                    productSearchOpen && searchProductType === "sealed"
                  }
                  fill="ghost"
                  onClick={(event) =>
                    openProductSearch("sealed", event.currentTarget)
                  }
                >
                  <Plus aria-hidden="true" /> Add sealed
                </Button>
              </div>
            </div>
          </section>
        ) : (
          <>
            <section
              className="portfolio__controls ui-scroll-reveal"
              aria-label={`${listLabel} controls`}
              ref={controlsRevealRef}
            >
              <FilterInput
                ref={filterInputRef}
                ariaLabel={`Search your ${mode}`}
                className="portfolio__filter"
                clearLabel={`Clear ${mode} search`}
                id="portfolio-filter"
                onChange={setFilter}
                placeholder={`Search your ${mode}`}
                value={filter}
              />

              <div className="portfolio__control-group">
                {gradingAvailable && (
                  <GradingOpportunityFilter
                    checked={gradingActive}
                    count={
                      items.filter(
                        (item) =>
                          item.type === "single" &&
                          (!rarity || item.rarity?.trim() === rarity) &&
                          (!setName || item.set?.name?.trim() === setName) &&
                          gradingMultiplier(item) !== null,
                      ).length
                    }
                    onChange={setGradingEnabled}
                  />
                )}
                {cardPnlEnabled && (
                  <label className="app-checkbox-label portfolio__pnl-filter">
                    <input
                      checked={showPnl}
                      className="app-checkbox"
                      onChange={(event) => setShowPnl(event.target.checked)}
                      type="checkbox"
                    />
                    <span>Show P&amp;L</span>
                  </label>
                )}
                <RarityFilter
                  rarities={items.flatMap((item) =>
                    item.type === "single" ? [item.rarity] : [],
                  )}
                  value={rarity}
                  onChange={setRarity}
                />
                <SetNameFilter
                  setNames={items.map(portfolioItemSetName)}
                  value={setName}
                  onChange={setSetName}
                />
                <div className="portfolio__sort-group">
                  <SelectDropdown
                    ariaLabel={`Sort ${mode} assets`}
                    placeholder="Sort by"
                    className="portfolio__sort"
                    options={sortOptions}
                    value={sort}
                    onChange={setSort}
                  />
                </div>
                <div className="portfolio__timeframe">
                  <PriceChangePeriodSelector
                    onChange={setChangePeriod}
                    value={changePeriod}
                  />
                </div>
              </div>
            </section>

            {visibleItems.length === 0 ? (
              <section
                className="portfolio__empty portfolio__empty--filtered ui-scroll-reveal"
                ref={emptyRevealRef}
              >
                <h2>No assets match your search</h2>
                <p>
                  Try another product name, set, number, rarity, or variant.
                </p>
              </section>
            ) : (
              <GridView
                replayKey={`${gradingActive ? "grading" : "all"}:${visibleItems
                  .map((item) => `${item.type}:${item.id}`)
                  .join(",")}`}
              >
                {visibleItems.map((item) => {
                  const itemKey = `${item.type}:${item.id}`;
                  const hoverOnlySaveAction = isWatchlist
                    ? "watchlist"
                    : "portfolio";
                  const cardPnl = cardPnlEnabled
                    ? portfolioPnl(item)
                    : undefined;
                  const showCardPnl = cardPnlEnabled && showPnl;
                  if (gradingActive && item.type === "single") {
                    const gradingBadge = (
                      <GradingOpportunityBadge
                        multiplier={gradingMultiplier(item)!}
                      />
                    );
                    if (collectionPnlEnabled) {
                      return (
                        <PokemonCardPortfolioView
                          key={itemKey}
                          card={item}
                          badge={gradingBadge}
                          showSavedBorder={isWatchlist}
                          hoverOnlySaveAction={hoverOnlySaveAction}
                          comparisonPeriod={changePeriod}
                          portfolioPnl={cardPnl}
                          showPnl={showCardPnl}
                          comparisonPriceSnapshot={portfolioComparisonSnapshot(
                            item,
                            changePeriod,
                          )}
                        />
                      );
                    }
                    return (
                      <PokemonCardView
                        key={itemKey}
                        card={item}
                        showSavedBorder={isWatchlist}
                        readOnly={demo}
                        hoverOnlySaveAction={hoverOnlySaveAction}
                        comparisonPeriod={changePeriod}
                        portfolioPnl={cardPnl}
                        showPnl={showCardPnl}
                        comparisonPriceSnapshot={portfolioComparisonSnapshot(
                          item,
                          changePeriod,
                        )}
                        badge={gradingBadge}
                      />
                    );
                  }
                  if (demo && item.type === "single") {
                    return (
                      <PokemonCardView
                        key={itemKey}
                        card={item}
                        showSavedBorder={isWatchlist}
                        readOnly
                        hoverOnlySaveAction={hoverOnlySaveAction}
                        comparisonPeriod={changePeriod}
                        portfolioPnl={cardPnl}
                        showPnl={showCardPnl}
                        comparisonPriceSnapshot={portfolioComparisonSnapshot(
                          item,
                          changePeriod,
                        )}
                      />
                    );
                  }
                  const commonProps = {
                    comparisonPeriod: changePeriod,
                    portfolioPnl: cardPnl,
                    showPnl: showCardPnl,
                  };
                  if (isWatchlist) {
                    return item.type === "single" ? (
                      <PokemonCardView
                        key={itemKey}
                        card={item}
                        showSavedBorder={isWatchlist}
                        hoverOnlySaveAction={hoverOnlySaveAction}
                        comparisonPeriod={changePeriod}
                        comparisonPriceSnapshot={portfolioComparisonSnapshot(
                          item,
                          changePeriod,
                        )}
                      />
                    ) : (
                      <SealedProductView
                        key={itemKey}
                        product={item}
                        showSavedBorder={isWatchlist}
                        hoverOnlySaveAction={hoverOnlySaveAction}
                        comparisonPeriod={changePeriod}
                      />
                    );
                  }
                  return item.type === "single" ? (
                    <PokemonCardPortfolioView
                      {...commonProps}
                      key={itemKey}
                      card={item}
                      showSavedBorder={isWatchlist}
                      hoverOnlySaveAction={hoverOnlySaveAction}
                      comparisonPriceSnapshot={portfolioComparisonSnapshot(
                        item,
                        changePeriod,
                      )}
                    />
                  ) : (
                    <SealedProductPortfolioView
                      {...commonProps}
                      key={itemKey}
                      hoverOnlySaveAction={hoverOnlySaveAction}
                      showSavedBorder={isWatchlist}
                      product={item}
                      portfolioPnl={cardPnl}
                    />
                  );
                })}
              </GridView>
            )}
          </>
        ))}

      <EmbeddedCardSearchDialog
        ariaLabel={`Add ${searchProductType}${isWatchlist ? " to watchlist" : ""}`}
        initialProductType={searchProductType}
        isOpen={productSearchOpen}
        onClose={() => setProductSearchOpen(false)}
        returnFocusRef={productSearchTriggerRef}
      />
    </div>
  );
}

export default function Portfolio({ demo = false }: { demo?: boolean }) {
  const { user, loading } = useAuth();

  if (demo) return <PortfolioList key="demo" demo />;
  if (loading) return <PortfolioLoading showHeader={false} />;
  if (!user) return <PortfolioGuest />;

  return <PortfolioList key={user.uid} />;
}
