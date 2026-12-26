import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { ChevronDown, ExternalLink, Search } from "lucide-react";
import { isScoreNumber } from "../../../shared/analysisScores";
import type {
  CollectorPick,
  CollectorPicksPayload,
} from "../../types/collectorPicks";
import { Badge } from "../../components/ui/Badge";
import { InfoTooltip } from "../../components/ui/InfoTooltip";
import Button from "../../components/button/Button";
import { CloseButton } from "../../components/closeButton/CloseButton";
import { EmbeddedCardSearchDialog } from "../../components/embeddedCardSearchDialog/EmbeddedCardSearchDialog";
import {
  SelectDropdown,
  type SelectDropdownOption,
} from "../../components/selectDropdown/SelectDropdown";
import { useModalDialog } from "../../hooks/useModalDialog";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  cacheCollectorPicks,
  fetchCollectorPicks,
  readCachedCollectorPicks,
} from "../../services/collectorPicksApi";
import { isAbortError } from "../../hooks/useAbortableRequest";
import { formatUsdPrice } from "../../utils/formatUsdPrice";
import { logClientError } from "../../utils/logClientError";
import "./CollectorPicks.scss";

type CollectorPickWithEra = CollectorPick & {
  era: "Vintage" | "Modern";
};

type CollectorPicksSortOrder = "price-desc" | "price-asc";

const COLLECTOR_PICKS_SORT_OPTIONS: SelectDropdownOption<CollectorPicksSortOrder>[] =
  [
    { value: "price-desc", label: "Price: high–low" },
    { value: "price-asc", label: "Price: low–high" },
  ];

function safeHttpUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function formatTargetBuyRange(
  range: CollectorPick["target_buy_range"],
): string {
  const low = formatUsdPrice(range.range_low);
  const high = formatUsdPrice(range.range_high);
  return `${low} \u2013 ${high}`;
}

function formatCollectorPickBadge(value: string): string {
  return value
    .split("_")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatCollectorPickVariant(value?: string): string | undefined {
  const variant = value?.trim().replaceAll("_", " ");
  return variant && variant.toLowerCase() !== "normal" ? variant : undefined;
}

const COLLECTOR_PICK_BADGE_ACCENTS = {
  affordable_alternative: "green",
  connected_artwork: "purple",
  evolution_family: "teal",
  historical_significance: "yellow",
  price_drop: "red",
  price_gap: "orange",
} as const;

function getCollectorPickBadgeAccent(
  value: string,
):
  | (typeof COLLECTOR_PICK_BADGE_ACCENTS)[keyof typeof COLLECTOR_PICK_BADGE_ACCENTS]
  | "blue" {
  const normalizedValue = value.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(
    COLLECTOR_PICK_BADGE_ACCENTS,
    normalizedValue,
  )
    ? COLLECTOR_PICK_BADGE_ACCENTS[
        normalizedValue as keyof typeof COLLECTOR_PICK_BADGE_ACCENTS
      ]
    : "blue";
}

function getRiskBadgeAccent(
  score: number,
): "green" | "yellow" | "orange" | "red" {
  if (score <= 24) return "green";
  if (score <= 49) return "yellow";
  if (score <= 74) return "orange";
  return "red";
}

function getCollectorPickSearchInitialValues(pick: CollectorPick) {
  return {
    pokemonName: pick.pokemon_name,
    cardNumber: pick.card_number.split(/[/()]/, 1)[0]?.trim() ?? "",
    setName: pick.set_name.trim().split(/\s+/, 1)[0] ?? "",
  };
}

function CollectorPickCard({
  pick,
  onShowDetails,
}: {
  pick: CollectorPickWithEra;
  onShowDetails: (pick: CollectorPickWithEra) => void;
}) {
  const normalizedPokemonName = pick.pokemon_name.toLowerCase();
  const showSetName = !normalizedPokemonName.includes(
    pick.set_name.trim().toLowerCase(),
  );
  const showCardNumber = !normalizedPokemonName.includes(
    pick.card_number.trim().toLowerCase(),
  );

  return (
    <article
      aria-label={`Open details for ${pick.opportunity_title}`}
      className="collector-picks__card"
      onClick={() => onShowDetails(pick)}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          onShowDetails(pick);
        } else if (event.key === " ") {
          event.preventDefault();
        }
      }}
      onKeyUp={(event) => {
        if (event.key === " ") onShowDetails(pick);
      }}
      role="button"
      tabIndex={0}
    >
      <div className="collector-picks__image-panel">
        {pick.card_in_database.card_image_url ? (
          <img
            src={pick.card_in_database.card_image_url}
            alt={`${pick.pokemon_name} ${pick.set_name} card`}
            loading="lazy"
          />
        ) : (
          <span className="collector-picks__image-placeholder">
            Card image unavailable
          </span>
        )}
        <div className="collector-picks__facts">
          {(showSetName || showCardNumber) && (
            <span className="collector-picks__fact-detail">
              {showSetName && <span>{pick.set_name}</span>}
              {showSetName && showCardNumber && (
                <span aria-hidden="true">&middot;</span>
              )}
              {showCardNumber && <span>#{pick.card_number}</span>}
            </span>
          )}
        </div>
      </div>

      <div className="collector-picks__content">
        <header className="collector-picks__heading">
          {pick.opportunity_badge && (
            <div className="collector-picks__heading-facts">
              <Badge
                accent={getCollectorPickBadgeAccent(pick.opportunity_badge)}
                size="sm"
                weight="strong"
              >
                {formatCollectorPickBadge(pick.opportunity_badge)}
              </Badge>
            </div>
          )}
          <h3>{pick.opportunity_title}</h3>
        </header>

        <div className="collector-picks__market-value">
          <span>Market value</span>
          <strong>{formatUsdPrice(pick.market_value)}</strong>
        </div>

        <div className="collector-picks__body">
          <p>{pick.synopsis}</p>
        </div>
      </div>
    </article>
  );
}

