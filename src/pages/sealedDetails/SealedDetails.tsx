import { AssetSaveActions } from "../../components/assetSaveActions/AssetSaveActions";
import { CardImageDepth } from "../../components/ui/CardImageDepth";
import { SealedProductView } from "../../components/sealedProductView/SealedProductView";
import { ArrowUp, Search, ShoppingCart } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  isPokeTraceSealedCatalogProduct,
  isPokeTraceSealedDetails,
  type PokeTraceSealedCatalogProduct,
  type PokeTraceSealedMarketHistory,
  type PokeTraceSealedMarketHistorySource,
  type PokeTraceSealedMarketplacePricing,
} from "../../../shared/pokeTraceSealed";
import { formatPriceChangePeriodLong } from "../../../shared/priceChangePeriod";
import { calculateDisplayedPriceChangePercent } from "../../../shared/pokeTracePriceChange";
import { Badge } from "../../components/ui/Badge";
import {
  getSealedProductFamilyBadgeAccent,
  getSealedProductVariantBadgeAccent,
} from "../../utils/sealedProductBadges";
import Button from "../../components/button/Button";
import { DetailsPage } from "../../components/detailsPage/DetailsPage";
import { EmbeddedCardSearchDialog } from "../../components/embeddedCardSearchDialog/EmbeddedCardSearchDialog";
import { PriceChange } from "../../components/priceChange/PriceChange";
import LoginModal from "../../components/loginmodal/Loginmodal";
import { useAuth } from "../../context/authContextValue";
import { usePortfolioCache } from "../../context/portfolioCacheContextValue";
import { useSealedPortfolio } from "../../hooks/sealedPortfolio";
import {
  fetchSealedMarketPriceHistory,
  fetchSealedProduct,
} from "../../services/sealedApi";
import {
  MarketPriceHistoryChart,
  MarketPriceHistoryLoading,
} from "../pokemonDetails/components/MarketPriceHistoryChart";
import { MarketDataUnavailable } from "../pokemonDetails/components/MarketDataUnavailable";
import { CardmarketPriceRange } from "../pokemonDetails/components/CardmarketPriceRange";
import { SetTopSealedGrid } from "./SetTopSealedGrid";
import { SealedMarketplaceSearch } from "./SealedMarketplaceSearch";
import "./SealedDetails.scss";
import { RadioButtonGroup } from "../../components/radioButtonGroup/RadioButtonGroup";
import type {
  PokeTraceMarket,
  PokeTraceMarkets,
  PokeTracePrice,
} from "../../../shared/pokeTraceMarkets";

function formatMoney(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-US", {
      currency,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      style: "currency",
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}

function navigationProduct(value: unknown, id: string | undefined) {
  if (!value || typeof value !== "object" || !id) return null;
  const product = (value as { product?: unknown }).product;
  return isPokeTraceSealedCatalogProduct(product) && product.id === id
    ? product
    : null;
}

type SealedPriceHistoryRequest = {
  history: PokeTraceSealedMarketHistory | null;
  id: string;
  loading: boolean;
};

function useSealedPriceHistory(
  productId: string,
  market: PokeTraceMarket = "US",
) {
  const [request, setRequest] = useState<SealedPriceHistoryRequest>({
    history: null,
    id: productId,
    loading: Boolean(productId),
  });

  useEffect(() => {
    if (!productId) return;

    const controller = new AbortController();
    void fetchSealedMarketPriceHistory(productId, controller.signal, market)
      .then((history) => {
        if (controller.signal.aborted) return;
        setRequest({ history, id: productId, loading: false });
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setRequest({ history: null, id: productId, loading: false });
      });
    return () => controller.abort();
  }, [productId, market]);

  return {
    history: productId && request.id === productId ? request.history : null,
    loading:
      Boolean(productId) && (request.id !== productId || request.loading),
  };
}

