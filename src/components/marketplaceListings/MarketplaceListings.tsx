import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type UIEventHandler,
} from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { SegmentedRadioGroup } from "../ui/SegmentedRadioGroup";
import { SelectDropdown } from "../selectDropdown/SelectDropdown";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import "./MarketplaceListings.scss";
import {
  MarketplaceKeywordFilters,
  type MarketplaceKeywordFiltersProps,
} from "./MarketplaceKeywordFilters";

type Side = "sold" | "active";
type Sort = "price-desc" | "price-asc" | "date-desc" | "date-asc";
type SideState = "pending" | "success" | "error";
type Props = {
  source: "Ebay" | "TCG";
  side: Side;
  onSideChange: (side: Side) => void;
  sort: Sort;
  onSortChange: (sort: Sort) => void;
  dual: boolean;
  onDualChange: (dual: boolean) => void;
  dualAvailable?: boolean;
  datesAvailable?: boolean;
  sideStates?: Record<Side, SideState>;
  filters?: ReactNode;
  modeControls?: ReactNode;
  keywordFilters?: MarketplaceKeywordFiltersProps;
  clearFilters?: ReactNode;
  expansion: { expanded: boolean };
  onExpandChange: (expanded: boolean) => void;
  busy?: boolean;
  showResults?: boolean;
  children?: ReactNode;
  renderPanel: (side: Side) => ReactNode;
  footer?: ReactNode;
};

const COMPACT_CHROME = "(max-width: 56rem)";

/** Shared presentation; providers own retrieval, filtering, and price semantics. */
export function MarketplaceListings({
  source,
  side,
  onSideChange,
  sort,
  onSortChange,
  dual,
  onDualChange,
  dualAvailable = true,
  datesAvailable = true,
  sideStates,
  filters,
  modeControls,
  keywordFilters,
  clearFilters,
  expansion,
  onExpandChange,
  busy = false,
  showResults = true,
  children,
  renderPanel,
  footer,
}: Props) {
  const id = useId();
  const filterPanelId = `${id}-filters`;
  const [filtersOpen, setFiltersOpen] = useState(false);
  const compactChrome = useMediaQuery(COMPACT_CHROME);
  const compactEbay = source === "Ebay" && compactChrome;
  return (
    <div
      className={`marketplace-listings ui-render-fade${source === "TCG" && !dual ? " marketplace-listings--tcg-single-view" : ""}${compactEbay ? " marketplace-listings--compact-ebay" : ""}`}
      style={
        {
          "--marketplace-accent":
            source === "Ebay" ? "var(--teal)" : "var(--orange)",
        } as CSSProperties
      }
    >
      <span className="feature-analysis-eyebrow marketplace-listings__eyebrow">
        Sold &amp; active
      </span>
      <div className="marketplace-listings__surface">
        <div className="marketplace-listings__toggles">
          <div className="marketplace-listings__listing-selector">
            <SegmentedRadioGroup
              ariaLabel={`${source} listing type`}
              className="marketplace-listings__listing-toggle"
              name={`${id}-listing-type`}
              value={dual ? "both" : side}
              size="smedium"
              onChange={(value) => {
                if (value === "both") onDualChange(true);
                else {
                  onDualChange(false);
                  onSideChange(value);
                }
              }}
              options={[
                {
                  value: "sold",
                  label: "Sold",
                  loading: sideStates?.sold === "pending",
                  disabled: sideStates && sideStates.sold !== "success",
                },
                {
                  value: "active",
                  label: "Active",
                  loading: sideStates?.active === "pending",
                  disabled: sideStates && sideStates.active !== "success",
                },
                ...(dualAvailable
                  ? [{ value: "both" as const, label: "Both" }]
                  : []),
              ]}
            />
          </div>
          {compactEbay ? modeControls : null}
          {compactEbay ? (
            <button
              type="button"
              className={`marketplace-listings__filter-toggle${filtersOpen ? " is-open" : ""}`}
              aria-controls={filterPanelId}
              aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen((open) => !open)}
            >
              <SlidersHorizontal aria-hidden="true" size={16} />
              Filters
            </button>
          ) : null}
        </div>
        <div
          className={`marketplace-listings__filter-panel${filtersOpen ? " is-open" : ""}`}
          id={filterPanelId}
        >
          <div className="marketplace-listings__filter-row">
            {compactEbay ? null : modeControls}
            {filters}
            <div className="marketplace-listings__view-controls">
              {clearFilters}
              <div className="marketplace-listings__sorting">
                <SelectDropdown<Sort>
                  ariaLabel={`Sort ${source} listings`}
                  className="marketplace-listings__sort-dropdown"
                  value={sort}
                  onChange={onSortChange}
                  options={[
                    { value: "price-desc", label: "Price: high–low" },
                    { value: "price-asc", label: "Price: low–high" },
                    {
                      value: "date-desc",
                      label: "Newest",
                      disabled: !datesAvailable,
                    },
                    {
                      value: "date-asc",
                      label: "Oldest",
                      disabled: !datesAvailable,
                    },
                  ]}
                />
              </div>
              {dual && (
                <button
                  type="button"
                  className="marketplace-listings__expand-all"
                  aria-label={`${expansion.expanded ? "Collapse" : "Expand"} all listings`}
                  title={`${expansion.expanded ? "Collapse" : "Expand"} all listings`}
                  aria-expanded={expansion.expanded}
                  onClick={() => onExpandChange(!expansion.expanded)}
                >
                  <span>
                    {expansion.expanded ? "Collapse all" : "Expand all"}
                  </span>
                  <ChevronDown aria-hidden="true" size={16} />
                </button>
              )}
            </div>
          </div>
          {keywordFilters && (
            <div className="marketplace-listings__filter-row">
              <MarketplaceKeywordFilters {...keywordFilters} />
            </div>
          )}
        </div>
      </div>
      {children}
      {showResults && (
        <div className="marketplace-listings__results-region" aria-busy={busy}>
          <div
            key={dual ? "both" : side}
            className={`marketplace-listings__result-panels ui-render-fade${dual ? " marketplace-listings__result-panels--advanced" : ""}`}
          >
            {dual ? (
              <>
                {renderPanel("sold")}
                {renderPanel("active")}
              </>
            ) : (
              renderPanel(side)
            )}
          </div>
        </div>
      )}
      {footer}
    </div>
  );
}

