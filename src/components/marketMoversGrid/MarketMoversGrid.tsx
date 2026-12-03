import { useEffect, useRef, useState, type ReactNode } from "react";
import type {
  MarketMoverItem,
  MarketMoversResponse,
} from "../../../shared/marketMovers";
import {
  formatPriceChangePeriodLong,
  type PriceChangePeriod,
} from "../../../shared/priceChangePeriod";
import type { PokeTraceSealedCatalogProduct } from "../../../shared/pokeTraceSealed";
import { isAbortError } from "../../hooks/useAbortableRequest";
import type { PokemonCard } from "../../types/pokemon";
import type { ProductType } from "../productTypeSwitch/ProductTypeSwitch";
import { PriceChangePeriodSelector } from "../priceChangePeriodSelector/PriceChangePeriodSelector";
import { SealedProductView } from "../sealedProductView/SealedProductView";
import { logClientError } from "../../utils/logClientError";
import { waitForCardImages } from "../../utils/waitForCardImages";
import {
  CardCategoryGrid,
  type CardCategoryGridItem,
} from "../cardCategoryGrid/CardCategoryGrid";

type MarketMoversFetcher = (
  signal?: AbortSignal,
) => Promise<MarketMoversResponse>;

type MarketMoversGridBaseProps = {
  waitForImages?: boolean;
  minimized?: boolean;
  changeLabel?: string;
  emptyMessage?: ReactNode;
  productType?: ProductType;
  showMarketLabel?: boolean;
  subtitle?: ReactNode;
  title: ReactNode;
};

type MarketMoversGridProps = MarketMoversGridBaseProps &
  (
    | { loadMovers: MarketMoversFetcher; loadMoversByPeriod?: never }
    | {
        loadMovers?: never;
        loadMoversByPeriod: (
          period: PriceChangePeriod,
          signal?: AbortSignal,
        ) => Promise<MarketMoversResponse>;
      }
  );

const GRADER_LABELS = new Set(["ACE", "BGS", "CGC", "PSA", "SGC", "TAG"]);

function sourceLabel(value: string) {
  const normalized = value.trim().toLowerCase();
  if (normalized === "tcgplayer") return "TCG";
  if (normalized === "ebay") return "Ebay";
  return value;
}

function tierLabel(value: string) {
  return value
    .split("_")
    .map((part) =>
      GRADER_LABELS.has(part)
        ? part
        : `${part.slice(0, 1).toUpperCase()}${part.slice(1).toLowerCase()}`,
    )
    .join(" ");
}

function compactTierLabel(value: string) {
  const normalized = value.toUpperCase();
  const labels: Record<string, string> = {
    DAMAGED: "DMG",
    HEAVILY_PLAYED: "HP",
    LIGHTLY_PLAYED: "LP",
    MODERATELY_PLAYED: "MP",
    NEAR_MINT: "NM",
  };
  return labels[normalized] ?? tierLabel(value);
}

