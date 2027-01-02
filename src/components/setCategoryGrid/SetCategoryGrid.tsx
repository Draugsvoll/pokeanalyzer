import {
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useTransition,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { ChevronDown } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { POKETRACE_SEARCH_PAGE_SIZE } from "../../../shared/pokeTraceSearch";
import {
  formatPriceChangePeriodLong,
  type PriceChangePeriod,
} from "../../../shared/priceChangePeriod";
import { calculateDisplayedPriceChangePercent } from "../../../shared/pokeTracePriceChange";
import { getPokeTraceSetChangePercent } from "../../../shared/pokeTraceSetSummaries";
import type { PokeTraceSetSalesLeaders } from "../../../shared/pokeTraceSet";
import {
  POKETRACE_RAW_CONDITION_LABELS,
  type PokeTraceRawCondition,
} from "../../../shared/pokeTraceMarketConditions";
import {
  usePokeTraceSetNameOptions,
  type PokeTraceSetNameOption,
} from "../../hooks/usePokeTraceSetNameOptions";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { isAbortError } from "../../hooks/useAbortableRequest";
import { loadPokeTraceSet } from "../../services/pokeTraceSets";
import {
  loadPokeTraceSetFromSession,
  savePokeTraceSetToSession,
} from "../../services/pokeTraceSetSessionCache";
import type { PokemonCard } from "../../types/pokemon";
import type { PortfolioReference } from "../../types/portfolio";
import { getDemoPortfolio } from "../../services/portfolioApi";
import { logClientError } from "../../utils/logClientError";
import { formatDateStamp } from "../../utils/formatDateStamp";
import { resolvePokeTraceCardPrice } from "../../utils/pokeTracePricing";
import { waitForUiPaint } from "../../utils/waitForUiPaint";
import {
  POKETRACE_DEFAULT_CARD_SORT,
  sortPokeTraceCards,
  type PokeTraceCardSort,
} from "../../utils/sortPokeTraceCards";
import { AutosuggestCombobox } from "../autosuggestCombobox/AutosuggestCombobox";
import { CardCategoryGrid } from "../cardCategoryGrid/CardCategoryGrid";
import { FilterInput } from "../filterInput/FilterInput";
import { useGradingOpportunityFilter } from "../../hooks/useGradingOpportunityFilter";
import { GradingOpportunityFilter } from "../gradingOpportunitiesGrid/GradingOpportunityFilter";
import { GradingOpportunityBadge } from "../gradingOpportunitiesGrid/GradingOpportunityBadge";
import { RarityFilter } from "../rarityFilter/RarityFilter";
import { PokeTraceSortDropdown } from "../pokeTraceSortDropdown/PokeTraceSortDropdown";
import { PriceChangePeriodSelector } from "../priceChangePeriodSelector/PriceChangePeriodSelector";
import { PriceChange } from "../priceChange/PriceChange";
import { formatPriceChangeAccessibleLabel } from "../priceChange/priceChangeUtils";
import { SelectDropdown } from "../selectDropdown/SelectDropdown";
import { AuthContext } from "../../context/authContextValue";
import {
  PortfolioContext,
  portfolioReferenceKey,
} from "../../context/portfolioCacheContextValue";
import { SetPortfolioOverview } from "./SetPortfolioOverview";
import {
  buildPortfolioSetMetrics,
  normalizePortfolioSetName,
} from "./portfolioSetMetrics";
import { SetExplorerOverview } from "./SetExplorerOverview";
import {
  getSetDirectoryMetadata,
  isValidCollectorGuide,
  type SetDirectoryMetadata,
} from "./setDirectoryMetadata";
import { selectUniqueSetCards, type SetCardScope } from "./setCardScope";
import { buildSetExplorerOverview } from "./setExplorerMetrics";
import { selectWeeklyMovers } from "./weeklyMovers";
import "./SetCategoryGrid.scss";

const INVALID_SET_MESSAGE =
  "Choose a set from the suggestions before opening it.";
const DEFAULT_CONDITION: PokeTraceRawCondition = "NEAR_MINT";
const DEFAULT_CARD_SCOPE: SetCardScope = "unique";
const OTHER_SET_ERA = "Other";
const EMPTY_PORTFOLIO_SET_COUNTS: ReadonlyMap<string, number> = new Map();
const EMPTY_PORTFOLIO_REFERENCES: ReadonlyMap<string, PortfolioReference> =
  new Map();

type DemoPortfolioState = {
  status: "loading" | "ready" | "unavailable";
  references: ReadonlyMap<string, PortfolioReference>;
};

type SetDirectoryChronologicalSort = "newest" | "oldest";
type SetDirectorySort =
  SetDirectoryChronologicalSort | "change-high-low" | "change-low-high";
type SetExplorerView =
  | "collection"
  | "overview"
  | "discover"
  | "related"
  | "collecting-notes"
  | "trivia";

function hasGuideContent(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.some(hasGuideContent);
  if (typeof value === "object" && value !== null) {
    return Object.values(value).some(hasGuideContent);
  }
  return value !== null && value !== undefined;
}

function resolveSetExplorerView(
  value: string | null,
  guide: Record<string, unknown> | undefined,
): SetExplorerView {
  if (value === "collection") return "collection";
  if (!guide || Object.keys(guide).length === 0) return "collection";

  if (value === "overview" || value === "discover") return value;
  if (value === "related" && hasGuideContent(guide.related_expansions)) {
    return "related";
  }
  if (value === "collecting-notes" && hasGuideContent(guide.collecting_notes)) {
    return "collecting-notes";
  }
  if (value === "trivia" && hasGuideContent(guide.interesting_trivia)) {
    return "trivia";
  }
  return "collection";
}

const SET_DIRECTORY_SORT_OPTIONS: Array<{
  label: string;
  value: SetDirectorySort;
}> = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "% Change: high–low", value: "change-high-low" },
  { label: "% Change: low–high", value: "change-low-high" },
];

type SetDirectoryOption = PokeTraceSetNameOption & SetDirectoryMetadata;

