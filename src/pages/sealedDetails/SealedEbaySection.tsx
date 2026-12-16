import { useMarketplaceRateLimit } from "../../hooks/useMarketplaceRateLimit";
import { MARKETPLACE_RATE_LIMIT_MESSAGE } from "../../../shared/marketplaceSearch";
import type {
  MarketplaceSide,
  MarketplaceStatus,
} from "../../../shared/marketplaceSearch";
import {
  isSealedEbayListingsResponse,
  SEALED_EBAY_POKEMON_TITLE_FILTER_SET,
  type SealedEbayMode,
  type SealedEbayListingsResponse,
} from "../../../shared/sealedMarketplace";
import type { EbayCredits } from "../../../shared/ebayCredits";
import { readEbaySearchStream } from "../../ebay/ebaySearchStream";
import { useAuth } from "../../context/authContextValue";
import { useEbayCredits } from "../../ebay/useEbayCredits";
import { useAbortableRequest } from "../../hooks/useAbortableRequest";
import { authenticatedFetch } from "../../utils/authenticatedFetch";
import { parseEbayCredits } from "../../ebay/ebayCreditsApi";
import {
  getVisibleEbayCompResults,
  type EbayCompResult,
} from "../../utils/ebayComps";
import { CardFeatureHeader } from "../pokemonDetails/components/CardFeatureHeader";
import { CardFeatureAuthActions } from "../pokemonDetails/components/CardFeatureAuthActions";
import { ClearFiltersButton } from "../../components/clearFiltersButton/ClearFiltersButton";
import { RadioButtonGroup } from "../../components/radioButtonGroup/RadioButtonGroup";
import {
  MarketplaceListings,
  MarketplaceResultPanel,
} from "../../components/marketplaceListings/MarketplaceListings";
import { MarketplaceResultRow } from "../../components/marketplaceListings/MarketplaceResultRow";
import { useDualViewAvailable } from "../../components/marketplaceListings/useDualViewAvailable";
import {
  getFilterKeywords,
  normalizeFilterText,
} from "../../components/marketplaceListings/keywordFilters";
import { EbayImagePreview } from "../pokemonDetails/views/EbaySold/EbayImagePreview";
import LoginModal from "../../components/loginmodal/Loginmodal";
import { useNavigate } from "react-router-dom";
import {
  memo,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import "../pokemonDetails/views/EbaySold/EbaySection.scss";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const REQUEST_ERROR = "We couldn't load sealed eBay results. Please try again.";
const RESULTS_BATCH_SIZE = 25;
const RATE_LIMITED_LABELS = {
  pending: "loading",
  success: "ready",
  error: "failed",
};

type SearchState = {
  response: SealedEbayListingsResponse | null;
  error: string;
  listingStates: Record<MarketplaceSide, MarketplaceStatus>;
  firstSide: MarketplaceSide;
};

function initialSearchState(): SearchState {
  return {
    response: null,
    error: "",
    listingStates: { sold: "pending", active: "pending" },
    firstSide: "sold",
  };
}

function getField(result: EbayCompResult, name: string) {
  const value = result.fields.find(
    (field) =>
      field.key.toLocaleLowerCase("en-US") === name.toLocaleLowerCase("en-US"),
  )?.value;
  if (!value || /^(?:n\/a|na|null|undefined)$/i.test(value.trim()))
    return undefined;
  return value;
}

function numericPrice(value?: string) {
  if (!value) return null;
  const price = Number(value.replace(/[^0-9.-]/g, ""));
  return Number.isFinite(price) && price > 0 ? price : null;
}

function getResultPrice(result: EbayCompResult, side: MarketplaceSide) {
  if (side === "active") return getField(result, "currentPrice");
  const acceptedPrice = getField(result, "acceptedOfferPrice");
  const accepted =
    getField(result, "bestOfferAccepted")?.toLocaleLowerCase("en-US") ===
      "true" &&
    getField(result, "acceptedOfferPriceStatus") === "found" &&
    numericPrice(acceptedPrice) !== null;
  return accepted ? acceptedPrice : getField(result, "soldPrice");
}

function formatPrice(value?: string, currency?: string) {
  if (!value) return "Price unavailable";
  const price = numericPrice(value);
  if (price === null || !currency)
    return [value, currency].filter(Boolean).join(" ");
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(price);
  } catch {
    return `${value} ${currency}`;
  }
}