function toGridItem(
  item: MarketMoverItem,
  changePeriod: PriceChangePeriod | null,
  changeLabel?: string,
  showMarketLabel = true,
  productType: ProductType = "singles",
): CardCategoryGridItem {
  if (productType === "sealed") {
    const comparisonPeriod = changePeriod ?? "7d";
    const priceSnapshots: PokeTraceSealedCatalogProduct["priceSnapshots"] = {
      "1d": null,
      "7d": null,
      "30d": null,
    };
    if (item.previousPrice > 0) {
      priceSnapshots[comparisonPeriod] = item.previousPrice;
    }
    const product: PokeTraceSealedCatalogProduct = {
      id: item.cardId,
      name: item.name,
      setName: item.set.name,
      productFamily: item.productFamily ?? "unknown",
      ...(item.variant && { variant: item.variant }),
      ...(item.image && { image: item.image }),
      currency: item.currency,
      price: item.currentPrice,
      priceSnapshots,
    };
    return {
      card: {
        id: item.cardId,
        name: item.name,
        image: item.image ?? "",
        set: { id: item.set.slug, name: item.set.name },
        pokeTrace: {
          currency: item.currency,
          marketplaceUrls: {},
          prices: {},
        },
      },
      content: (
        <SealedProductView
          comparisonPeriod={comparisonPeriod}
          product={product}
        />
      ),
    };
  }

  const image = item.image ?? "";
  const priceSource = item.source.trim().toLowerCase();
  const card: PokemonCard = {
    id: item.cardId,
    name: item.name,
    ...(item.cardNumber && { number: item.cardNumber }),
    ...(item.rarity && { rarity: item.rarity }),
    image,
    set: { id: item.set.slug, name: item.set.name },
    pokeTrace: {
      currency: item.currency,
      marketplaceUrls: {},
      prices: {
        [priceSource]: {
          [item.tier]: {
            approxSaleCount: item.approxSaleCount,
            avg: item.currentPrice,
            saleCount: item.saleCount,
          },
        },
      },
      ...(item.variant && { variant: item.variant }),
    },
  };
  const marketName = `${sourceLabel(item.source)} · ${tierLabel(item.tier)}`;
  return {
    card,
    marketDisplay: {
      changeLabel:
        changeLabel ??
        (changePeriod
          ? `Change from the ${formatPriceChangePeriodLong(changePeriod)} ${marketName} average`
          : `Change in the ${marketName} average`),
      ...(changePeriod && { changePeriod }),
      changePercent: item.changePct,
      condition: item.tier,
      ...(showMarketLabel && {
        marketLabel: `${compactTierLabel(item.tier)} · ${sourceLabel(item.source)}`,
      }),
      price: item.currentPrice,
      priceLabel: marketName,
      source: item.source,
    },
  };
}

function resolveChangePeriod(periodDays?: number): PriceChangePeriod | null {
  if (periodDays === 1) return "1d";
  if (periodDays === 7) return "7d";
  if (periodDays === 30) return "30d";
  return null;
}