function enrichSetDirectoryOption(
  option: PokeTraceSetNameOption,
): SetDirectoryOption {
  const metadata = getSetDirectoryMetadata(option.value);
  return metadata ? { ...option, ...metadata } : option;
}

function setDirectoryDetails(option: SetDirectoryOption) {
  return [
    option.releaseYear?.toString(),
    option.cardCount == null
      ? null
      : `${option.cardCount.toLocaleString("en-US")} ${
          option.cardCount === 1 ? "card" : "cards"
        }`,
  ].filter((detail): detail is string => Boolean(detail));
}

function compareSetReleaseYears(
  left: SetDirectoryOption,
  right: SetDirectoryOption,
  sort: SetDirectoryChronologicalSort,
) {
  if (left.releaseYear == null && right.releaseYear == null) {
    return left.label.localeCompare(right.label, "en-US", {
      sensitivity: "base",
    });
  }
  if (left.releaseYear == null) return 1;
  if (right.releaseYear == null) return -1;

  return (
    (sort === "newest"
      ? right.releaseYear - left.releaseYear
      : left.releaseYear - right.releaseYear) ||
    left.label.localeCompare(right.label, "en-US", { sensitivity: "base" })
  );
}

function compareSetDirectoryOptions(
  left: SetDirectoryOption,
  right: SetDirectoryOption,
  sort: SetDirectorySort,
  period: PriceChangePeriod,
) {
  if (sort === "newest" || sort === "oldest") {
    return compareSetReleaseYears(left, right, sort);
  }

  const leftChange = getPokeTraceSetChangePercent(left.setSummary, period);
  const rightChange = getPokeTraceSetChangePercent(right.setSummary, period);
  if (leftChange === null && rightChange !== null) return 1;
  if (leftChange !== null && rightChange === null) return -1;
  if (
    leftChange !== null &&
    rightChange !== null &&
    leftChange !== rightChange
  ) {
    return sort === "change-high-low"
      ? rightChange - leftChange
      : leftChange - rightChange;
  }

  return compareSetReleaseYears(left, right, "newest");
}

function eraReleaseYear(
  options: readonly SetDirectoryOption[],
  sort: SetDirectorySort,
) {
  const releaseYears = options.flatMap(({ releaseYear }) =>
    releaseYear == null ? [] : [releaseYear],
  );
  if (releaseYears.length === 0) return null;
  return sort === "oldest"
    ? Math.min(...releaseYears)
    : Math.max(...releaseYears);
}

function groupSetDirectoryOptions(
  options: readonly SetDirectoryOption[],
  sort: SetDirectorySort,
  period: PriceChangePeriod,
) {
  const optionsByEra = new Map<string, SetDirectoryOption[]>();

  for (const option of options) {
    const era = option.era ?? OTHER_SET_ERA;
    const eraOptions = optionsByEra.get(era);
    if (eraOptions) eraOptions.push(option);
    else optionsByEra.set(era, [option]);
  }

  for (const eraOptions of optionsByEra.values()) {
    eraOptions.sort((left, right) =>
      compareSetDirectoryOptions(left, right, sort, period),
    );
  }

  return [...optionsByEra.entries()].sort(
    ([leftEra, leftOptions], [rightEra, rightOptions]) => {
      if (leftEra === OTHER_SET_ERA) return 1;
      if (rightEra === OTHER_SET_ERA) return -1;

      const leftYear = eraReleaseYear(leftOptions, sort);
      const rightYear = eraReleaseYear(rightOptions, sort);
      if (leftYear == null && rightYear == null) {
        return leftEra.localeCompare(rightEra, "en-US", {
          sensitivity: "base",
        });
      }
      if (leftYear == null) return 1;
      if (rightYear == null) return -1;

      return (
        (sort === "oldest" ? leftYear - rightYear : rightYear - leftYear) ||
        leftEra.localeCompare(rightEra, "en-US", { sensitivity: "base" })
      );
    },
  );
}

type SetDirectoryCardProps = {
  active: boolean;
  disabled: boolean;
  onOpen: (setName: string) => void;
  option: SetDirectoryOption;
  portfolioSingles?: number;
  heatMapEnabled: boolean;
  period: PriceChangePeriod;
};

