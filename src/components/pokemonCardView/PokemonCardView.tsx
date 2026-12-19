import {
  AssetSaveActions,
  type HoverOnlySaveAction,
} from "../assetSaveActions/AssetSaveActions";
import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { PortfolioItemCard } from "../portfolioItemCard/PortfolioItemCard";
import { PortfolioPnlControl } from "../portfolioItemCard/PortfolioPnlControl";
import { PriceChange } from "../priceChange/PriceChange";
import { ProductCard } from "../productCard/ProductCard";
import { Badge } from "../ui/Badge";
import { useAuth } from "../../context/authContextValue";
import { usePortfolioCache } from "../../context/portfolioCacheContextValue";
import { usePurchasePriceDialog } from "../../context/purchasePriceDialogContext";
import { usePokemonPortfolio } from "../../hooks/pokemonPortfolio";
import type { PokemonCard as PokemonCardType } from "../../types/pokemon";
import type {
  PortfolioPnl,
  PortfolioPriceSnapshot,
  PortfolioSingle,
} from "../../types/portfolio";
import { formatCardNumber } from "../../../shared/formatCardNumber";
import {
  formatPriceChangePeriodLong,
  type PriceChangePeriod,
} from "../../../shared/priceChangePeriod";
import { formatPokeTraceMoney } from "../../../shared/pokeTraceCurrency";
import { formatDateStamp } from "../../utils/formatDateStamp";
import { navigateToPokemonCard } from "../../utils/pokemonCardNavigation";
import { getRarityBadgeAccent } from "../../utils/pokemonRarity";
import {
  resolveDisplayedPokeTracePriceChange,
  resolvePokeTraceCardPrice,
} from "../../utils/pokeTracePricing";
import "./PokemonCardView.scss";

export type PokemonCardViewProps = {
  readOnly?: boolean;
  previewOnly?: boolean;
  showSavedBorder?: boolean;
  savedBorderOverride?: boolean;
  dimmed?: boolean;
  card: PokemonCardType;
  badge?: ReactNode;
  portfolioPnl?: PortfolioPnl;
  showPnl?: boolean;
  editPurchaseBusy?: boolean;
  onEditPurchasePrice?: () => void;
  comparisonPeriod?: PriceChangePeriod;
  comparisonPriceSnapshot?: PortfolioPriceSnapshot | null;
  marketDisplay?: {
    changeLabel?: string;
    changePeriod?: PriceChangePeriod;
    changePercent?: number;
    condition?: string;
    marketLabel?: string;
    price?: number;
    priceLabel?: string;
    primaryText?: string;
    source?: string;
    trendPrice?: {
      amount: number;
      currency: "EUR";
      higher: boolean;
    };
  };
  onPortfolioChanged?: (saved: boolean) => void;
  priceChangeLabel?: string;
  hoverOnlySaveAction?: HoverOnlySaveAction;
};

function getVariantBadgeAccent(variant?: string) {
  const value = variant?.trim().toLowerCase().replaceAll("_", " ") ?? "";

  if (value.includes("1st edition") && value.includes("holo")) {
    return "orange" as const;
  }
  if (value.includes("1st edition")) return "yellow" as const;
  if (value.includes("reverse holo")) return "copper-rose" as const;
  return "neutral" as const;
}