export function MarketMoversGrid({
  waitForImages = false,
  minimized = false,
  changeLabel,
  emptyMessage,
  loadMovers,
  loadMoversByPeriod,
  productType = "singles",
  showMarketLabel = true,
  subtitle,
  title,
}: MarketMoversGridProps) {
  const [result, setResult] = useState<{
    error: string | null;
    period: PriceChangePeriod | null;
    status?: MarketMoversResponse["status"];
    items: CardCategoryGridItem[];
    loading: boolean;
  }>({ error: null, period: null, items: [], loading: true });
  const [availablePeriods, setAvailablePeriods] = useState<PriceChangePeriod[]>(
    [],
  );
  const [selectedPeriod, setSelectedPeriod] = useState<PriceChangePeriod>("1d");
  const skipPeriodImageWait = useRef(false);
  const [periodResults, setPeriodResults] = useState<
    Partial<Record<PriceChangePeriod, MarketMoversResponse>>
  >({});

  useEffect(() => {
    if (!loadMoversByPeriod) return;
    const controller = new AbortController();

    void Promise.allSettled(
      (["1d", "7d", "30d"] as const).map((period) =>
        loadMoversByPeriod(period, controller.signal),
      ),
    )
      .then((responses) => {
        if (controller.signal.aborted) return;
        const valid = responses.flatMap((response, index) =>
          response.status === "fulfilled" && response.value.status === "ready"
            ? [
                {
                  period: (["1d", "7d", "30d"] as const)[index],
                  response: response.value,
                },
              ]
            : [],
        );
        setAvailablePeriods(valid.map(({ period }) => period));
        if (valid.length === 0)
          throw new Error("No qualifying market mover periods");
        const byPeriod = Object.fromEntries(
          valid.map(({ period, response }) => [period, response]),
        );
        setPeriodResults(byPeriod);
        setSelectedPeriod((current) =>
          valid.some(({ period }) => period === current)
            ? current
            : valid[0].period,
        );
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted || isAbortError(requestError)) return;
        logClientError("Failed to load market movers", requestError);
        setResult({
          error: "Market movers are temporarily unavailable.",
          period: null,
          items: [],
          loading: false,
        });
      });

    return () => controller.abort();
  }, [loadMoversByPeriod]);

  useEffect(() => {
    if (loadMoversByPeriod || !loadMovers) return;
    const controller = new AbortController();
    void loadMovers(controller.signal)
      .then(async (response) => {
        if (waitForImages) {
          await waitForCardImages(
            response.items.map((item) => item.image ?? ""),
            controller.signal,
          );
        }
        if (controller.signal.aborted) return;
        const changePeriod = resolveChangePeriod(response.periodDays);
        setResult({
          error: null,
          period: changePeriod,
          status: response.status,
          items: response.items.map((item) =>
            toGridItem(
              item,
              changePeriod,
              changeLabel,
              showMarketLabel,
              productType,
            ),
          ),
          loading: false,
        });
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted || isAbortError(requestError)) return;
        logClientError("Failed to load market movers", requestError);
        setResult({
          error: "Market movers are temporarily unavailable.",
          period: null,
          items: [],
          loading: false,
        });
      });

    return () => controller.abort();
  }, [
    changeLabel,
    loadMovers,
    loadMoversByPeriod,
    productType,
    showMarketLabel,
    waitForImages,
  ]);

  useEffect(() => {
    const response = periodResults[selectedPeriod];
    if (!response) return;
    const controller = new AbortController();
    const changePeriod = resolveChangePeriod(response.periodDays);
    void (async () => {
      try {
        if (waitForImages && !skipPeriodImageWait.current) {
          await waitForCardImages(
            response.items.map((item) => item.image ?? ""),
            controller.signal,
          );
          skipPeriodImageWait.current = true;
        }
        if (controller.signal.aborted) return;
        setResult({
          error: null,
          period: selectedPeriod,
          status: response.status,
          items: response.items.map((item) =>
            toGridItem(
              item,
              changePeriod,
              changeLabel,
              showMarketLabel,
              productType,
            ),
          ),
          loading: false,
        });
      } catch (requestError) {
        if (controller.signal.aborted || isAbortError(requestError)) return;
        logClientError("Failed to load market movers", requestError);
        setResult({
          error: "Market movers are temporarily unavailable.",
          period: selectedPeriod,
          items: [],
          loading: false,
        });
      }
    })();
    return () => controller.abort();
  }, [
    changeLabel,
    periodResults,
    productType,
    selectedPeriod,
    showMarketLabel,
    waitForImages,
  ]);

  const selectedPeriodPending = Boolean(
    loadMoversByPeriod && result.period !== selectedPeriod,
  );

  if (
    productType === "singles" &&
    loadMoversByPeriod &&
    !result.loading &&
    availablePeriods.length === 0
  ) {
    return null;
  }

  return (
    <CardCategoryGrid
      allowGradingFilter={productType === "singles"}
      toggleControls={
        loadMoversByPeriod && availablePeriods.length > 0 ? (
          <PriceChangePeriodSelector
            className="price-change-period-selector--grid"
            onChange={(period) => {
              skipPeriodImageWait.current = true;
              setSelectedPeriod(period);
            }}
            value={selectedPeriod}
            periods={availablePeriods}
          />
        ) : undefined
      }
      minimized={minimized}
      emptyMessage={
        result.status === "insufficient_history"
          ? "This ranking is temporarily unavailable. Please check back later."
          : (emptyMessage ??
            (productType === "sealed"
              ? "No products are available in this category yet."
              : undefined))
      }
      error={selectedPeriodPending ? undefined : result.error}
      items={selectedPeriodPending ? [] : result.items}
      loading={result.loading || selectedPeriodPending}
      subtitle={subtitle}
      title={title}
    />
  );
}