function SetDirectoryCard({
  active,
  disabled,
  onOpen,
  option,
  portfolioSingles,
  heatMapEnabled,
  period,
}: SetDirectoryCardProps) {
  const details = setDirectoryDetails(option);
  const changeDescriptionId = useId();
  const changePercent = getPokeTraceSetChangePercent(option.setSummary, period);
  const heatMapPercent =
    changePercent == null || !Number.isFinite(changePercent)
      ? 0
      : changePercent;
  const heatMapColor =
    heatMapPercent > 0
      ? "var(--custom-color-green)"
      : heatMapPercent < 0
        ? "var(--custom-color-red)"
        : "var(--font-color-muted)";
  const heatMapStrength =
    heatMapPercent === 0
      ? 2
      : 7 + Math.pow(Math.min(Math.abs(heatMapPercent), 30) / 30, 1.5) * 41;
  const changeTitle = option.setSummary
    ? `${formatPriceChangePeriodLong(period)} Near Mint set value change as of ${formatDateStamp(option.setSummary.asOf)}`
    : null;
  const savedSingles = portfolioSingles ?? 0;
  const inPortfolio = savedSingles > 0;
  const completionPercent =
    option.cardCount != null &&
    Number.isFinite(option.cardCount) &&
    option.cardCount > 0
      ? Math.min((savedSingles / option.cardCount) * 100, 100)
      : null;
  const progressWidth =
    completionPercent == null ? null : Math.max(completionPercent, 2);
  const progressLabel =
    completionPercent == null
      ? null
      : completionPercent < 1
        ? "1%"
        : `${Math.round(completionPercent)}%`;
  const className = [
    "set-category-grid__set-card",
    "ui-render-fade",
    heatMapEnabled && "is-heat-map-enabled",
    heatMapEnabled && heatMapPercent === 0 && "is-heat-map-neutral",
    active && "is-active",
    inPortfolio && "is-in-portfolio",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      aria-current={active ? "true" : undefined}
      aria-describedby={
        changePercent != null && changeTitle != null
          ? changeDescriptionId
          : undefined
      }
      aria-label={
        inPortfolio
          ? `Open ${option.label}, ${savedSingles} singles in your portfolio${
              progressLabel == null ? "" : `, ${progressLabel} complete`
            }`
          : `Open ${option.label}`
      }
      className={className}
      disabled={disabled}
      onClick={() => onOpen(option.value)}
      style={
        heatMapEnabled
          ? ({
              "--set-heat-map-color": heatMapColor,
              "--set-heat-map-strength": `${heatMapStrength}%`,
            } as CSSProperties)
          : undefined
      }
      type="button"
    >
      <span className="set-category-grid__set-card-content">
        <span className="set-category-grid__set-name" title={option.label}>
          {option.label}
        </span>
        {details.length > 0 && (
          <span
            className="set-category-grid__set-metadata"
            title={details.join(" · ")}
          >
            {details.join(" · ")}
          </span>
        )}
        {changePercent != null && changeTitle != null && (
          <>
            <PriceChange
              animate
              className="set-category-grid__set-change"
              key={period}
              percent={changePercent}
              period={period}
              title={changeTitle}
            />
            <span
              className="set-category-grid__visually-hidden"
              id={changeDescriptionId}
            >
              {formatPriceChangeAccessibleLabel(changePercent, changeTitle)}
            </span>
          </>
        )}
      </span>
      {inPortfolio && completionPercent != null && progressWidth != null && (
        <span className="set-category-grid__portfolio-progress">
          <span
            aria-hidden="true"
            className="set-category-grid__portfolio-track"
          >
            <span
              className="set-category-grid__portfolio-fill"
              style={{ width: `${progressWidth}%` }}
            />
          </span>
          <span className="set-category-grid__portfolio-percent">
            {progressLabel}
          </span>
        </span>
      )}
    </button>
  );
}

type SetDirectoryGroupProps = {
  activeSetName: string | null;
  disabled: boolean;
  era: string;
  hideHeader?: boolean;
  onOpen: (setName: string) => void;
  options: SetDirectoryOption[];
  portfolioSinglesBySet: ReadonlyMap<string, number>;
  heatMapEnabled: boolean;
  period: PriceChangePeriod;
};

function SetDirectoryGroup({
  activeSetName,
  disabled,
  era,
  hideHeader = false,
  onOpen,
  options,
  portfolioSinglesBySet,
  heatMapEnabled,
  period,
}: SetDirectoryGroupProps) {
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <section
      className="set-category-grid__era-group ui-scroll-reveal"
      ref={revealRef}
    >
      {!hideHeader && (
        <header className="set-category-grid__era-header">
          <h3>{era}</h3>
          <span>
            {options.length.toLocaleString("en-US")}{" "}
            {options.length === 1 ? "set" : "sets"}
          </span>
        </header>
      )}
      <div className="set-category-grid__set-list">
        {options.map((option) => (
          <SetDirectoryCard
            active={activeSetName === option.value}
            disabled={disabled}
            key={option.value}
            onOpen={onOpen}
            option={option}
            portfolioSingles={portfolioSinglesBySet.get(
              normalizePortfolioSetName(option.value),
            )}
            heatMapEnabled={heatMapEnabled}
            period={period}
          />
        ))}
      </div>
    </section>
  );
}

