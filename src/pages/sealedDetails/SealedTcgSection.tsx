import { useMarketplaceRateLimit } from "../../hooks/useMarketplaceRateLimit";
import { MARKETPLACE_RATE_LIMIT_MESSAGE } from "../../../shared/marketplaceSearch";
import type {
  MarketplaceSide,
  MarketplaceStatus,
} from "../../../shared/marketplaceSearch";
import {
  isSealedTcgSnapshot,
  type SealedTcgSnapshot,
} from "../../../shared/sealedMarketplace";
import type { TcgOffer, TcgSale } from "../../../shared/tcgExplorer";
import { readMarketplaceSearchStream } from "../../utils/marketplaceSearchStream";
import { useAuth } from "../../context/authContextValue";
import { useEbayCredits } from "../../ebay/useEbayCredits";
import { useAbortableRequest } from "../../hooks/useAbortableRequest";
import { authenticatedFetch } from "../../utils/authenticatedFetch";
import { parseEbayCredits } from "../../ebay/ebayCreditsApi";
import { isRecord } from "../../../shared/tcgExplorer";
import {
  getTcgPriceSummary,
  getTcgRowPrice,
} from "../pokemonDetails/views/TcgExplorer/tcgPrices";
import { CardFeatureHeader } from "../pokemonDetails/components/CardFeatureHeader";
import { CardFeatureAuthActions } from "../pokemonDetails/components/CardFeatureAuthActions";
import {
  MarketplaceListings,
  MarketplaceResultPanel,
} from "../../components/marketplaceListings/MarketplaceListings";
import { MarketplaceResultRow } from "../../components/marketplaceListings/MarketplaceResultRow";
import { EbayImagePreview } from "../pokemonDetails/views/EbaySold/EbayImagePreview";
import { useDualViewAvailable } from "../../components/marketplaceListings/useDualViewAvailable";
import LoginModal from "../../components/loginmodal/Loginmodal";
import { useNavigate } from "react-router-dom";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import "../pokemonDetails/views/TcgExplorer/TcgExplorer.scss";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const RESULTS_BATCH_SIZE = 25;
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

type SealedTcgSearchState = {
  data: SealedTcgSnapshot | null;
  states: Record<MarketplaceSide, MarketplaceStatus>;
  firstSide: MarketplaceSide;
  error: string;
};

function saleDate(value: string | null) {
  return value
    ? new Date(value).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Date unavailable";
}