function PricingExplanation({
  children,
  expanded,
  id,
}: {
  children: ReactNode;
  expanded: boolean;
  id: string;
}) {
  const explanationRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = explanationRef.current;
    if (!element) return;

    if (
      element.ownerDocument.defaultView?.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      )?.matches
    ) {
      element.style.height = expanded ? "auto" : "0px";
      return;
    }

    element.style.height = `${element.getBoundingClientRect().height}px`;
    element.getBoundingClientRect();
    const frame = window.requestAnimationFrame(() => {
      element.style.height = expanded ? `${element.scrollHeight}px` : "0px";
    });

    return () => window.cancelAnimationFrame(frame);
  }, [expanded]);

  return (
    <div
      aria-hidden={!expanded}
      className="collector-picks__pricing-explanation"
      data-expanded={expanded}
      id={id}
      onTransitionEnd={(event) => {
        if (expanded && event.propertyName === "height") {
          event.currentTarget.style.height = "auto";
        }
      }}
      ref={explanationRef}
    >
      {children}
    </div>
  );
}

function CollectorPickDetailsDialog({
  pick,
  onClose,
}: {
  pick: CollectorPickWithEra;
  onClose: () => void;
}) {
  const [priceGuideOpen, setPriceGuideOpen] = useState(false);
  const [showCardSearch, setShowCardSearch] = useState(false);
  const cardSearchTriggerRef = useRef<HTMLButtonElement>(null);
  const closeCardSearch = useCallback(() => setShowCardSearch(false), []);
  const modalRevealRef = useScrollReveal<HTMLDivElement>();
  const dialogRef = useModalDialog<HTMLDivElement>({
    isOpen: !showCardSearch,
    onClose,
  });
  const modalDialogRevealRef = useCallback(
    (element: HTMLDivElement | null) => {
      dialogRef.current = element;
      modalRevealRef(element);
    },
    [dialogRef, modalRevealRef],
  );
  const riskSummary = pick.risk
    ? Array.isArray(pick.risk.risk_summary)
      ? pick.risk.risk_summary
      : [pick.risk.risk_summary]
    : [];
  const explanations = pick.opportunity_score_explanation;
  const whyThisCardContent = explanations.slice(0, -1);
  const comps = explanations[explanations.length - 1];
  const variantName = formatCollectorPickVariant(pick.variant);
  const rarityName = pick.rarity?.trim();
  const validSources = pick.sources.flatMap((source) => {
    const url = safeHttpUrl(source.url);
    return url ? [{ ...source, url }] : [];
  });

  return createPortal(
    <div
      className="collector-picks__dialog-backdrop app-scrollbar"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        aria-labelledby="collector-pick-dialog-title"
        aria-modal={!showCardSearch}
        className="collector-picks__dialog-frame ui-scroll-reveal"
        ref={modalDialogRevealRef}
        role="dialog"
        tabIndex={-1}
      >
        <div className="collector-picks__dialog app-scrollbar">
          <header className="collector-picks__dialog-header">
            <div className="collector-picks__dialog-heading">
              <div className="collector-picks__dialog-meta">
                {pick.opportunity_badge && (
                  <>
                    <Badge
                      accent={getCollectorPickBadgeAccent(
                        pick.opportunity_badge,
                      )}
                      size="sm"
                      weight="strong"
                    >
                      {formatCollectorPickBadge(pick.opportunity_badge)}
                    </Badge>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{pick.era}</span>
              </div>
              <h2 id="collector-pick-dialog-title">{pick.opportunity_title}</h2>
            </div>
            <CloseButton
              ariaLabel="Close pick details"
              className="collector-picks__dialog-close"
              onClick={onClose}
            />
          </header>

          <div className="collector-picks__dialog-main">
            <aside className="collector-picks__dialog-sidebar">
              <div className="collector-picks__dialog-image-box">
                {pick.card_in_database.card_image_url ? (
                  <img
                    src={pick.card_in_database.card_image_url}
                    alt={`${pick.pokemon_name} ${pick.set_name} card`}
                  />
                ) : (
                  <span>Card image unavailable</span>
                )}
                <div className="collector-picks__dialog-card-facts">
                  <strong>{pick.pokemon_name}</strong>
                  <span>#{pick.card_number}</span>
                  <span>{pick.set_name}</span>
                  {(variantName || rarityName) && (
                    <span className="collector-picks__dialog-card-detail">
                      {variantName && <span>{variantName}</span>}
                      {variantName && rarityName && (
                        <span aria-hidden="true">·</span>
                      )}
                      {rarityName && <span>{rarityName}</span>}
                    </span>
                  )}
                </div>
              </div>
              <Button
                aria-expanded={showCardSearch}
                className="collector-picks__find-button"
                fill="ghost"
                fullWidth
                onClick={() => setShowCardSearch(true)}
                ref={cardSearchTriggerRef}
                size="large"
              >
                <Search size={16} strokeWidth={2.25} aria-hidden="true" />
                <span>Find this card</span>
              </Button>
            </aside>

            <div className="collector-picks__dialog-content">
              <section className="collector-picks__detail-section">
                <div
                  className="collector-picks__pricing-comparison"
                  data-expanded={priceGuideOpen}
                >
                  <div className="collector-picks__pricing-column collector-picks__pricing-value">
                    <span>Market value</span>
                    <div className="collector-picks__pricing-content">
                      <div className="collector-picks__market-value-heading">
                        <strong>{formatUsdPrice(pick.market_value)}</strong>
                        <button
                          aria-controls="collector-pick-market-explanation collector-pick-target-explanation"
                          aria-expanded={priceGuideOpen}
                          className="collector-picks__price-guide-toggle"
                          onClick={() => setPriceGuideOpen((open) => !open)}
                          type="button"
                        >
                          <span>Details</span>
                          <ChevronDown
                            aria-hidden="true"
                            className="collector-picks__price-guide-chevron"
                            size={18}
                            strokeWidth={1.75}
                          />
                        </button>
                      </div>
                      <PricingExplanation
                        expanded={priceGuideOpen}
                        id="collector-pick-market-explanation"
                      >
                        {comps && (
                          <p className="collector-picks__pricing-detail">
                            {comps}
                          </p>
                        )}
                      </PricingExplanation>
                    </div>
                  </div>
                  <div className="collector-picks__pricing-column collector-picks__target-price">
                    <span>Target buy range</span>
                    <div className="collector-picks__pricing-content">
                      <strong>
                        {formatTargetBuyRange(pick.target_buy_range)}
                      </strong>
                      <PricingExplanation
                        expanded={priceGuideOpen}
                        id="collector-pick-target-explanation"
                      >
                        <p className="collector-picks__pricing-detail">
                          {pick.target_buy_range.explanation}
                        </p>
                      </PricingExplanation>
                    </div>
                  </div>
                </div>
              </section>

              <div className="collector-picks__detail-panel">
                <section className="collector-picks__detail-section">
                  <h3>Why this card?</h3>
                  {whyThisCardContent.map((paragraph, index) => (
                    <p
                      key={`${pick.card_in_database.card_id}-explanation-${index}`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>

                {pick.risk && (
                  <section className="collector-picks__detail-section">
                    <div className="collector-picks__risk-heading">
                      <div className="collector-picks__risk-title">
                        <h3>Risk profile</h3>
                        {isScoreNumber(pick.risk.risk_score) && (
                          <Badge
                            accent={getRiskBadgeAccent(pick.risk.risk_score)}
                            size="sm"
                            weight="strong"
                          >
                            {pick.risk.risk_score}/100
                          </Badge>
                        )}
                      </div>
                      <InfoTooltip
                        className="collector-picks__risk-tooltip"
                        label="Risk score explanation"
                        title="Risk score"
                      >
                        The score reflects the overall risk level. A higher
                        score means higher risk.
                      </InfoTooltip>
                    </div>
                    {riskSummary.map((paragraph, index) => (
                      <p key={`${pick.card_in_database.card_id}-risk-${index}`}>
                        {paragraph}
                      </p>
                    ))}
                  </section>
                )}

                {validSources.length > 0 && (
                  <section className="collector-picks__detail-section">
                    <h3>Sources</h3>
                    <ul className="collector-picks__sources">
                      {validSources.map((source) => (
                        <li key={source.url}>
                          <a
                            href={source.url}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {source.title}
                            <ExternalLink aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <EmbeddedCardSearchDialog
        ariaLabel="Find card in database"
        autoSubmitInitialSearch
        initialProductType="singles"
        initialSearch={getCollectorPickSearchInitialValues(pick)}
        isOpen={showCardSearch}
        onClose={closeCardSearch}
        returnFocusRef={cardSearchTriggerRef}
      />
    </div>,
    document.body,
  );
}

export function CollectorPicks() {
  const collectorPicksGridRef = useRef<HTMLDivElement>(null);
  const collectorPicksRevealRef = useScrollReveal<HTMLElement>();
  const [cachedCollectorPicks] = useState(() => readCachedCollectorPicks());
  const [collectorPicksData, setCollectorPicksData] =
    useState<CollectorPicksPayload | null>(
      () => cachedCollectorPicks?.collectorPicks ?? null,
    );
  const [selectedPick, setSelectedPick] = useState<CollectorPickWithEra | null>(
    null,
  );
  const [collectorPicksSort, setCollectorPicksSort] =
    useState<CollectorPicksSortOrder>("price-desc");
  const closeDetails = useCallback(() => setSelectedPick(null), []);

  useEffect(() => {
    const controller = new AbortController();

    if (cachedCollectorPicks?.isFresh) {
      return () => controller.abort();
    }

    async function refreshCollectorPicks() {
      let lastError: unknown;

      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const payload = await fetchCollectorPicks(controller.signal);
          if (controller.signal.aborted) return;

          if (payload) {
            cacheCollectorPicks(payload);
            setCollectorPicksData(payload);
            return;
          }

          lastError = new Error(
            "Collector picks response did not contain a valid payload",
          );
        } catch (error: unknown) {
          if (isAbortError(error)) return;
          lastError = error;
        }
      }

      logClientError("Failed to refresh collector picks", lastError);
    }

    void refreshCollectorPicks();

    return () => controller.abort();
  }, [cachedCollectorPicks]);

  useLayoutEffect(() => {
    const grid = collectorPicksGridRef.current;
    if (!grid) return;

    let animationFrame = 0;
    let accentHideFrame = 0;
    let accentShowFrame = 0;
    let previousWidth = grid.getBoundingClientRect().width;
    const cardsForAccentRefresh = Array.from(
      grid.querySelectorAll<HTMLElement>(".collector-picks__card-motion"),
    );

    accentHideFrame = window.requestAnimationFrame(() => {
      cardsForAccentRefresh.forEach((card) => {
        card.classList.add("collector-picks__card-motion--accent-refresh");
      });
      accentShowFrame = window.requestAnimationFrame(() => {
        cardsForAccentRefresh.forEach((card) => {
          card.classList.remove(
            "collector-picks__card-motion--accent-refresh",
          );
        });
      });
    });

    const equalizeRows = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        const cards = Array.from(
          grid.querySelectorAll<HTMLElement>(".collector-picks__card"),
        );
        const cardParts = cards.map((card) => ({
          imagePanel: card.querySelector<HTMLElement>(
            ".collector-picks__image-panel",
          ),
          heading: card.querySelector<HTMLElement>(".collector-picks__heading"),
        }));

        cardParts.forEach(({ imagePanel, heading }) => {
          if (imagePanel) imagePanel.style.height = "";
          if (heading) heading.style.height = "";
        });

        const columnCount = Math.max(
          1,
          getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length,
        );

        for (let index = 0; index < cardParts.length; index += columnCount) {
          const row = cardParts.slice(index, index + columnCount);
          const imagePanels = row.flatMap(({ imagePanel }) =>
            imagePanel ? [imagePanel] : [],
          );
          const headings = row.flatMap(({ heading }) =>
            heading ? [heading] : [],
          );
          const imagePanelHeight = Math.max(
            0,
            ...imagePanels.map((panel) => panel.getBoundingClientRect().height),
          );
          const headingHeight = Math.max(
            0,
            ...headings.map(
              (heading) => heading.getBoundingClientRect().height,
            ),
          );

          imagePanels.forEach((panel) => {
            panel.style.height = `${imagePanelHeight}px`;
          });
          headings.forEach((heading) => {
            heading.style.height = `${headingHeight}px`;
          });
        }
      });
    };

    const handleGridResize = () => {
      const nextWidth = grid.getBoundingClientRect().width;
      if (Math.abs(nextWidth - previousWidth) < 0.5) return;
      previousWidth = nextWidth;
      equalizeRows();
    };

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(handleGridResize);
    resizeObserver?.observe(grid);
    grid.addEventListener("load", equalizeRows, true);
    window.addEventListener("resize", equalizeRows);
    equalizeRows();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(accentHideFrame);
      window.cancelAnimationFrame(accentShowFrame);
      cardsForAccentRefresh.forEach((card) => {
        card.classList.remove("collector-picks__card-motion--accent-refresh");
      });
      resizeObserver?.disconnect();
      grid.removeEventListener("load", equalizeRows, true);
      window.removeEventListener("resize", equalizeRows);
    };
  }, [collectorPicksData, collectorPicksSort]);

  if (!collectorPicksData) return null;

  const collectorPicks = [
    ...collectorPicksData.vintage.map((item) => ({ ...item, era: "Vintage" })),
    ...collectorPicksData.modern.map((item) => ({ ...item, era: "Modern" })),
  ] as CollectorPickWithEra[];
  collectorPicks.sort((first, second) =>
    collectorPicksSort === "price-desc"
      ? second.market_value - first.market_value
      : first.market_value - second.market_value,
  );
  const collectorPicksDateValue = new Date(collectorPicksData.generatedAt);
  const collectorPicksDisplayDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(collectorPicksDateValue);
  const collectorPicksDisplayDateTime = collectorPicksDateValue
    .toISOString()
    .slice(0, 10);

  return (
    <section
      className="news-lane__section news-collection collector-picks ui-scroll-reveal"
      aria-labelledby="collector-picks-title"
      ref={collectorPicksRevealRef}
    >
      <header className="news-lane__header">
        <h2 className="news-lane__title" id="collector-picks-title">
          Weekly Collector Picks
        </h2>
        <div className="news-lane__header-aside">
          <SelectDropdown
            ariaLabel="Sort collector picks by price"
            className="collector-picks__sort"
            onChange={setCollectorPicksSort}
            options={COLLECTOR_PICKS_SORT_OPTIONS}
            value={collectorPicksSort}
          />
          <time
            className="news-lane__updated"
            dateTime={collectorPicksDisplayDateTime}
          >
            Updated {collectorPicksDisplayDate}
          </time>
        </div>
      </header>
      <div
        className="news-card-grid collector-picks__grid ui-card-grid-enter"
        key={collectorPicksSort}
        ref={collectorPicksGridRef}
      >
        {collectorPicks.map((pick) => (
          <div
            className="collector-picks__card-motion"
            key={pick.card_in_database.card_id}
          >
            <CollectorPickCard pick={pick} onShowDetails={setSelectedPick} />
          </div>
        ))}
      </div>
      {selectedPick && (
        <CollectorPickDetailsDialog
          pick={selectedPick}
          onClose={closeDetails}
        />
      )}
    </section>
  );
}
