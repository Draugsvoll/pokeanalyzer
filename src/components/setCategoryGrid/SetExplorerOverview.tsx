import { type ReactNode } from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { formatPriceChangePeriodLong } from "../../../shared/priceChangePeriod";
import { formatPokeTraceMoney } from "../../../shared/pokeTraceCurrency";
import { CardIdentity } from "../cardIdentity/CardIdentity";
import { OverviewMetric, OverviewPanel } from "../overviewPanel/OverviewPanel";
import { InfoTooltip } from "../ui/InfoTooltip";
import { PriceChange } from "../priceChange/PriceChange";
import { OverviewScopeControl } from "../overviewPanel/OverviewScopeControl";
import { SetCollectorGuide } from "./SetCollectorGuide";
import { isValidCollectorGuide } from "./setDirectoryMetadata";
import {
  formatAbsolutePriceChangePercent,
  priceChangeTone,
} from "../priceChange/priceChangeUtils";
import type { SetExplorerOverview as SetExplorerOverviewData } from "./setExplorerMetrics";
import type { SetCardScope } from "./setCardScope";
import "./SetExplorerOverview.scss";

type SetExplorerOverviewProps = {
  activeSetName: string;
  cardScope: SetCardScope;
  collectorGuide?: Record<string, unknown>;
  controls: ReactNode;
  children?: ReactNode;
  showOverview?: boolean;
  onViewModeChange: (
    mode:
      | "collection"
      | "overview"
      | "discover"
      | "related"
      | "collecting-notes"
      | "trivia",
  ) => void;
  progressPanel: ReactNode;
  onCardScopeChange: (scope: SetCardScope) => void;
  onFilter: (value: string) => void;
  overview: SetExplorerOverviewData;
  viewMode:
    | "collection"
    | "overview"
    | "discover"
    | "related"
    | "collecting-notes"
    | "trivia";
  updating: boolean;
};

const CARD_SCOPE_OPTIONS = [
  { label: "Numbered", value: "unique" },
  { label: "All variants", value: "all" },
] as const;

type FeaturedMetricData =
  | NonNullable<SetExplorerOverviewData["mostValuable"]>
  | NonNullable<SetExplorerOverviewData["mostSold"]>;

type FeaturedCardMetricProps = {
  breakBefore?: boolean;
  changeAriaPrefix?: string;
  changePeriod: SetExplorerOverviewData["changePeriod"];
  changePeriodLong: string;
  data: FeaturedMetricData | null;
  label: string;
  onFilter: (value: string) => void;
  unavailableLabel: string;
};

function FeaturedCardMetric({
  breakBefore = false,
  changeAriaPrefix = "",
  changePeriod,
  changePeriodLong,
  data,
  label,
  onFilter,
  unavailableLabel,
}: FeaturedCardMetricProps) {
  const percentChange = data?.percentChange ?? null;
  const filterValue = [data?.card.name, data?.card.number]
    .filter(Boolean)
    .join(" ");
  const renderKey = [
    changePeriod,
    data?.card.id ?? "none",
    data?.price ?? "none",
    percentChange ?? "none",
  ].join(":");

  return (
    <OverviewMetric
      action={
        data
          ? {
              label: `${label}: filter by ${filterValue}`,
              onClick: () => onFilter(filterValue),
            }
          : undefined
      }
      key={renderKey}
      breakBefore={breakBefore}
      detail={
        data ? (
          <CardIdentity name={data.card.name} number={data.card.number} />
        ) : (
          unavailableLabel
        )
      }
      imageSrc={data?.card.image}
      label={label}
      value={
        <>
          <span>
            {data?.price != null ? formatPokeTraceMoney(data.price) : "—"}
          </span>
          {percentChange != null && (
            <PriceChange
              ariaLabel={`${changeAriaPrefix}${changePeriodLong} price change ${formatAbsolutePriceChangePercent(percentChange)}`}
              percent={percentChange}
              period={changePeriod}
              title={`${changePeriodLong} price change`}
            />
          )}
        </>
      }
      valueClassName="set-explorer-overview__card-value"
    />
  );
}