function getShippingLabel(result: EbayCompResult) {
  if (getField(result, "shippingType")?.trim().toLowerCase() === "free")
    return "Free Shipping";
  if (!result.shippingPrice) return null;

  const amount = Number(result.shippingPrice.replace(/[^0-9.-]/g, ""));
  if (Number.isFinite(amount) && amount === 0) return "Free Shipping";

  return `${formatPrice(result.shippingPrice, result.shippingCurrency ?? undefined)} Shipping`;
}

function summarizePrices(results: EbayCompResult[], side: MarketplaceSide) {
  const currencyField = side === "sold" ? "soldCurrency" : "currentCurrency";
  const buckets = new Map<string, number[]>();
  for (const result of results) {
    const price = numericPrice(getResultPrice(result, side));
    if (price === null) continue;
    const currency = getField(result, currencyField)?.toUpperCase() ?? "";
    const bucket = buckets.get(currency) ?? [];
    bucket.push(price);
    buckets.set(currency, bucket);
  }
  const dominant = [...buckets.entries()].sort(
    (a, b) => b[1].length - a[1].length,
  )[0];
  if (!dominant) return null;
  const [currency, values] = dominant;
  values.sort((a, b) => a - b);
  const middle = Math.floor(values.length / 2);
  const median =
    values.length % 2
      ? values[middle]
      : (values[middle - 1] + values[middle]) / 2;
  const format = (value: number) =>
    formatPrice(String(value), currency || undefined);
  return {
    high: format(values.at(-1)!),
    median: format(median),
    low: format(values[0]),
  };
}

function resultDate(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(date);
}

function getListingRows(
  response: unknown,
  side: MarketplaceSide,
  requirePokemonInTitle: boolean,
) {
  return getVisibleEbayCompResults(response).filter((result) => {
    if (getField(result, "listingType") !== side) return false;
    if (!requirePokemonInTitle) return true;
    return normalizeFilterText(getField(result, "title") ?? "")
      .split(" ")
      .includes("pokemon");
  });
}