export function PokemonCardView({
  readOnly = false,
  previewOnly = false,
  showSavedBorder = true,
  savedBorderOverride,
  dimmed = false,
  card,
  comparisonPeriod,
  comparisonPriceSnapshot,
  marketDisplay,
  badge,
  portfolioPnl,
  showPnl = false,
  editPurchaseBusy = false,
  onEditPurchasePrice,
  onPortfolioChanged,
  priceChangeLabel,
  hoverOnlySaveAction,
}: PokemonCardViewProps) {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { savePokemonToPortfolio, removePokemonFromPortfolio } =
    usePokemonPortfolio();
  const { isCardSaved, loadingPortfolioReferences, portfolioReferencesError } =
    usePortfolioCache();
  const [updatingPortfolio, setUpdatingPortfolio] = useState(false);
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const activeOption = resolvePokeTraceCardPrice(card);
  const imageSrc = card.image;
  const imageAvailable = Boolean(imageSrc && failedImageSrc !== imageSrc);
  const displayedPrice = marketDisplay?.price ?? activeOption?.price;
  const displayedPriceChange = resolveDisplayedPokeTracePriceChange(card, {
    comparisonPeriod,
    comparisonPriceSnapshot,
    marketDisplay,
  });
  const { defaultSevenDayComparison } = displayedPriceChange;
  const displayedPriceChangePercent = displayedPriceChange.percent;
  const displayedPriceChangePeriod = displayedPriceChange.period;
  const showPriceChange = displayedPriceChange.show;
  const priceChangeTitle =
    marketDisplay?.changeLabel ??
    priceChangeLabel ??
    (defaultSevenDayComparison
      ? defaultSevenDayComparison.recordedAt
        ? `${formatPriceChangePeriodLong("7d")} TCGPlayer Near Mint change since ${formatDateStamp(defaultSevenDayComparison.recordedAt)}`
        : `${formatPriceChangePeriodLong("7d")} TCGPlayer Near Mint change`
      : comparisonPriceSnapshot?.recordedAt
        ? `${comparisonPeriod ? `${formatPriceChangePeriodLong(comparisonPeriod)} change` : "Change"} since ${formatDateStamp(comparisonPriceSnapshot.recordedAt)}`
        : "Price change");
  const printedCardNumber = formatCardNumber(card);
  const variantName = card.pokeTrace.variant?.trim().replaceAll("_", " ");
  const variantAccent = getVariantBadgeAccent(card.pokeTrace.variant);
  const rarityName = card.rarity?.trim();
  const cardIsSaved = isCardSaved(card.id);
  const portfolioBusy =
    updatingPortfolio || (Boolean(authUser) && loadingPortfolioReferences);
  const portfolioUnavailable =
    Boolean(authUser) && Boolean(portfolioReferencesError);

  async function handlePortfolioToggle() {
    if (
      updatingPortfolio ||
      loadingPortfolioReferences ||
      portfolioUnavailable
    ) {
      return;
    }

    setUpdatingPortfolio(true);
    try {
      const success = cardIsSaved
        ? await removePokemonFromPortfolio(card.id, false)
        : await savePokemonToPortfolio(
            card,
            <PokemonCardView
              badge={badge}
              card={card}
              comparisonPeriod={comparisonPeriod}
              comparisonPriceSnapshot={comparisonPriceSnapshot}
              marketDisplay={marketDisplay}
              previewOnly
              priceChangeLabel={priceChangeLabel}
              readOnly
            />,
          );

      if (!success) return;
      onPortfolioChanged?.(!cardIsSaved);
    } finally {
      setUpdatingPortfolio(false);
    }
  }

  const handleCardClick = () => {
    navigateToPokemonCard(navigate, card);
  };

  return (
    <ProductCard
      saved={showSavedBorder && (savedBorderOverride ?? cardIsSaved)}
      className={[
        "pokemon-card-view",
        previewOnly && "product-card--dialog-preview",
      ]
        .filter(Boolean)
        .join(" ")}
      overlay={badge}
      surfaceClassName={[
        "pokemon-card-view__card",
        dimmed && "pokemon-card-view__card--dimmed",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {!previewOnly && (
        <button
          aria-label={`Open ${card.name}`}
          className="pokemon-card__open"
          data-result-open
          onClick={handleCardClick}
          title={[card.name, card.set?.name, variantName]
            .filter(Boolean)
            .join(" · ")}
          type="button"
        />
      )}
      {authUser && !readOnly && (
        <AssetSaveActions
          key={card.id}
          item={{ ...card, type: "single" }}
          layout="card"
          hoverOnlyAction={hoverOnlySaveAction}
          portfolio={{
            saved: cardIsSaved,
            busy: portfolioBusy,
            unavailable: portfolioUnavailable,
            onToggle: handlePortfolioToggle,
          }}
        />
      )}

      <div className="pokemon-card__image">
        {imageAvailable ? (
          <img
            src={imageSrc}
            alt=""
            onError={() => setFailedImageSrc(imageSrc ?? null)}
          />
        ) : (
          <span
            aria-label="Card image unavailable"
            className="pokemon-card__image-placeholder"
            role="img"
          />
        )}
        {!previewOnly && (portfolioPnl || onEditPurchasePrice) && (
          <PortfolioPnlControl
            busy={editPurchaseBusy}
            itemName={card.name}
            onEditPurchasePrice={onEditPurchasePrice}
            portfolioPnl={portfolioPnl}
            showPnl={showPnl}
          />
        )}
      </div>

      <div className="product-card__content">
        <div className="pokemon-card__identity">
          <div className="pokemon-card__name-row">
            <h2
              className="product-card__title product-card__title--single-line pokemon-card__name"
              title={card.name}
            >
              {card.name}
            </h2>
          </div>
          <div className="product-card__metadata pokemon-card__metadata-row">
            {printedCardNumber && (
              <span
                className="pokemon-card__number"
                title={`Card number ${printedCardNumber}`}
              >
                {printedCardNumber}
              </span>
            )}
            <span className="pokemon-card__set" title={card.set?.name}>
              {card.set?.name ?? "Unknown set"}
            </span>
          </div>
          {(variantName || rarityName) && (
            <div className="product-card__badges pokemon-card__badge-row">
              {variantName && (
                <span className="pokemon-card__variant">
                  <Badge accent={variantAccent} size="sm" title={variantName}>
                    {variantName}
                  </Badge>
                </span>
              )}
              {rarityName && (
                <span className="pokemon-card__rarity">
                  <Badge
                    accent={getRarityBadgeAccent(rarityName)}
                    size="sm"
                    title={rarityName}
                  >
                    <span className="pokemon-card__rarity-label">
                      {rarityName}
                    </span>
                  </Badge>
                </span>
              )}
            </div>
          )}
        </div>

        <div className="product-card__price-row">
          <span
            className={`product-card__price-value pokemon-card__price-value${marketDisplay?.trendPrice ? " pokemon-card__price-value--with-trend" : ""}`}
            title={marketDisplay?.priceLabel}
          >
            {marketDisplay?.primaryText ??
              (displayedPrice != null
                ? formatPokeTraceMoney(displayedPrice)
                : "-")}
            {marketDisplay?.trendPrice && (
              <span
                className="pokemon-card__trend-price"
                title="Cardmarket trend"
              >
                <span aria-hidden="true" className="pokemon-card__trend-arrow">
                  →
                </span>
                <span
                  className={`pokemon-card__trend-amount pokemon-card__trend-amount--${marketDisplay.trendPrice.higher ? "up" : "down"}`}
                >
                  {new Intl.NumberFormat("en-US", {
                    currency: marketDisplay.trendPrice.currency,
                    maximumFractionDigits: 2,
                    minimumFractionDigits: 2,
                    style: "currency",
                  }).format(marketDisplay.trendPrice.amount)}
                </span>
              </span>
            )}
          </span>
          {showPriceChange && !previewOnly && !marketDisplay?.trendPrice && (
            <PriceChange
              animate
              key={`${priceChangeTitle}:${displayedPriceChangePercent}`}
              percent={displayedPriceChangePercent}
              period={displayedPriceChangePeriod}
              title={priceChangeTitle}
            />
          )}
          {marketDisplay?.marketLabel && (
            <span
              className="pokemon-card__market-label"
              title={marketDisplay.priceLabel}
            >
              {marketDisplay.marketLabel}
            </span>
          )}
        </div>
      </div>
    </ProductCard>
  );
}

type PokemonCardPortfolioViewProps = PokemonCardViewProps & {
  card: PortfolioSingle;
  onRemoved?: (cardId: string) => void;
};

export function PokemonCardPortfolioView({
  card,
  onRemoved,
  onPortfolioChanged,
  ...cardViewProps
}: PokemonCardPortfolioViewProps) {
  const { updatePokemonPurchasePrice } = usePokemonPortfolio();
  const { isItemUpdating } = usePortfolioCache();
  const purchasePriceDialog = usePurchasePriceDialog();

  async function editPurchasePrice() {
    if (!purchasePriceDialog) return;

    const result = await purchasePriceDialog.requestPurchasePrice({
      title: "Edit purchase",
      name: card.name,
      image: card.image,
      marketPrice:
        cardViewProps.marketDisplay?.price ??
        resolvePokeTraceCardPrice(card)?.price ??
        null,
      initialPurchasePrice: card.purchasePrice,
      initialQuantity: card.quantity,
      preview: (
        <PokemonCardView {...cardViewProps} card={card} previewOnly readOnly />
      ),
      currency: "USD",
    });
    if (!result) return;

    await updatePokemonPurchasePrice(
      card.id,
      result.purchasePrice,
      result.quantity,
    );
  }

  return (
    <PortfolioItemCard quantity={card.quantity}>
      <PokemonCardView
        card={card}
        {...cardViewProps}
        editPurchaseBusy={isItemUpdating("single", card.id)}
        onEditPurchasePrice={() => void editPurchasePrice()}
        onPortfolioChanged={(saved) => {
          onPortfolioChanged?.(saved);
          if (!saved) onRemoved?.(card.id);
        }}
      />
    </PortfolioItemCard>
  );
}