export function SetExplorerOverview({
  activeSetName,
  cardScope,
  children,
  collectorGuide,
  controls,
  onViewModeChange,
  progressPanel,
  onCardScopeChange,
  onFilter,
  overview,
  showOverview = true,
  viewMode,
  updating,
}: SetExplorerOverviewProps) {
  const revealRef = useScrollReveal<HTMLElement>();
  const collectionRevealRef = useScrollReveal<HTMLDivElement>();
  const hasGuide = showOverview && isValidCollectorGuide(collectorGuide);
  const showingGuide = hasGuide && viewMode !== "collection";
  const viewLabel = showingGuide ? viewMode : "market overview";
  const changePeriodLong = formatPriceChangePeriodLong(overview.changePeriod);
  const tone =
    overview.movementPercent == null
      ? "flat"
      : priceChangeTone(overview.movementPercent);
  const formattedPercent =
    overview.movementPercent == null
      ? null
      : formatAbsolutePriceChangePercent(overview.movementPercent);
  const movementDirection =
    tone === "up" ? "Up" : tone === "down" ? "Down" : "Unchanged";
  const unpricedCards = Math.max(0, overview.totalCards - overview.pricedCards);

  return (
    <section
      aria-label={`${activeSetName} ${viewLabel}`}
      aria-busy={updating || undefined}
      className="set-explorer-overview ui-scroll-reveal"
      ref={revealRef}
    >
      {showOverview && (!hasGuide || progressPanel) && (
        <header className="set-explorer-overview__header ui-render-fade">
          {!hasGuide && (
            <div className="set-explorer-overview__identity">
              <h2 className="app-overview-value">{activeSetName}</h2>
            </div>
          )}
          {progressPanel}
        </header>
      )}

      {hasGuide && (
        <SetCollectorGuide
          key={activeSetName}
          activeSetName={activeSetName}
          guide={collectorGuide!}
          onViewModeChange={onViewModeChange}
          viewMode={viewMode}
        />
      )}

      {showOverview && !showingGuide && (
        <div
          key={`${activeSetName}:${viewMode}`}
          className="set-explorer-overview__collection-content ui-scroll-reveal"
          ref={collectionRevealRef}
        >
          <OverviewPanel
            ariaLabel={`${activeSetName} summary`}
            className="set-explorer-overview__summary"
          >
            <OverviewMetric
              className="set-explorer-overview__market"
              detail={
                <OverviewScopeControl
                  ariaLabel="Cards included in set value"
                  disabled={updating}
                  onChange={onCardScopeChange}
                  options={CARD_SCOPE_OPTIONS}
                  value={cardScope}
                  missingPrices={unpricedCards}
                  itemLabel="card"
                />
              }
              label="Set value"
              primary
              value={
                <>
                  <span>
                    {overview.pricedCards > 0
                      ? formatPokeTraceMoney(overview.totalValue)
                      : "—"}
                  </span>
                  <PriceChange
                    animate
                    ariaLabel={
                      overview.movementPercent == null
                        ? undefined
                        : `${movementDirection} by ${formattedPercent}. ${changePeriodLong} Near Mint movement`
                    }
                    percent={overview.movementPercent}
                    period={overview.changePeriod}
                    title={`${changePeriodLong} Near Mint movement`}
                    unavailableLabel={`${changePeriodLong} Near Mint movement is not available`}
                  />
                </>
              }
              valueClassName="set-explorer-overview__market-line"
            />

            <OverviewMetric
              className="set-explorer-overview__card-count"
              detail={
                <>
                  {overview.uniqueCards.toLocaleString("en-US")} numbered
                  <br />
                  {overview.variantCards.toLocaleString("en-US")} all variants
                </>
              }
              label={
                <>
                  Cards{" "}
                  <InfoTooltip label="About numbered cards and all variants">
                    <strong>Numbered cards</strong>
                    <span>
                      One of each numbered card, including Secret Rares. Uses
                      the lowest priced variant.
                    </span>
                    <span></span>
                    <strong>All variants</strong>
                    <span>
                      Includes every variant and treatment of all cards in the
                      set.
                    </span>
                  </InfoTooltip>
                </>
              }
              size="compact"
              value={overview.uniqueCards.toLocaleString("en-US")}
            />

            <FeaturedCardMetric
              changePeriod={overview.changePeriod}
              changePeriodLong={changePeriodLong}
              data={overview.bestPerformer}
              label="Best performer"
              onFilter={onFilter}
              unavailableLabel="Price change unavailable"
            />

            <FeaturedCardMetric
              breakBefore
              changePeriod={overview.changePeriod}
              changePeriodLong={changePeriodLong}
              data={overview.mostValuable}
              label="Most valuable"
              onFilter={onFilter}
              unavailableLabel="No priced cards"
            />

            <FeaturedCardMetric
              changeAriaPrefix="Most sold card "
              changePeriod={overview.changePeriod}
              changePeriodLong={changePeriodLong}
              data={overview.mostSold}
              label="Most sold"
              onFilter={onFilter}
              unavailableLabel="Sales data unavailable"
            />
          </OverviewPanel>

          {controls}
        </div>
      )}

      {children && (
        <div
          className={`set-explorer-overview__cards${showOverview ? "" : " set-explorer-overview__cards--only"}`}
        >
          {children}
        </div>
      )}
    </section>
  );
}