const SealedEbayResults = memo(function SealedEbayResults({
  data,
  modeControl,
  listingStates,
  initialSide,
  requirePokemonInTitle,
  includeFilter,
  excludeFilter,
  onIncludeFilterChange,
  onExcludeFilterChange,
}: {
  data: SealedEbayListingsResponse;
  modeControl: ReactNode;
  listingStates: Record<MarketplaceSide, MarketplaceStatus>;
  initialSide: MarketplaceSide;
  requirePokemonInTitle: boolean;
  includeFilter: string;
  excludeFilter: string;
  onIncludeFilterChange: (value: string) => void;
  onExcludeFilterChange: (value: string) => void;
}) {
  const [side, setSide] = useState<MarketplaceSide>(initialSide);
  const [sort, setSort] = useState<
    "price-desc" | "price-asc" | "date-desc" | "date-asc"
  >("price-desc");
  const [dual, setDual] = useState(false);
  const dualAvailable = useDualViewAvailable();
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState({
    sold: RESULTS_BATCH_SIZE,
    active: RESULTS_BATCH_SIZE,
  });
  const expansion = useMemo(() => ({ expanded }), [expanded]);
  const includeKeywords = useMemo(
    () => getFilterKeywords(includeFilter),
    [includeFilter],
  );
  const excludeKeywords = useMemo(
    () => getFilterKeywords(excludeFilter),
    [excludeFilter],
  );

  const resultsBySide = useMemo(() => {
    const build = (value: MarketplaceSide) => {
      const rows = getListingRows(
        data[value],
        value,
        requirePokemonInTitle,
      ).filter((result) => {
        const searchableText = normalizeFilterText(
          result.fields.map((field) => field.value).join(" "),
        );
        return (
          includeKeywords.every((keyword) =>
            searchableText.includes(keyword),
          ) &&
          excludeKeywords.every((keyword) => !searchableText.includes(keyword))
        );
      });
      rows.sort((a, b) => {
        const sortByDate = value === "sold" && sort.startsWith("date");
        const first = sortByDate
          ? Date.parse(getField(a, "endedAt") ?? getField(a, "scrapedAt") ?? "")
          : numericPrice(getResultPrice(a, value));
        const second = sortByDate
          ? Date.parse(getField(b, "endedAt") ?? getField(b, "scrapedAt") ?? "")
          : numericPrice(getResultPrice(b, value));
        if (first === null && second === null) return 0;
        if (first === null || !Number.isFinite(first)) return 1;
        if (second === null || !Number.isFinite(second)) return -1;
        return (sort.endsWith("asc") ? 1 : -1) * (first - second);
      });
      return { rows, summary: summarizePrices(rows, value) };
    };
    return { sold: build("sold"), active: build("active") };
  }, [data, sort, includeKeywords, excludeKeywords, requirePokemonInTitle]);

  const hasKeywordFilters =
    includeFilter.trim().length > 0 || excludeFilter.trim().length > 0;

  function renderPanel(panel: MarketplaceSide) {
    const isActive = panel === "active";
    const source = data[panel];
    const { rows, summary } = resultsBySide[panel];
    const loading = listingStates[panel] === "pending";
    const state =
      source === null ? (
        <p role="status">
          We couldn't load eBay {isActive ? "active" : "sold"} results. You can
          search again to retry.
        </p>
      ) : !rows.length ? (
        <p>No matching sealed {isActive ? "active" : "sold"} results found.</p>
      ) : null;

    return (
      <MarketplaceResultPanel
        key={panel}
        label={isActive ? "Active" : "Sold"}
        ariaLabel={
          isActive
            ? "eBay sealed product active results"
            : "eBay sealed product sold results"
        }
        count={
          loading
            ? undefined
            : `${rows.length} ${rows.length === 1 ? "result" : "results"}`
        }
        summary={loading ? null : summary}
        dual={dual}
        loading={loading}
        loadingLabel={`Loading eBay ${isActive ? "active" : "sold"} results`}
        state={
          state && <div className="marketplace-listings__state">{state}</div>
        }
        scrollResetKey={`${panel}-${sort}-${includeFilter}-${excludeFilter}`}
        onScroll={(event) => {
          const element = event.currentTarget;
          if (
            element.scrollHeight - element.scrollTop - element.clientHeight <
              96 &&
            visible[panel] < rows.length
          ) {
            setVisible((counts) => ({
              ...counts,
              [panel]: Math.min(
                counts[panel] + RESULTS_BATCH_SIZE,
                rows.length,
              ),
            }));
          }
        }}
      >
        {rows.slice(0, visible[panel]).map((result, index) => {
          const title = getField(result, "title") ?? "eBay listing";
          const currency = getField(
            result,
            isActive ? "currentCurrency" : "soldCurrency",
          );
          const date = !isActive
            ? resultDate(getField(result, "endedAt"))
            : null;
          const condition = getField(result, "condition");
          const location = getField(result, "itemLocation");
          const shipping = isActive ? getShippingLabel(result) : null;
          const metadata = [
            date,
            condition,
            location,
            shipping,
            getField(result, "acceptsOffers")?.toLocaleLowerCase("en-US") ===
              "true" && isActive
              ? "Accepts offers"
              : null,
            getField(result, "bestOfferAccepted")?.toLocaleLowerCase(
              "en-US",
            ) === "true" && !isActive
              ? "Offer accepted"
              : null,
          ]
            .filter((label): label is string => Boolean(label))
            .map((label) => ({ label }));
          return (
            <MarketplaceResultRow
              key={`${panel}-${index}-${getField(result, "itemId") ?? title}`}
              title={title}
              metadataItems={metadata}
              price={formatPrice(getResultPrice(result, panel), currency)}
              url={getField(result, "url")}
              linkLabel={isActive ? "Buy" : "View sale"}
              expansion={expansion}
              media={
                result.thumbnailUrl ? (
                  <EbayImagePreview
                    src={result.thumbnailUrl}
                    previewSrc={result.fullResThumbnailUrl ?? undefined}
                    title={title}
                  />
                ) : (
                  <div className="marketplace-listings__media" />
                )
              }
            />
          );
        })}
      </MarketplaceResultPanel>
    );
  }

  return (
    <MarketplaceListings
      source="Ebay"
      side={side}
      onSideChange={setSide}
      sort={sort}
      onSortChange={(next) => {
        setSort(next);
        setVisible({ sold: RESULTS_BATCH_SIZE, active: RESULTS_BATCH_SIZE });
      }}
      dual={dualAvailable && dual}
      onDualChange={setDual}
      dualAvailable={dualAvailable}
      datesAvailable={dual || side === "sold"}
      sideStates={listingStates}
      modeControls={modeControl}
      clearFilters={
        hasKeywordFilters && (
          <ClearFiltersButton
            label="Clear filters"
            onClick={() => {
              onIncludeFilterChange("");
              onExcludeFilterChange("");
            }}
          />
        )
      }
      keywordFilters={{
        include: includeFilter,
        exclude: excludeFilter,
        onIncludeChange: onIncludeFilterChange,
        onExcludeChange: onExcludeFilterChange,
      }}
      expansion={expansion}
      onExpandChange={setExpanded}
      renderPanel={renderPanel}
    />
  );
});