function dateDaysBefore(date: string, days: number) {
  const timestamp = Date.parse(`${date}T00:00:00Z`);
  if (!Number.isFinite(timestamp)) return null;
  return new Date(timestamp - days * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
}

function resolveSealedSevenDayPriceChange(
  history: PokeTraceSealedMarketHistory | null,
  source: PokeTraceSealedMarketHistorySource,
  currentPrice: number | null | undefined,
) {
  const points = history?.series[source] ?? [];
  const latestDate = points.at(-1)?.date;
  if (!latestDate) return null;

  const comparison = [7, 8, 6]
    .map((days) => dateDaysBefore(latestDate, days))
    .filter((date): date is string => date !== null)
    .map((date) => points.find((point) => point.date === date))
    .find((point) => point !== undefined);
  return calculateDisplayedPriceChangePercent(currentPrice, comparison?.avg);
}

function SealedMarketplacePrice({
  change,
  currency,
  label,
  loading = false,
  price,
  pricing,
  url,
  trend,
}: {
  change?: number | null;
  currency: string;
  label: "Ebay" | "TCGPlayer" | "Cardmarket";
  loading?: boolean;
  price: number | null;
  pricing?: PokeTraceSealedMarketplacePricing;
  url?: string;
  trend?: PokeTracePrice;
}) {
  const aggregated = label === "Cardmarket";
  const sourceClass = label.toLowerCase();
  const linkLabel = label === "TCGPlayer" ? "View on TCG" : `View on ${label}`;
  const low = pricing?.low;
  const high = pricing?.high;
  const saleCount = pricing?.saleCount;
  const displaySaleCount =
    saleCount == null
      ? "—"
      : `${saleCount}${
          label !== "Ebay" && pricing?.approxSaleCount ? "+" : ""
        }`;
  return (
    <article className="poketrace-market__marketplace default-container-inner">
      <div className="poketrace-market__source-heading">
        <h4
          className={`poketrace-market__source-title poketrace-market__source-title--${sourceClass}`}
        >
          {url ? (
            <a
              aria-label={linkLabel}
              className={`app-link poketrace-market__market-link poketrace-market__market-link--${sourceClass}`}
              href={url}
              rel="noreferrer"
              target="_blank"
            >
              {label}
              <ShoppingCart aria-hidden="true" />
            </a>
          ) : (
            label
          )}
        </h4>
        <span
          className={
            aggregated
              ? "poketrace-market__aggregate-label"
              : "sealed-details__condition"
          }
        >
          {aggregated ? "Listings" : "Sales"}
        </span>
      </div>
      {loading ? (
        <div
          aria-label={`Loading ${label} prices`}
          className="poketrace-market__marketplace-loading"
          role="status"
        >
          <span aria-hidden="true" className="app-loading-spinner" />
        </div>
      ) : price === null ? (
        <MarketDataUnavailable
          className="poketrace-market__marketplace-unavailable"
          description={`No recent ${label} prices were found.`}
          title="No price data"
        />
      ) : (
        <div className="poketrace-market__condition-data">
          <div className="poketrace-market__primary">
            <div className="poketrace-market__quote">
              <div className="poketrace-market__price-row">
                <div className="poketrace-market__price-summary">
                  <strong>{formatMoney(price, currency)}</strong>
                  {change !== undefined && (
                    <PriceChange
                      percent={change}
                      period="7d"
                      title={`${formatPriceChangePeriodLong("7d")} ${label} unopened price change`}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
          {aggregated ? (
            <CardmarketPriceRange
              from={
                typeof trend?.low === "number"
                  ? formatMoney(trend.low, currency)
                  : "—"
              }
              average30d={
                typeof trend?.avg30d === "number"
                  ? formatMoney(trend.avg30d, currency)
                  : "—"
              }
              trend={formatMoney(price, currency)}
            />
          ) : (
            <dl className="poketrace-market__range">
              <div>
                <dt>Low</dt>
                <dd className="poketrace-market__range-price">
                  {typeof low === "number" ? formatMoney(low, currency) : "—"}
                </dd>
              </div>
              <div>
                <dt>High</dt>
                <dd className="poketrace-market__range-price">
                  {typeof high === "number" ? formatMoney(high, currency) : "—"}
                </dd>
              </div>
              <div>
                <dt>Sold</dt>
                <dd>{displaySaleCount}</dd>
              </div>
            </dl>
          )}
        </div>
      )}
    </article>
  );
}

function SealedPriceHistory({
  currency,
  history,
  loading,
  productId,
  markets,
}: {
  currency: string;
  history: PokeTraceSealedMarketHistory | null;
  loading: boolean;
  productId: string;
  markets?: PokeTraceMarkets;
}) {
  const [market, setMarket] = useState<PokeTraceMarket>("US");
  const [viewedEU, setViewedEU] = useState(false);
  const eu = useSealedPriceHistory(viewedEU ? productId : "", "EU");
  const displayed = market === "US" ? history : eu.history;
  const pending = market === "US" ? loading : eu.loading;
  const control = (
    <RadioButtonGroup<PokeTraceMarket>
      ariaLabel="Price history market"
      className="radio-button-group--currency"
      options={(["US", "EU"] as const).map((value) => ({
        value,
        label: (
          <>
            <span aria-hidden="true">{value === "US" ? "$" : "€"}</span> {value}
          </>
        ),
        disabled: markets?.[value]?.available !== true,
      }))}
      value={market}
      onChange={(value) => {
        setMarket(value);
        if (value === "EU") setViewedEU(true);
      }}
    />
  );
  if (pending) {
    return (
      <MarketPriceHistoryLoading
        conditionLabel="Unopened"
        conditionControl={false}
        marketControl={control}
      />
    );
  }
  return (
    <MarketPriceHistoryChart
      conditionLabel="Unopened"
      conditionControl={false}
      marketControl={control}
      market={market}
      emptyDescription="Historical prices are not available for this sealed product yet."
      history={
        displayed ?? {
          currency:
            market === "US" ? currency : (markets?.EU?.currency ?? "EUR"),
          series: {},
          stale: false,
        }
      }
    />
  );
}

export default function SealedDetails() {
  const { id } = useParams();
  const location = useLocation();
  const { user: authUser } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);
  const { isItemSaved, loadingPortfolioReferences, portfolioReferencesError } =
    usePortfolioCache();
  const { saveSealedToPortfolio, removeSealedFromPortfolio } =
    useSealedPortfolio();
  const [updatingPortfolio, setUpdatingPortfolio] = useState(false);
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const [sealedSearchProductId, setSealedSearchProductId] = useState<
    string | null
  >(null);
  const sealedSearchTriggerRef = useRef<HTMLButtonElement>(null);
  const showSealedSearch = Boolean(id && sealedSearchProductId === id);
  const closeEmbeddedSearch = useCallback(() => {
    setSealedSearchProductId(null);
  }, []);
  const initialProduct = useMemo(
    () => navigationProduct(location.state, id),
    [id, location.state],
  );
  const [request, setRequest] = useState<{
    error: string | null;
    id: string | undefined;
    loading: boolean;
    product: PokeTraceSealedCatalogProduct | null;
  }>({
    error: null,
    id,
    loading: Boolean(
      id && (!initialProduct || !isPokeTraceSealedDetails(initialProduct)),
    ),
    product: initialProduct,
  });
  const requestMatchesRoute = request.id === id;
  const product = requestMatchesRoute ? request.product : initialProduct;
  const loading = requestMatchesRoute ? request.loading : Boolean(id);
  const error = requestMatchesRoute ? request.error : null;
  const details = product && isPokeTraceSealedDetails(product) ? product : null;
  const tcgplayerPricing = details?.pricing.tcgplayer;
  const ebayPricing = details?.pricing.ebay;
  const cardmarketTrend = details?.marketPrices?.AGGREGATED?.EU?.cardmarket;
  const cardmarketProductId =
    details?.refs.cardmarketId ??
    /^eu_(\d+)$/.exec(details?.markets?.EU?.cardId ?? "")?.[1];
  const cardmarketUrl =
    details?.marketplaceUrls.cardmarket ??
    (cardmarketProductId && /^\d+$/.test(cardmarketProductId)
      ? `https://www.cardmarket.com/en/Pokemon/Products?idProduct=${cardmarketProductId}`
      : undefined);
  const sealedPriceHistory = useSealedPriceHistory(product?.id ?? "");
  const tcgplayerPriceChange = calculateDisplayedPriceChangePercent(
    product?.price,
    product?.priceSnapshots["7d"],
  );
  const ebayPriceChange = resolveSealedSevenDayPriceChange(
    sealedPriceHistory.history,
    "ebay",
    ebayPricing?.price,
  );
  const productIsSaved = product ? isItemSaved("sealed", product.id) : false;
  const portfolioBusy =
    updatingPortfolio || (Boolean(authUser) && loadingPortfolioReferences);
  const portfolioUnavailable =
    Boolean(authUser) && Boolean(portfolioReferencesError);

  async function handlePortfolioToggle() {
    if (!authUser) {
      setLoginOpen(true);
      return;
    }
    if (
      !product ||
      updatingPortfolio ||
      loadingPortfolioReferences ||
      portfolioUnavailable
    ) {
      return;
    }
    setUpdatingPortfolio(true);
    try {
      if (productIsSaved) {
        await removeSealedFromPortfolio(product.id, false);
      } else {
        await saveSealedToPortfolio(
          product,
          <SealedProductView previewOnly product={product} />,
        );
      }
    } finally {
      setUpdatingPortfolio(false);
    }
  }

  function handleEmbeddedSearchToggle() {
    setSealedSearchProductId(showSealedSearch ? null : (id ?? null));
  }

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    void fetchSealedProduct(id, controller.signal)
      .then((nextProduct) => {
        if (controller.signal.aborted) return;
        setRequest({
          error: null,
          id,
          loading: false,
          product: nextProduct,
        });
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        setRequest({
          error:
            requestError instanceof Error
              ? requestError.message
              : "Failed to load sealed product",
          id,
          loading: false,
          product: initialProduct,
        });
      });
    return () => controller.abort();
  }, [id, initialProduct]);

  if (loading && !product) {
    return (
      <div aria-busy="true" className="route-loading" role="status">
        <span aria-hidden="true" className="app-loading-spinner" />
      </div>
    );
  }
  if (!product) {
    return (
      <section className="sealed-details sealed-details--message">
        <h1>Sealed product unavailable</h1>
        <p>{error ?? "This sealed product could not be found."}</p>
        <Link to="/sealed">Back to sealed search</Link>
      </section>
    );
  }

  return (
    <DetailsPage
      breadcrumbs={[
        { label: "Sealed products", to: "/sealed" },
        {
          label: product.setName,
          to: `/set?set=${encodeURIComponent(product.setName)}`,
        },
        { label: product.name },
      ]}
      className="sealed-details ui-render-fade"
      content={
        <section aria-label="Market prices" className="poketrace-market">
          <div className="poketrace-market__grid">
            <SealedMarketplacePrice
              change={tcgplayerPriceChange}
              currency={product.currency}
              label="TCGPlayer"
              price={product.price}
              pricing={tcgplayerPricing}
              url={details?.marketplaceUrls.tcgplayer}
            />
            <SealedMarketplacePrice
              change={ebayPriceChange}
              currency={product.currency}
              label="Ebay"
              loading={loading}
              price={ebayPricing?.price ?? null}
              pricing={ebayPricing}
              url={details?.marketplaceUrls.ebay}
            />
            <SealedMarketplacePrice
              label="Cardmarket"
              currency={details?.markets?.EU?.currency ?? "EUR"}
              loading={loading}
              price={cardmarketTrend?.avg ?? null}
              trend={cardmarketTrend}
              change={calculateDisplayedPriceChangePercent(
                cardmarketTrend?.avg,
                typeof cardmarketTrend?.avg7d === "number"
                  ? cardmarketTrend.avg7d
                  : null,
              )}
              url={cardmarketUrl}
            />
          </div>
          <SealedPriceHistory
            key={product.id}
            productId={product.id}
            markets={details?.markets}
            currency={product.currency}
            history={sealedPriceHistory.history}
            loading={sealedPriceHistory.loading}
          />
        </section>
      }
      media={
        <>
          <div className="sealed-details__image-frame">
            {product.image && failedImageSrc !== product.image && (
              <CardImageDepth className="sealed-details__image-depth">
                <img
                  alt={product.name}
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                    setFailedImageSrc(product.image ?? null);
                  }}
                  src={product.image}
                />
              </CardImageDepth>
            )}
          </div>
          <AssetSaveActions
            key={product.id}
            item={{ ...product, type: "sealed" }}
            layout="detail"
            onRequireAuth={() => setLoginOpen(true)}
            portfolio={{
              saved: productIsSaved,
              busy: portfolioBusy,
              unavailable: portfolioUnavailable,
              onToggle: handlePortfolioToggle,
            }}
          />
          <div className="sealed-details__change-product">
            <Button
              aria-expanded={showSealedSearch}
              fill="ghost"
              fullWidth
              onClick={handleEmbeddedSearchToggle}
              ref={sealedSearchTriggerRef}
              size="large"
            >
              {showSealedSearch ? (
                <>
                  <ArrowUp size={16} strokeWidth={2.25} aria-hidden="true" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Search size={16} strokeWidth={2.25} aria-hidden="true" />
                  <span>Next sealed</span>
                </>
              )}
            </Button>
          </div>
        </>
      }
      notice={
        error ? <p className="sealed-details__notice">{error}</p> : undefined
      }
      title={product.name}
      titleMeta={
        <span className="sealed-details__product-family-badge">
          {product.variant && (
            <Badge
              accent={getSealedProductVariantBadgeAccent(product.variant)}
              size="md"
              weight="strong"
            >
              {product.variant.replaceAll("_", " ")}
            </Badge>
          )}
          <Badge
            accent={getSealedProductFamilyBadgeAccent(product.productFamily)}
            size="md"
            weight="strong"
          >
            {product.productFamily.replaceAll("_", " ")}
          </Badge>
        </span>
      }
    >
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
      <EmbeddedCardSearchDialog
        ariaLabel="Switch sealed product"
        initialProductType="sealed"
        isOpen={showSealedSearch}
        onClose={closeEmbeddedSearch}
        returnFocusRef={sealedSearchTriggerRef}
      />
      <SealedMarketplaceSearch
        key={product.id}
        product={product}
        details={details}
      />
      <div className="sealed-details__set-top-grid">
        <SetTopSealedGrid setName={product.setName} />
      </div>
    </DetailsPage>
  );
}