function SealedTcgResults({
  data,
  listingStates,
  initialSide,
}: {
  data: SealedTcgSnapshot;
  listingStates: Record<MarketplaceSide, MarketplaceStatus>;
  initialSide: MarketplaceSide;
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
  const sales = data.sales ?? [];
  const offers = data.offers ?? [];
  const productUrl = `https://www.tcgplayer.com/product/${data.productId}`;

  function resetVisible() {
    setVisible({ sold: RESULTS_BATCH_SIZE, active: RESULTS_BATCH_SIZE });
  }

  function rowsFor(panel: MarketplaceSide) {
    const rows: (TcgSale | TcgOffer)[] = panel === "sold" ? sales : offers;
    return [...rows].sort((a, b) => {
      if (panel === "sold" && sort.startsWith("date")) {
        const first = (a as TcgSale).soldDate;
        const second = (b as TcgSale).soldDate;
        if (!first || !second) return first ? -1 : second ? 1 : 0;
        return (
          (Date.parse(first) - Date.parse(second)) *
          (sort.endsWith("asc") ? 1 : -1)
        );
      }
      return (
        (getTcgRowPrice(a, false) - getTcgRowPrice(b, false)) *
        (sort === "price-asc" ? 1 : -1)
      );
    });
  }

  function renderPanel(panel: MarketplaceSide) {
    const rows = rowsFor(panel);
    const loading = listingStates[panel] === "pending";
    const missing =
      panel === "sold" ? data.sales === null : data.offers === null;
    const state = missing ? (
      <p role="status">
        We couldn't load TCGplayer {panel === "sold" ? "sold" : "active"}{" "}
        results. You can search again to retry.
      </p>
    ) : !rows.length ? (
      <p>
        No matching TCGplayer {panel === "sold" ? "sold" : "active"} results
        found.
      </p>
    ) : null;
    const summary = loading ? null : getTcgPriceSummary(rows, false);

    return (
      <MarketplaceResultPanel
        key={panel}
        label={panel === "sold" ? "Sold" : "Active"}
        ariaLabel={
          panel === "sold"
            ? "TCGplayer sealed product sold results"
            : "TCGplayer sealed product active results"
        }
        count={
          loading
            ? undefined
            : `${rows.length} ${rows.length === 1 ? "result" : "results"}`
        }
        summary={
          summary
            ? {
                high: money.format(summary.high),
                median: money.format(summary.median),
                low: money.format(summary.low),
              }
            : null
        }
        dual={dual}
        loading={loading}
        loadingLabel={`Loading TCGplayer ${panel === "sold" ? "sold" : "active"} results`}
        state={
          state && <div className="marketplace-listings__state">{state}</div>
        }
        headingAction={
          panel === "active" ? (
            <a
              className="app-link marketplace-listings__product-link"
              href={productUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on TCG <span aria-hidden="true">↗</span>
            </a>
          ) : undefined
        }
        scrollResetKey={`${panel}-${sort}`}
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
        {rows.slice(0, visible[panel]).map((row, index) => {
          const offer = panel === "active" ? (row as TcgOffer) : null;
          const language = row.language;
          const variant =
            panel === "sold"
              ? (row as TcgSale).variant
              : (row as TcgOffer).printing;
          const condition =
            row.condition?.trim().toLowerCase() === "unopened"
              ? null
              : row.condition;
          const metadataItems = [condition, language, variant]
            .filter((label): label is string => Boolean(label))
            .map((label) => ({ label }));
          if (row.quantity !== null && row.quantity !== 1) {
            metadataItems.push({
              label: `${row.quantity} ${offer ? "available" : "in transaction"}`,
            });
          }
          if (panel === "active") {
            metadataItems.push({
              label:
                row.shippingPrice === 0
                  ? "Free Shipping"
                  : `${money.format(row.shippingPrice)} Shipping`,
            });
          }
          if (offer?.sellerRating != null)
            metadataItems.push({ label: `${offer.sellerRating}% feedback` });
          if (offer?.sellerSales != null)
            metadataItems.push({
              label: `${offer.sellerSales.toLocaleString()} seller sales`,
            });
          if (offer?.sellerLocation)
            metadataItems.push({ label: offer.sellerLocation });
          if (offer?.goldSeller) metadataItems.push({ label: "Gold seller" });
          if (offer?.verifiedSeller) metadataItems.push({ label: "Verified" });
          if (offer?.directSeller) metadataItems.push({ label: "Direct" });
          const title = offer
            ? (offer.sellerName ?? "Seller unavailable")
            : saleDate((row as TcgSale).soldDate);
          const imageUrl =
            typeof row.imageUrl === "string" &&
            /^https?:\/\/[^\s]+$/i.test(row.imageUrl)
              ? row.imageUrl
              : null;
          return (
            <MarketplaceResultRow
              key={`${panel}-${index}`}
              title={title}
              metadataItems={metadataItems}
              price={money.format(getTcgRowPrice(row, false))}
              expansion={{ expanded }}
              media={
                imageUrl ? (
                  <EbayImagePreview src={imageUrl} title={title} />
                ) : undefined
              }
            />
          );
        })}
      </MarketplaceResultPanel>
    );
  }

  return (
    <MarketplaceListings
      source="TCG"
      side={side}
      onSideChange={setSide}
      sort={sort}
      onSortChange={(next) => {
        setSort(next);
        resetVisible();
      }}
      dual={dualAvailable && dual}
      onDualChange={(next) => setDual(next)}
      dualAvailable={dualAvailable}
      datesAvailable={dual || side === "sold"}
      sideStates={listingStates}
      expansion={{ expanded }}
      onExpandChange={setExpanded}
      renderPanel={renderPanel}
    />
  );
}

type SealedTcgSectionProps = {
  onLoadingChange?: (loading: boolean) => void;
  productId: string;
  productName: string;
  setName: string;
};

export function SealedTcgSection(props: SealedTcgSectionProps) {
  const { user, loading } = useAuth();
  return (
    <SealedTcgSectionForAccount
      key={`${props.productId}:${user?.uid ?? "guest"}:${user?.emailVerified}`}
      {...props}
      user={user}
      authLoading={loading}
    />
  );
}

const SealedTcgSectionForAccount = memo(function SealedTcgSectionForAccount({
  productId,
  productName,
  setName,
  onLoadingChange,
  user,
  authLoading,
}: SealedTcgSectionProps & {
  user: ReturnType<typeof useAuth>["user"];
  authLoading: boolean;
}) {
  const navigate = useNavigate();
  const { credits, refreshCredits, updateCredits } = useEbayCredits();
  const [search, setSearch] = useState<SealedTcgSearchState>({
    data: null,
    states: { sold: "pending", active: "pending" },
    firstSide: "sold",
    error: "",
  });
  const [loading, setLoading] = useState(false);
  const [rateLimited, setRateLimited] = useMarketplaceRateLimit();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const pending = useRef(false);
  const { abortActiveRequest, isCurrentRequest, startRequest } =
    useAbortableRequest();
  const emailVerified = user?.emailVerified === true;
  const noCredits = Boolean(
    user &&
    !authLoading &&
    credits &&
    !credits.unlimited &&
    credits.creditsRemaining < 1,
  );
  const hasResults = Boolean(
    search.data && (search.data.sales !== null || search.data.offers !== null),
  );

  useLayoutEffect(() => abortActiveRequest, [abortActiveRequest]);

  useEffect(() => {
    onLoadingChange?.(loading);
    return () => onLoadingChange?.(false);
  }, [loading, onLoadingChange]);

  async function runSearch() {
    if (
      !user ||
      !emailVerified ||
      !credits ||
      (!credits.unlimited && credits.creditsRemaining < 1) ||
      pending.current ||
      rateLimited
    )
      return;
    pending.current = true;
    const signal = startRequest();
    setLoading(true);
    setSearch({
      data: null,
      states: { sold: "pending", active: "pending" },
      firstSide: "sold",
      error: "",
    });
    let receivedResult = false;
    let providerRateLimited = false;
    try {
      const response = await authenticatedFetch(
        `${API_URL}/sealed-marketplace/tcg?stream=1`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sealedProductId: productId }),
          signal: AbortSignal.any([signal, AbortSignal.timeout(45_000)]),
        },
        user.uid,
      );
      if (signal.aborted || !isCurrentRequest(signal)) return;
      if (!response.ok) {
        if (response.status === 409) {
          setSearch((current) => ({
            ...current,
            error: "You don't have enough Market credits for this search.",
          }));
          await refreshCredits();
          return;
        }
        if (response.status === 401)
          throw new Error("Please log in again to search TCGplayer.");
        if (response.status === 403)
          throw new Error(
            "Please verify your email before searching TCGplayer.",
          );
        if (response.status === 422)
          throw new Error(
            "TCGplayer search is unavailable for this sealed product.",
          );
        throw new Error("TCGplayer sealed search failed");
      }
      if (
        response.headers.get("content-type")?.includes("application/x-ndjson")
      ) {
        await readMarketplaceSearchStream<SealedTcgSnapshot>(
          response,
          (event) => {
            if (signal.aborted || !isCurrentRequest(signal)) return;
            if (event.type === "started" || event.type === "complete") {
              updateCredits(event.credits);
            } else if (event.type === "result") {
              const first = !receivedResult;
              receivedResult = true;
              setSearch((current) => ({
                ...current,
                data: {
                  ...(current.data ?? event.data),
                  sales:
                    event.side === "sold"
                      ? event.data.sales
                      : (current.data?.sales ?? null),
                  offers:
                    event.side === "active"
                      ? event.data.offers
                      : (current.data?.offers ?? null),
                  offersMatched:
                    event.side === "active"
                      ? event.data.offersMatched
                      : (current.data?.offersMatched ?? false),
                },
                firstSide: first ? event.side : current.firstSide,
                states: { ...current.states, [event.side]: "success" },
              }));
            } else if (event.type === "failure") {
              if (event.rateLimited) {
                providerRateLimited = true;
                setRateLimited(true);
              }
              setSearch((current) => ({
                ...current,
                error: event.rateLimited
                  ? MARKETPLACE_RATE_LIMIT_MESSAGE
                  : current.error,
                states: { ...current.states, [event.side]: "error" },
              }));
            }
          },
          (value, side): value is SealedTcgSnapshot =>
            isSealedTcgSnapshot(value) &&
            (side === "sold"
              ? value.sales !== null
              : value.offers !== null && value.offersMatched),
        );
      } else {
        const payload: unknown = await response.json();
        if (!isRecord(payload) || !isSealedTcgSnapshot(payload.data))
          throw new Error("Invalid TCGplayer sealed response");
        updateCredits(parseEbayCredits(payload.credits));
        setSearch({
          data: payload.data,
          states: {
            sold: payload.data.sales !== null ? "success" : "error",
            active: payload.data.offers !== null ? "success" : "error",
          },
          firstSide: payload.data.sales !== null ? "sold" : "active",
          error: "",
        });
      }
    } catch (error) {
      if (!signal.aborted && isCurrentRequest(signal)) {
        setSearch((current) => ({
          ...current,
          error: providerRateLimited
            ? MARKETPLACE_RATE_LIMIT_MESSAGE
            : error instanceof Error
              ? error.message
              : "We couldn't load TCGplayer sealed results.",
          states: {
            sold:
              current.states.sold === "pending" ? "error" : current.states.sold,
            active:
              current.states.active === "pending"
                ? "error"
                : current.states.active,
          },
        }));
        if (!receivedResult) void refreshCredits();
      }
    } finally {
      if (!signal.aborted && isCurrentRequest(signal)) {
        pending.current = false;
        setLoading(false);
      }
    }
  }

  const headerError =
    search.error ||
    (hasResults &&
    (search.states.sold === "error" || search.states.active === "error")
      ? "Some TCGplayer results could not be loaded."
      : "");

  return (
    <section
      aria-label="Sealed TCGplayer sold and active results"
      className="tcg-explorer sealed-tcg-explorer"
    >
      {(!hasResults || headerError) && (
        <CardFeatureHeader
          card={{ name: productName, set: { name: setName } }}
          color="orange"
          label="Sold & active"
          actionLabel={noCredits ? "Add credits" : "1 Market credit"}
          actionLoading={loading && !headerError}
          actionLoadingLabel="Loading TCGplayer sealed sold and active results..."
          actionLoadingMessage="Loading TCGplayer sealed sold and active results..."
          actionDisabled={
            loading ||
            rateLimited ||
            (noCredits ? false : authLoading || !emailVerified || !credits)
          }
          actionHidden={hasResults && !headerError}
          onAction={
            noCredits ? () => navigate("/profile") : () => void runSearch()
          }
          errorMessage={headerError}
          description={
            user && !emailVerified
              ? "Please verify your email before searching TCGplayer."
              : undefined
          }
          authActions={
            !user && !authLoading ? (
              <CardFeatureAuthActions
                color="orange"
                onSignup={() => navigate("/signup")}
                onLogin={() => setShowLoginModal(true)}
              />
            ) : undefined
          }
        />
      )}
      {hasResults && search.data && (
        <div className="tcg-explorer__results default-container">
          <SealedTcgResults
            key={productId}
            data={search.data}
            listingStates={search.states}
            initialSide={search.firstSide}
          />
        </div>
      )}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </section>
  );
});