type SealedEbaySectionProps = {
  onLoadingChange?: (loading: boolean) => void;
  productId: string;
  productName: string;
  setName: string;
};

export function SealedEbaySection(props: SealedEbaySectionProps) {
  const { user, loading } = useAuth();
  return (
    <SealedEbaySectionForAccount
      key={`${props.productId}:${user?.uid ?? "guest"}:${user?.emailVerified}`}
      {...props}
      user={user}
      authLoading={loading}
    />
  );
}

const SealedEbaySectionForAccount = memo(function SealedEbaySectionForAccount({
  productId,
  productName,
  setName,
  onLoadingChange,
  user,
  authLoading,
}: SealedEbaySectionProps & {
  user: ReturnType<typeof useAuth>["user"];
  authLoading: boolean;
}) {
  const navigate = useNavigate();
  const { credits, refreshCredits, updateCredits } = useEbayCredits();
  const [mode, setMode] = useState<SealedEbayMode>("new");
  const [includeFilter, setIncludeFilter] = useState("");
  const [excludeFilter, setExcludeFilter] = useState("");
  const [searches, setSearches] = useState<Record<SealedEbayMode, SearchState>>(
    () => ({
      new: initialSearchState(),
      used: initialSearchState(),
    }),
  );
  const [loadingMode, setLoadingMode] = useState<SealedEbayMode | null>(null);
  const loading = loadingMode !== null;
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [rateLimited, setRateLimited] = useMarketplaceRateLimit();
  const requestPending = useRef(false);
  const { abortActiveRequest, isCurrentRequest, startRequest } =
    useAbortableRequest();
  const emailVerified = user?.emailVerified !== false;
  const selected = searches[mode];
  const response = selected.response;
  const requirePokemonInTitle =
    normalizeFilterText(setName) ===
    normalizeFilterText(SEALED_EBAY_POKEMON_TITLE_FILTER_SET);
  const hasResults = Boolean(
    response && (response.sold !== null || response.active !== null),
  );
  const noCredits = Boolean(
    user &&
    !authLoading &&
    credits &&
    !credits.unlimited &&
    credits.creditsRemaining < 1,
  );

  useLayoutEffect(() => abortActiveRequest, [abortActiveRequest]);

  useEffect(() => {
    onLoadingChange?.(loading);
    return () => onLoadingChange?.(false);
  }, [loading, onLoadingChange]);

  async function search() {
    if (
      !user ||
      !emailVerified ||
      !credits ||
      (!credits.unlimited && credits.creditsRemaining < 1) ||
      requestPending.current ||
      rateLimited
    )
      return;

    const requestedMode = mode;
    requestPending.current = true;
    const signal = startRequest();
    setLoadingMode(requestedMode);
    setSearches((previous) => ({
      ...previous,
      [requestedMode]: {
        ...previous[requestedMode],
        error: "",
        response: null,
        listingStates: { sold: "pending", active: "pending" },
      },
    }));
    let receivedResult = false;
    let providerRateLimited = false;

    try {
      const params = new URLSearchParams({
        sealedProductId: productId,
        mode: requestedMode,
        stream: "1",
      });
      const res = await authenticatedFetch(
        `${API_URL}/sealed-marketplace/ebay?${params.toString()}`,
        { signal: AbortSignal.any([signal, AbortSignal.timeout(45_000)]) },
        user.uid,
      );
      if (signal.aborted || !isCurrentRequest(signal)) return;
      if (!res.ok) {
        if (res.status === 409) {
          setSearches((previous) => ({
            ...previous,
            [requestedMode]: {
              ...previous[requestedMode],
              error: "You don't have enough Market credits for this search.",
            },
          }));
          await refreshCredits();
          return;
        }
        if (res.status === 401)
          throw new Error("Please log in again to search eBay.");
        if (res.status === 403)
          throw new Error("Please verify your email before searching eBay.");
        throw new Error("Sealed eBay request failed");
      }
      if (res.headers.get("content-type")?.includes("application/x-ndjson")) {
        await readEbaySearchStream(res, (event) => {
          if (signal.aborted || !isCurrentRequest(signal)) return;
          if (event.type === "started" || event.type === "complete") {
            updateCredits(event.credits);
          } else if (event.type === "result") {
            const first = !receivedResult;
            receivedResult = true;
            setSearches((previous) => {
              const current = previous[requestedMode];
              const saved = current.response ?? {
                sold: null,
                active: null,
                request_query: "",
              };
              return {
                ...previous,
                [requestedMode]: {
                  ...current,
                  response: { ...saved, [event.side]: event.data },
                  firstSide: first ? event.side : current.firstSide,
                  listingStates: {
                    ...current.listingStates,
                    [event.side]: "success",
                  },
                },
              };
            });
          } else if (event.type === "failure") {
            if (event.rateLimited) {
              providerRateLimited = true;
              setRateLimited(true);
            }
            setSearches((previous) => ({
              ...previous,
              [requestedMode]: {
                ...previous[requestedMode],
                error: event.rateLimited
                  ? MARKETPLACE_RATE_LIMIT_MESSAGE
                  : previous[requestedMode].error,
                listingStates: {
                  ...previous[requestedMode].listingStates,
                  [event.side]: "error",
                },
              },
            }));
          }
        });
      } else {
        const payload: unknown = await res.json();
        if (
          !payload ||
          typeof payload !== "object" ||
          !("data" in payload) ||
          !isSealedEbayListingsResponse(payload.data)
        ) {
          throw new Error("Invalid sealed eBay response");
        }
        const record = payload as {
          data: SealedEbayListingsResponse;
          credits?: EbayCredits;
        };
        if (record.credits) updateCredits(parseEbayCredits(record.credits));
        setSearches((previous) => ({
          ...previous,
          [requestedMode]: {
            ...previous[requestedMode],
            response: record.data,
            firstSide: record.data.sold !== null ? "sold" : "active",
            listingStates: {
              sold: record.data.sold !== null ? "success" : "error",
              active: record.data.active !== null ? "success" : "error",
            },
          },
        }));
      }
    } catch (error) {
      if (!signal.aborted && isCurrentRequest(signal)) {
        setSearches((previous) => ({
          ...previous,
          [requestedMode]: {
            ...previous[requestedMode],
            error: providerRateLimited
              ? MARKETPLACE_RATE_LIMIT_MESSAGE
              : error instanceof Error
                ? error.message
                : REQUEST_ERROR,
            listingStates: {
              sold:
                previous[requestedMode].listingStates.sold === "pending"
                  ? "error"
                  : previous[requestedMode].listingStates.sold,
              active:
                previous[requestedMode].listingStates.active === "pending"
                  ? "error"
                  : previous[requestedMode].listingStates.active,
            },
          },
        }));
        if (!receivedResult) void refreshCredits();
      }
    } finally {
      if (!signal.aborted && isCurrentRequest(signal)) {
        requestPending.current = false;
        setLoadingMode(null);
      }
    }
  }

  const modeControl = (
    <RadioButtonGroup<SealedEbayMode>
      ariaLabel="Sealed product condition"
      className="ebay-section__mode"
      options={[
        { value: "used", label: "Pre-owned" },
        { value: "new", label: "New" },
      ]}
      value={mode}
      onChange={setMode}
    />
  );

  const headerError =
    selected.error ||
    (hasResults &&
    (selected.listingStates.sold === "error" ||
      selected.listingStates.active === "error")
      ? "Some eBay results could not be loaded."
      : "");

  return (
    <section
      aria-label="Sealed eBay sold and active results"
      className="ebay-section"
    >
      <p className="ebay-section__announcement" aria-live="polite">
        {hasResults
          ? `Sold: ${RATE_LIMITED_LABELS[selected.listingStates.sold]}. Active: ${RATE_LIMITED_LABELS[selected.listingStates.active]}.`
          : ""}
      </p>
      {(!hasResults || headerError) && (
        <CardFeatureHeader
          card={{ name: productName, set: { name: setName } }}
          color="teal"
          label="Sold & active"
          hideIdentity={hasResults}
          controls={!hasResults && user ? modeControl : undefined}
          actionLabel={noCredits ? "Add credits" : "1 Market credit"}
          actionLoading={loadingMode === mode && !headerError}
          actionLoadingLabel="Loading sealed eBay sold and active results..."
          actionLoadingMessage="Loading sealed eBay sold and active results..."
          actionDisabled={
            loadingMode !== null ||
            rateLimited ||
            (noCredits ? false : authLoading || !emailVerified || !credits)
          }
          actionHidden={hasResults && !headerError}
          onAction={
            noCredits ? () => navigate("/profile") : () => void search()
          }
          errorMessage={headerError}
          description={
            user && !emailVerified
              ? "Please verify your email before searching eBay."
              : undefined
          }
          authActions={
            !user && !authLoading ? (
              <CardFeatureAuthActions
                color="teal"
                onSignup={() => navigate("/signup")}
                onLogin={() => setShowLoginModal(true)}
              />
            ) : undefined
          }
        />
      )}
      {(["new", "used"] as const).map((viewMode) => {
        const modeSearch = searches[viewMode];
        const modeResponse = modeSearch.response;
        if (
          !modeResponse ||
          (modeResponse.sold === null && modeResponse.active === null)
        ) {
          return null;
        }
        return (
          <div
            key={viewMode}
            className="ebay-section__results default-container"
            hidden={mode !== viewMode}
          >
            <SealedEbayResults
              data={modeResponse}
              modeControl={mode === viewMode ? modeControl : null}
              listingStates={modeSearch.listingStates}
              initialSide={modeSearch.firstSide}
              requirePokemonInTitle={requirePokemonInTitle}
              includeFilter={includeFilter}
              excludeFilter={excludeFilter}
              onIncludeFilterChange={setIncludeFilter}
              onExcludeFilterChange={setExcludeFilter}
            />
          </div>
        );
      })}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </section>
  );
});