function cardMatchesFilter(card: PokemonCard, filter: string) {
  const terms = filter
    .trim()
    .toLocaleLowerCase("en-US")
    .split(/\s+/)
    .filter(Boolean);
  if (terms.length === 0) return true;

  const searchableText = [
    card.name,
    card.set.name,
    card.number,
    card.rarity,
    card.pokeTrace.variant,
    ...(card.pokeTrace.variants?.map(({ name }) => name) ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase("en-US");

  return terms.every((term) => searchableText.includes(term));
}

export function SetCategoryGrid() {
  const validationId = useId();
  const authContext = useContext(AuthContext);
  const authUser = authContext?.user ?? null;
  const authLoading = authContext?.loading ?? false;
  const authUid = authUser?.uid ?? null;
  const portfolioCache = useContext(PortfolioContext);
  const authenticatedPortfolioReferences =
    portfolioCache?.portfolioReferences ?? EMPTY_PORTFOLIO_REFERENCES;
  const portfolioReferencesError =
    portfolioCache?.portfolioReferencesError ?? null;
  const loadingPortfolioReferences =
    portfolioCache?.loadingPortfolioReferences ?? false;
  const hasAuthContext = authContext !== null;
  const hasPortfolioContext = portfolioCache !== null;
  const [demoPortfolioState, setDemoPortfolioState] =
    useState<DemoPortfolioState>({
      status: "loading",
      references: EMPTY_PORTFOLIO_REFERENCES,
    });
  useEffect(() => {
    if (authLoading || authUid || !hasAuthContext || !hasPortfolioContext) {
      return;
    }

    const controller = new AbortController();
    // Show the fetch state immediately, including when refreshing after sign-out.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- The overview must show loading during each portfolio fetch.
    setDemoPortfolioState({
      status: "loading",
      references: EMPTY_PORTFOLIO_REFERENCES,
    });
    void getDemoPortfolio("collection", controller.signal)
      .then(({ entries }) => {
        if (controller.signal.aborted) return;
        const references = new Map<string, PortfolioReference>();
        for (const entry of entries) {
          if (entry?.type !== "single" || typeof entry.id !== "string") {
            continue;
          }
          references.set(`single:${entry.id}`, entry);
        }
        setDemoPortfolioState({ status: "ready", references });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        logClientError("Failed to load demo portfolio for Set Explorer", error);
        setDemoPortfolioState({
          status: "unavailable",
          references: EMPTY_PORTFOLIO_REFERENCES,
        });
      });

    return () => controller.abort();
  }, [authLoading, authUid, hasAuthContext, hasPortfolioContext]);
  const portfolioReferences = authUid
    ? authenticatedPortfolioReferences
    : hasAuthContext && hasPortfolioContext
      ? demoPortfolioState.references
      : EMPTY_PORTFOLIO_REFERENCES;
  const setNameOptions = usePokeTraceSetNameOptions();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedSetParameter = searchParams.get("set")?.trim() ?? "";
  const requestControllerRef = useRef<AbortController | null>(null);
  const sortRequestIdRef = useRef(0);
  const resultsRef = useRef<HTMLDivElement>(null);
  const pendingScrollSetNameRef = useRef<string | null>(null);
  const cardFilterInputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState(requestedSetParameter);
  const [eraFilter, setEraFilter] = useState("");
  const [directorySort, setDirectorySort] =
    useState<SetDirectorySort>("newest");
  const [directoryChangePeriod, setDirectoryChangePeriod] =
    useState<PriceChangePeriod>("7d");
  const [onlyPortfolioSets, setOnlyPortfolioSets] = useState(false);
  const [heatMapEnabled, setHeatMapEnabled] = useState(false);
  const [failedPortfolioFeatureKey, setFailedPortfolioFeatureKey] = useState<
    string | null
  >(null);
  const [selectedSetName, setSelectedSetName] = useState<string | null>(null);
  const [activeSetName, setActiveSetName] = useState<string | null>(null);
  const [cards, setCards] = useState<PokemonCard[]>([]);
  const [cardScope, setCardScope] = useState<SetCardScope>(DEFAULT_CARD_SCOPE);
  const [changePeriod, setChangePeriod] = useState<PriceChangePeriod>("7d");
  const [appliedCardScope, setAppliedCardScope] =
    useState<SetCardScope>(DEFAULT_CARD_SCOPE);
  const [isScopePending, startScopeTransition] = useTransition();
  const [salesLeaders, setSalesLeaders] =
    useState<PokeTraceSetSalesLeaders | null>(null);
  const [cardFilter, setCardFilter] = useState("");
  const [highlightMyCards, setHighlightMyCards] = useState(false);
  const [rarity, setRarity] = useState("");
  const [sort, setSort] = useState<PokeTraceCardSort>(
    POKETRACE_DEFAULT_CARD_SORT,
  );
  const [isSorting, setIsSorting] = useState(false);
  const [visibleCount, setVisibleCount] = useState(POKETRACE_SEARCH_PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const {
    available: gradingAvailable,
    active: gradingActive,
    setEnabled: setGradingEnabled,
    multiplier: gradingMultiplier,
  } = useGradingOpportunityFilter(!loading && cards.length > 0);

  useEffect(
    () => () => {
      sortRequestIdRef.current += 1;
      const controller = requestControllerRef.current;
      requestControllerRef.current = null;
      controller?.abort();
    },
    [],
  );

  const isUpdatingResults = isSorting || isScopePending;
  const scopedCards = useMemo(
    () => (appliedCardScope === "unique" ? selectUniqueSetCards(cards) : cards),
    [appliedCardScope, cards],
  );
  const hasOwnedCardsInSet = useMemo(
    () =>
      cards.some((card) =>
        portfolioReferences.has(portfolioReferenceKey("single", card.id)),
      ),
    [cards, portfolioReferences],
  );
  const ownedNumberedCardCount = useMemo(() => {
    const ownedNumbers = new Set<string>();
    for (const card of cards) {
      const number = card.number?.trim().toLocaleLowerCase("en-US");
      if (
        number &&
        portfolioReferences.has(portfolioReferenceKey("single", card.id))
      ) {
        ownedNumbers.add(number);
      }
    }
    return ownedNumbers.size;
  }, [cards, portfolioReferences]);
  const filteredCards = useMemo(
    () =>
      scopedCards.filter(
        (card) =>
          cardMatchesFilter(card, cardFilter) &&
          (!rarity || card.rarity?.trim() === rarity) &&
          (!gradingActive || gradingMultiplier(card) !== null),
      ),
    [cardFilter, scopedCards, rarity, gradingActive, gradingMultiplier],
  );
  const sortedCards = useMemo(
    () =>
      sortPokeTraceCards(filteredCards, sort, {
        condition: DEFAULT_CONDITION,
        getPriceChangeDisplayContext: (card) => {
          const comparisonPrice =
            card.pokeTrace.marketPriceSnapshots?.[changePeriod];
          return {
            comparisonPeriod: changePeriod,
            comparisonPriceSnapshot:
              typeof comparisonPrice === "number"
                ? { marketPrice: comparisonPrice }
                : null,
          };
        },
      }),
    [changePeriod, filteredCards, sort],
  );
  const overview = useMemo(
    () =>
      buildSetExplorerOverview(scopedCards, salesLeaders, cards, changePeriod),
    [cards, changePeriod, salesLeaders, scopedCards],
  );
  const visibleCards = sortedCards.slice(0, visibleCount);
  const normalizedSetFilter = inputValue.trim().toLocaleLowerCase("en-US");
  const setDirectoryOptions = useMemo(
    () => setNameOptions.map(enrichSetDirectoryOption),
    [setNameOptions],
  );
  const hasDirectoryPeriodSummaries =
    setDirectoryOptions.length > 0 &&
    setDirectoryOptions.every(
      ({ setSummary }) =>
        setSummary != null &&
        setSummary.oneDayChangePercent !== undefined &&
        setSummary.thirtyDayChangePercent !== undefined,
    );
  const portfolioMetrics = useMemo(() => {
    try {
      return buildPortfolioSetMetrics(
        [...portfolioReferences.values()],
        setDirectoryOptions.map(({ value }) => value),
      );
    } catch (error) {
      logClientError("Failed to map portfolio singles to sets", error);
      return {
        singlesCount: [...portfolioReferences.values()].filter(
          (reference) => reference?.type === "single",
        ).length,
        setsCount: null,
        countsBySet: EMPTY_PORTFOLIO_SET_COUNTS,
        mappingAvailable: false,
      };
    }
  }, [portfolioReferences, setDirectoryOptions]);
  const portfolioFeatureResetKey = useMemo(() => {
    const portfolioSignature = [...portfolioReferences.values()]
      .filter(({ type }) => type === "single")
      .map(({ id, setName }) => `${id}\u0000${setName ?? ""}`)
      .sort()
      .join("\u0001");
    const directorySignature = setDirectoryOptions
      .map(({ value }) => value)
      .join("\u0001");
    return [authUid ?? "guest", portfolioSignature, directorySignature].join(
      "\u0002",
    );
  }, [authUid, portfolioReferences, setDirectoryOptions]);
  const portfolioOverviewStatus = authLoading
    ? "loading"
    : authUid
      ? loadingPortfolioReferences
        ? "loading"
        : portfolioReferencesError
          ? "unavailable"
          : "ready"
      : hasAuthContext && hasPortfolioContext
        ? demoPortfolioState.status
        : "guest";
  const portfolioMappingAvailable =
    portfolioOverviewStatus === "ready" &&
    portfolioMetrics.mappingAvailable &&
    failedPortfolioFeatureKey !== portfolioFeatureResetKey;
  const portfolioSinglesBySet = portfolioMappingAvailable
    ? portfolioMetrics.countsBySet
    : EMPTY_PORTFOLIO_SET_COUNTS;
  const showOnlyPortfolioSets = onlyPortfolioSets && portfolioMappingAvailable;
  const handlePortfolioFeatureFailure = useCallback(() => {
    setFailedPortfolioFeatureKey(portfolioFeatureResetKey);
    setOnlyPortfolioSets(false);
    setHighlightMyCards(false);
  }, [portfolioFeatureResetKey]);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!portfolioMappingAvailable && onlyPortfolioSets) {
      setOnlyPortfolioSets(false);
    }
  }, [onlyPortfolioSets, portfolioMappingAvailable]);

  useEffect(() => {
    if (!hasOwnedCardsInSet && highlightMyCards) {
      setHighlightMyCards(false);
    }
  }, [hasOwnedCardsInSet, highlightMyCards]);
  /* eslint-enable react-hooks/set-state-in-effect */
  const requestedSetName = useMemo(() => {
    if (!requestedSetParameter) return null;
    return (
      setNameOptions.find(
        (option) =>
          option.value.localeCompare(requestedSetParameter, "en-US", {
            sensitivity: "base",
          }) === 0,
      )?.value ?? null
    );
  }, [requestedSetParameter, setNameOptions]);
  const activeSetCollectorGuide =
    activeSetName && activeSetName === requestedSetName
      ? getSetDirectoryMetadata(activeSetName)?.collector_guide
      : undefined;
  const validActiveSetCollectorGuide = isValidCollectorGuide(
    activeSetCollectorGuide,
  )
    ? activeSetCollectorGuide
    : undefined;
  const hasActiveSetCollectorGuide = validActiveSetCollectorGuide != null;
  const shouldShowSetExplorerOverview =
    !loading &&
    Boolean(activeSetName) &&
    (cards.length > 0 || hasActiveSetCollectorGuide);
  const requestedTabParameter = searchParams.get("tab");
  const setExplorerView = resolveSetExplorerView(
    requestedTabParameter,
    validActiveSetCollectorGuide,
  );
  const shouldShowSetCardGrid =
    setExplorerView === "collection" || !hasActiveSetCollectorGuide;
  const highlightedSetName = loading
    ? (requestedSetName ?? activeSetName)
    : activeSetName;
  const setEraOptions = useMemo(
    () => [
      { label: "All Eras", value: "" },
      ...groupSetDirectoryOptions(
        setDirectoryOptions,
        directorySort,
        directoryChangePeriod,
      ).map(([era]) => ({
        label: era,
        value: era,
      })),
    ],
    [directoryChangePeriod, directorySort, setDirectoryOptions],
  );
  const filteredSetOptions = useMemo(
    () =>
      setDirectoryOptions.filter((option) => {
        const era = option.era ?? OTHER_SET_ERA;
        return (
          (!showOnlyPortfolioSets ||
            portfolioSinglesBySet.has(
              normalizePortfolioSetName(option.value),
            )) &&
          (!normalizedSetFilter ||
            option.label
              .toLocaleLowerCase("en-US")
              .includes(normalizedSetFilter)) &&
          (!eraFilter || era === eraFilter)
        );
      }),
    [
      eraFilter,
      normalizedSetFilter,
      portfolioSinglesBySet,
      setDirectoryOptions,
      showOnlyPortfolioSets,
    ],
  );
  const groupedSetOptions = useMemo(
    () =>
      directorySort === "change-high-low" || directorySort === "change-low-high"
        ? [
            [
              "All sets",
              [...filteredSetOptions].sort((left, right) =>
                compareSetDirectoryOptions(
                  left,
                  right,
                  directorySort,
                  directoryChangePeriod,
                ),
              ),
            ] as [string, SetDirectoryOption[]],
          ]
        : groupSetDirectoryOptions(
            filteredSetOptions,
            directorySort,
            directoryChangePeriod,
          ),
    [directoryChangePeriod, directorySort, filteredSetOptions],
  );
  const weeklyCategories = useMemo(() => {
    if (inputValue || eraFilter || directorySort !== "newest") return [];
    const rankings = selectWeeklyMovers(
      setDirectoryOptions,
      directoryChangePeriod,
    );
    if (!rankings) return [];
    const options = [
      ...new Set([...rankings.gainers, ...rankings.losers]),
    ].filter(
      ({ value }) =>
        !showOnlyPortfolioSets ||
        portfolioSinglesBySet.has(normalizePortfolioSetName(value)),
    );
    if (options.length === 0) return [];
    return [
      {
        title: "Gainers & Losers",
        options,
      },
    ];
  }, [
    directorySort,
    directoryChangePeriod,
    eraFilter,
    inputValue,
    portfolioSinglesBySet,
    setDirectoryOptions,
    showOnlyPortfolioSets,
  ]);

  const openSet = useCallback(async (setName: string) => {
    setHighlightMyCards(false);
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    sortRequestIdRef.current += 1;
    setIsSorting(false);
    setInvalid(false);
    setError(null);
    setRarity("");
    setCardScope(DEFAULT_CARD_SCOPE);
    setAppliedCardScope(DEFAULT_CARD_SCOPE);

    const cached = loadPokeTraceSetFromSession(setName);
    if (cached) {
      setCards(cached.cards);
      setSalesLeaders(cached.salesLeaders);
      setActiveSetName(setName);
      setCardFilter("");
      setSort(POKETRACE_DEFAULT_CARD_SORT);
      setVisibleCount(POKETRACE_SEARCH_PAGE_SIZE);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    requestControllerRef.current = controller;
    setLoading(true);

    try {
      const result = await loadPokeTraceSet(setName, controller.signal);
      if (controller.signal.aborted) return;
      savePokeTraceSetToSession(setName, result);
      setCards(result.cards);
      setSalesLeaders(result.salesLeaders);
      setActiveSetName(setName);
      setCardFilter("");
      setSort(POKETRACE_DEFAULT_CARD_SORT);
      setVisibleCount(POKETRACE_SEARCH_PAGE_SIZE);
    } catch (requestError) {
      if (controller.signal.aborted || isAbortError(requestError)) return;
      logClientError("Failed to open PokeTrace set", requestError);
      setCards([]);
      setSalesLeaders(null);
      setActiveSetName(null);
      setError("This set is temporarily unavailable. Please try again.");
    } finally {
      if (requestControllerRef.current === controller) {
        requestControllerRef.current = null;
        setLoading(false);
      }
    }
  }, []);

  // The URL is the durable source of the opened set, so browser navigation must
  // deliberately synchronize the local request and presentation state.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!requestedSetParameter || !requestedSetName) {
      if (!requestedSetParameter) {
        setInputValue("");
        setSelectedSetName(null);
        setInvalid(false);
      }
      requestControllerRef.current?.abort();
      requestControllerRef.current = null;
      setActiveSetName(null);
      setCards([]);
      setSalesLeaders(null);
      setError(null);
      setLoading(false);
      return;
    }

    setInputValue(requestedSetName);
    setSelectedSetName(requestedSetName);
    setInvalid(false);
    pendingScrollSetNameRef.current = requestedSetName;
    void openSet(requestedSetName);
  }, [openSet, requestedSetName, requestedSetParameter]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (
      !requestedSetName ||
      requestedSetName !== activeSetName ||
      loading ||
      requestedTabParameter === null ||
      setExplorerView !== "collection"
    ) {
      return;
    }

    const nextSearchParams = new URLSearchParams(searchParams);
    nextSearchParams.delete("tab");
    setSearchParams(nextSearchParams, { replace: true });
  }, [
    activeSetName,
    loading,
    requestedSetName,
    requestedTabParameter,
    searchParams,
    setExplorerView,
    setSearchParams,
  ]);

  useEffect(() => {
    const pendingSetName = pendingScrollSetNameRef.current;
    if (!pendingSetName || loading || activeSetName !== pendingSetName) return;

    pendingScrollSetNameRef.current = null;
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [activeSetName, loading]);

  function requestSetOpen(setName: string) {
    const currentSetParameter = searchParams.get("set")?.trim() ?? "";
    if (
      currentSetParameter.localeCompare(setName, "en-US", {
        sensitivity: "base",
      }) === 0
    ) {
      if (activeSetName !== setName) void openSet(setName);
      return;
    }

    const nextSearchParams = new URLSearchParams(searchParams);
    nextSearchParams.set("set", setName);
    nextSearchParams.delete("tab");
    setSearchParams(nextSearchParams);
  }

  function handleSetExplorerViewChange(nextView: SetExplorerView) {
    const nextSearchParams = new URLSearchParams(searchParams);
    if (nextView === "collection") {
      nextSearchParams.delete("tab");
    } else {
      nextSearchParams.set("tab", nextView);
    }
    if (nextSearchParams.toString() !== searchParams.toString()) {
      setSearchParams(nextSearchParams);
    }
  }

  function openSelectedSet() {
    if (!selectedSetName || inputValue !== selectedSetName) {
      setInvalid(true);
      return;
    }

    requestSetOpen(selectedSetName);
  }

  function openSetFromDirectory(setName: string) {
    setInputValue(setName);
    setSelectedSetName(setName);
    setInvalid(false);

    const currentSetParameter = searchParams.get("set")?.trim() ?? "";
    if (
      activeSetName === setName &&
      currentSetParameter.localeCompare(setName, "en-US", {
        sensitivity: "base",
      }) === 0
    ) {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    pendingScrollSetNameRef.current = setName;
    requestSetOpen(setName);
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    openSelectedSet();
  }

  function handleCardScopeChange(nextScope: SetCardScope) {
    if (nextScope === cardScope || isUpdatingResults) return;
    setGradingEnabled(false);
    setCardScope(nextScope);
    startScopeTransition(() => {
      setAppliedCardScope(nextScope);
      setVisibleCount(POKETRACE_SEARCH_PAGE_SIZE);
    });
  }

  async function handleSortChange(nextSort: PokeTraceCardSort) {
    if (nextSort === sort || isUpdatingResults) return;
    const requestId = ++sortRequestIdRef.current;
    setIsSorting(true);
    try {
      await waitForUiPaint();
      if (requestId !== sortRequestIdRef.current) return;
      setSort(nextSort);
      setVisibleCount(POKETRACE_SEARCH_PAGE_SIZE);
    } finally {
      if (requestId === sortRequestIdRef.current) {
        setIsSorting(false);
      }
    }
  }

  function cancelPendingRequest() {
    pendingScrollSetNameRef.current = null;
    sortRequestIdRef.current += 1;
    const controller = requestControllerRef.current;
    requestControllerRef.current = null;
    controller?.abort();
    setLoading(false);
    setIsSorting(false);
  }

  function resetSetFilter() {
    cancelPendingRequest();
    setInputValue("");
    setSelectedSetName(null);
    setInvalid(false);
    if (searchParams.has("set") || searchParams.has("tab")) {
      const nextSearchParams = new URLSearchParams(searchParams);
      nextSearchParams.delete("set");
      nextSearchParams.delete("tab");
      setSearchParams(nextSearchParams);
    }
  }

  const setPicker = (
    <div className="set-category-grid__picker">
      <AutosuggestCombobox
        ariaLabel="Set name"
        className={`set-category-grid__combobox${invalid ? " is-invalid" : ""}`}
        clearLabel="Clear set filter"
        inputAriaDescribedBy={invalid ? validationId : undefined}
        inputAriaInvalid={invalid}
        menuLabel="Set name suggestions"
        onClear={resetSetFilter}
        onInputChange={(value) => {
          if (!value) {
            resetSetFilter();
            return;
          }
          cancelPendingRequest();
          setInputValue(value);
          setSelectedSetName(null);
          setInvalid(false);
          if (
            directorySort === "change-high-low" ||
            directorySort === "change-low-high"
          ) {
            setDirectorySort("newest");
          }
        }}
        onKeyDown={handleInputKeyDown}
        onSelect={openSetFromDirectory}
        options={setNameOptions}
        placeholder="Set"
        value={inputValue}
      />
      <span className="set-category-grid__visually-hidden" id={validationId}>
        {INVALID_SET_MESSAGE}
      </span>
    </div>
  );

  const eraSelector = (
    <div className="set-category-grid__directory-select">
      <SelectDropdown
        ariaLabel="Filter sets by era"
        className="set-category-grid__era-select"
        onChange={(era) => {
          setEraFilter(era);
          if (
            era &&
            (directorySort === "change-high-low" ||
              directorySort === "change-low-high")
          ) {
            setDirectorySort("newest");
          }
        }}
        options={setEraOptions}
        value={eraFilter}
      />
    </div>
  );

  const directorySortSelector = (
    <div className="set-category-grid__directory-select set-category-grid__directory-select--sort">
      <SelectDropdown
        ariaLabel="Sort set directory"
        className="set-category-grid__directory-sort"
        onChange={(sort) => {
          setDirectorySort(sort);
          if (sort === "change-high-low" || sort === "change-low-high") {
            setEraFilter("");
            resetSetFilter();
          }
        }}
        options={SET_DIRECTORY_SORT_OPTIONS}
        value={directorySort}
      />
    </div>
  );

  function handleCardFilterChange(value: string) {
    setCardFilter(value);
    setVisibleCount(POKETRACE_SEARCH_PAGE_SIZE);
  }

  function handleFeaturedFilter(value: string) {
    setRarity("");
    handleCardFilterChange(value);
    requestAnimationFrame(() => {
      cardFilterInputRef.current?.focus();
    });
  }

  const resultControls = (
    <div
      aria-label="Set card controls"
      className="set-category-grid__result-controls ui-render-fade"
      role="group"
    >
      <FilterInput
        ref={cardFilterInputRef}
        ariaLabel="Filter set cards"
        className="set-category-grid__card-filter"
        clearLabel="Clear card filter"
        onChange={handleCardFilterChange}
        placeholder="Search the collection"
        value={cardFilter}
      />
      <div className="set-category-grid__result-control-group">
        {hasOwnedCardsInSet && (
          <label className="app-checkbox-label set-category-grid__portfolio-filter">
            <input
              checked={highlightMyCards}
              className="app-checkbox"
              onChange={(event) => setHighlightMyCards(event.target.checked)}
              type="checkbox"
            />
            <span>Highlight collected</span>
          </label>
        )}
        {gradingAvailable && (
          <GradingOpportunityFilter
            checked={gradingActive}
            count={
              scopedCards.filter(
                (card) =>
                  (!rarity || card.rarity?.trim() === rarity) &&
                  gradingMultiplier(card) !== null,
              ).length
            }
            onChange={(checked) => {
              setGradingEnabled(checked);
              setVisibleCount(POKETRACE_SEARCH_PAGE_SIZE);
            }}
          />
        )}
        <RarityFilter
          rarities={cards.map((card) => card.rarity)}
          value={rarity}
          onChange={(value) => {
            setRarity(value);
            setVisibleCount(POKETRACE_SEARCH_PAGE_SIZE);
          }}
        />
        <div className="set-category-grid__sort-control">
          <PokeTraceSortDropdown
            ariaLabel="Sort set cards"
            className="set-category-grid__sort"
            includeChange
            onChange={handleSortChange}
            value={sort}
          />
        </div>
        <PriceChangePeriodSelector
          className="set-category-grid__timeframe"
          disabled={isUpdatingResults}
          onChange={setChangePeriod}
          value={changePeriod}
        />
      </div>
    </div>
  );

  const remainingCardCount = Math.max(sortedCards.length - visibleCount, 0);
  const footer =
    remainingCardCount > 0 ? (
      <button
        className="set-category-grid__more"
        onClick={() =>
          setVisibleCount((current) =>
            Math.min(current + POKETRACE_SEARCH_PAGE_SIZE, sortedCards.length),
          )
        }
        type="button"
      >
        Show more
        <ChevronDown aria-hidden="true" />
      </button>
    ) : null;

  return (
    <section className="set-category-grid ui-render-fade">
      <header className="set-category-grid__explorer">
        <h1>Set explorer</h1>
      </header>

      <div className="set-category-grid__discovery">
        <div className="set-category-grid__filters">
          <div className="set-category-grid__header-tools">
            <SetPortfolioOverview
              key={portfolioFeatureResetKey}
              mappingAvailable={portfolioMappingAvailable}
              onFailure={handlePortfolioFeatureFailure}
              onOnlyPortfolioSetsChange={setOnlyPortfolioSets}
              onlyPortfolioSets={showOnlyPortfolioSets}
              portfolioTitle={
                authUid || portfolioOverviewStatus === "loading"
                  ? "My portfolio"
                  : "Demo portfolio"
              }
              setsCount={
                portfolioOverviewStatus === "ready"
                  ? portfolioMetrics.setsCount
                  : null
              }
              singlesCount={
                portfolioOverviewStatus === "ready"
                  ? portfolioMetrics.singlesCount
                  : null
              }
              status={portfolioOverviewStatus}
            />
          </div>
          <div className="set-category-grid__filters-controls">
            <div className="set-category-grid__center-controls">
              {setPicker}
              {eraSelector}
            </div>
            <div className="set-category-grid__right-controls">
              <label className="app-checkbox-label set-category-grid__heat-map-toggle">
                <input
                  checked={heatMapEnabled}
                  className="app-checkbox"
                  onChange={(event) => setHeatMapEnabled(event.target.checked)}
                  type="checkbox"
                />
                <span>Heat map</span>
              </label>
              {hasDirectoryPeriodSummaries && (
                <PriceChangePeriodSelector
                  ariaLabel="Set directory price change period"
                  className="set-category-grid__directory-period"
                  onChange={setDirectoryChangePeriod}
                  value={directoryChangePeriod}
                />
              )}
              {directorySortSelector}
            </div>
          </div>
        </div>

        <section
          aria-label="Browse sets"
          className="set-category-grid__set-directory ui-render-fade"
          key={showOnlyPortfolioSets ? "portfolio-only" : "all-sets"}
        >
          {filteredSetOptions.length > 0 ? (
            <div
              className="set-category-grid__era-list ui-render-fade"
              key={`${directoryChangePeriod}:${normalizedSetFilter}`}
            >
              {weeklyCategories.map(({ title, options }) => (
                <SetDirectoryGroup
                  key={title}
                  activeSetName={highlightedSetName}
                  disabled={loading}
                  era={title}
                  onOpen={openSetFromDirectory}
                  options={options}
                  portfolioSinglesBySet={portfolioSinglesBySet}
                  heatMapEnabled={heatMapEnabled}
                  period={directoryChangePeriod}
                />
              ))}
              {groupedSetOptions.map(([era, options]) => (
                <SetDirectoryGroup
                  activeSetName={highlightedSetName}
                  disabled={loading}
                  era={era}
                  hideHeader={
                    directorySort === "change-high-low" ||
                    directorySort === "change-low-high"
                  }
                  key={era}
                  onOpen={openSetFromDirectory}
                  options={options}
                  portfolioSinglesBySet={portfolioSinglesBySet}
                  heatMapEnabled={heatMapEnabled}
                  period={directoryChangePeriod}
                />
              ))}
            </div>
          ) : (
            <p
              className="set-category-grid__directory-empty ui-render-fade"
              key={normalizedSetFilter}
            >
              No sets match the current filters.
            </p>
          )}
        </section>
      </div>

      {(loading || error || activeSetName) && (
        <div className="set-category-grid__results" ref={resultsRef}>
          {(shouldShowSetExplorerOverview || shouldShowSetCardGrid) && (
            <SetExplorerOverview
              activeSetName={activeSetName}
              cardScope={cardScope}
              collectorGuide={validActiveSetCollectorGuide}
              controls={resultControls}
              onViewModeChange={handleSetExplorerViewChange}
              progressPanel={null}
              onCardScopeChange={handleCardScopeChange}
              onFilter={handleFeaturedFilter}
              overview={overview}
              showOverview={shouldShowSetExplorerOverview}
              viewMode={setExplorerView}
              updating={isScopePending}
            >
              {shouldShowSetCardGrid && (
                <CardCategoryGrid
                  allowGradingFilter={false}
                  replayKey={`${gradingActive ? "grading" : "all"}:${sortedCards
                    .map((card) => card.id)
                    .join(",")}`}
                  emptyMessage={
                    gradingActive
                      ? "No cards match the grading criteria in this set."
                      : activeSetName
                        ? cardFilter.trim()
                          ? "No cards match this filter."
                          : `No cards were found in ${activeSetName}.`
                        : null
                  }
                  error={error}
                  footer={footer}
                  items={visibleCards.map((card) => {
                    const price = resolvePokeTraceCardPrice(
                      card,
                      DEFAULT_CONDITION,
                    );
                    const comparisonPrice =
                      card.pokeTrace.marketPriceSnapshots?.[changePeriod];
                    const changePercent = calculateDisplayedPriceChangePercent(
                      price?.price ?? null,
                      comparisonPrice,
                    );
                    const conditionLabel =
                      POKETRACE_RAW_CONDITION_LABELS[DEFAULT_CONDITION];
                    return {
                      card,
                      dimmed:
                        highlightMyCards &&
                        hasOwnedCardsInSet &&
                        !portfolioReferences.has(
                          portfolioReferenceKey("single", card.id),
                        ),
                      savedBorderOverride: authUid
                        ? undefined
                        : portfolioReferences.has(
                            portfolioReferenceKey("single", card.id),
                          ),
                      badge: gradingActive ? (
                        <GradingOpportunityBadge
                          multiplier={gradingMultiplier(card)!}
                        />
                      ) : undefined,
                      marketDisplay: {
                        condition: DEFAULT_CONDITION,
                        changeLabel: `${formatPriceChangePeriodLong(changePeriod)} TCGplayer ${conditionLabel} change`,
                        changePeriod,
                        ...(changePercent != null && { changePercent }),
                        price: price?.price,
                        priceLabel: `TCGplayer ${conditionLabel} market price`,
                        primaryText: price ? undefined : "—",
                        source: "tcgplayer",
                      },
                    };
                  })}
                  loading={loading}
                  revealOnScroll
                  sorting={isUpdatingResults}
                />
              )}
            </SetExplorerOverview>
          )}
        </div>
      )}
    </section>
  );
}