type PanelProps = {
  label: string;
  ariaLabel: string;
  count?: string;
  summary: { high: string; median: string; low: string } | null;
  dual: boolean;
  loading?: boolean;
  busy?: boolean;
  loadingLabel?: string;
  description?: ReactNode;
  headingAction?: ReactNode;
  state?: ReactNode;
  footer?: ReactNode;
  resultsKey?: string;
  scrollResetKey?: string;
  onScroll?: UIEventHandler<HTMLDivElement>;
  children: ReactNode;
};
export function MarketplaceResultPanel({
  label,
  ariaLabel,
  count,
  summary,
  dual,
  loading = false,
  busy,
  loadingLabel,
  description,
  headingAction,
  state,
  footer,
  resultsKey,
  scrollResetKey,
  onScroll,
  children,
}: PanelProps) {
  const resultsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (scrollResetKey !== undefined && resultsRef.current) {
      resultsRef.current.scrollTop = 0;
    }
  }, [scrollResetKey]);

  return (
    <section
      className={`marketplace-listings__result-panel${dual ? "" : " marketplace-listings__result-panel--basic"}${loading ? " marketplace-listings__result-panel--loading" : ""}`}
      aria-label={ariaLabel}
    >
      <header className="marketplace-listings__result-summary">
        <div
          className={
            headingAction ? "marketplace-listings__result-heading" : undefined
          }
        >
          <h2>
            <span
              role={!dual && !loading ? "status" : undefined}
              aria-busy={!dual && !loading ? busy : undefined}
            >
              <span className="marketplace-listings__summary-label">
                {label}
              </span>
              {!loading && count !== undefined && (
                <>
                  {" "}
                  ·{" "}
                  <span
                    className="marketplace-listings__result-count ui-render-fade ui-render-fade--counter"
                    key={count}
                  >
                    {count}
                  </span>
                </>
              )}
            </span>
          </h2>
          {headingAction && (
            <div className="marketplace-listings__heading-action">
              {headingAction}
            </div>
          )}
        </div>
        {!loading && summary && (
          <dl
            aria-label={`${label} price summary`}
            className="marketplace-listings__price-summary"
          >
            {(["high", "median", "low"] as const).map((metric) => (
              <div key={metric}>
                <dt>
                  {metric === "high"
                    ? "High"
                    : metric === "median"
                      ? "Median"
                      : "Low"}
                </dt>
                <dd
                  className="ui-render-fade ui-render-fade--counter"
                  key={summary[metric]}
                >
                  {summary[metric]}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {description}
      </header>
      {loading ? (
        <div
          aria-label={loadingLabel}
          className="marketplace-listings__state marketplace-listings__state--loading"
          role="status"
        >
          <span aria-hidden="true" className="app-loading-spinner" />
        </div>
      ) : (
        state
      )}
      <div
        className="marketplace-listings__results app-scrollbar"
        key={resultsKey}
        ref={resultsRef}
        onScroll={onScroll}
      >
        {children}
      </div>
      {footer && <div className="marketplace-listings__footer">{footer}</div>}
    </section>
  );
}
