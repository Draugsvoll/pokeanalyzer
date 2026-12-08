import {
  AssetSaveActions,
  type HoverOnlySaveAction,
} from "../assetSaveActions/AssetSaveActions";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { PokeTraceSealedCatalogProduct } from "../../../shared/pokeTraceSealed";
import {
  formatPriceChangePeriodLong,
  type PriceChangePeriod,
} from "../../../shared/priceChangePeriod";
import { formatPokeTraceMoney } from "../../../shared/pokeTraceCurrency";
import { useAuth } from "../../context/authContextValue";
import { usePortfolioCache } from "../../context/portfolioCacheContextValue";
import { useSealedPortfolio } from "../../hooks/sealedPortfolio";
import { usePurchasePriceDialog } from "../../context/purchasePriceDialogContext";
import type {
  PortfolioPnl,
  PortfolioSealedProduct,
} from "../../types/portfolio";
import { PriceChange } from "../priceChange/PriceChange";
import { PortfolioItemCard } from "../portfolioItemCard/PortfolioItemCard";
import { PortfolioPnlControl } from "../portfolioItemCard/PortfolioPnlControl";
import { ProductCard } from "../productCard/ProductCard";
import { Badge } from "../ui/Badge";
import {
  getSealedProductFamilyBadgeAccent,
  getSealedProductVariantBadgeAccent,
} from "../../utils/sealedProductBadges";
import "./SealedProductView.scss";

function formatLabel(value: string) {
  return value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function priceChange(
  product: PokeTraceSealedCatalogProduct,
  period: PriceChangePeriod,
) {
  const previous = product.priceSnapshots[period];
  if (product.price === null || previous === null || previous <= 0) return null;
  return ((product.price - previous) / previous) * 100;
}

export function SealedProductView({
  hoverOnlySaveAction,
  comparisonPeriod = "7d",
  onPortfolioChanged,
  previewOnly = false,
  showSavedBorder = true,
  portfolioPnl,
  showPnl = false,
  editPurchaseBusy = false,
  onEditPurchasePrice,
  product,
}: {
  hoverOnlySaveAction?: HoverOnlySaveAction;
  comparisonPeriod?: PriceChangePeriod;
  onPortfolioChanged?: (saved: boolean) => void;
  previewOnly?: boolean;
  showSavedBorder?: boolean;
  portfolioPnl?: PortfolioPnl;
  showPnl?: boolean;
  editPurchaseBusy?: boolean;
  onEditPurchasePrice?: () => void;
  product: PokeTraceSealedCatalogProduct;
}) {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { isItemSaved, loadingPortfolioReferences, portfolioReferencesError } =
    usePortfolioCache();
  const { saveSealedToPortfolio, removeSealedFromPortfolio } =
    useSealedPortfolio();
  const [updatingPortfolio, setUpdatingPortfolio] = useState(false);
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const change = priceChange(product, comparisonPeriod);
  const showImage = Boolean(product.image && failedImageSrc !== product.image);
  const productIsSaved = isItemSaved("sealed", product.id);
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
      const success = productIsSaved
        ? await removeSealedFromPortfolio(product.id, false)
        : await saveSealedToPortfolio(
            product,
            <SealedProductView
              comparisonPeriod={comparisonPeriod}
              previewOnly
              product={product}
            />,
          );
      if (success) onPortfolioChanged?.(!productIsSaved);
    } finally {
      setUpdatingPortfolio(false);
    }
  }

  return (
    <ProductCard
      as="article"
      saved={showSavedBorder && productIsSaved}
      className={[
        "sealed-product-view",
        previewOnly && "product-card--dialog-preview",
      ]
        .filter(Boolean)
        .join(" ")}
      surfaceClassName="sealed-product-view__card"
    >
      {!previewOnly && (
        <button
          aria-label={`Open ${product.name}`}
          className="sealed-product-view__open"
          data-result-open
          onClick={() =>
            navigate(`/sealed/${encodeURIComponent(product.id)}`, {
              state: { product },
            })
          }
          type="button"
        />
      )}
      {authUser && !previewOnly && (
        <AssetSaveActions
          key={product.id}
          item={{ ...product, type: "sealed" }}
          layout="card"
          hoverOnlyAction={hoverOnlySaveAction}
          portfolio={{
            saved: productIsSaved,
            busy: portfolioBusy,
            unavailable: portfolioUnavailable,
            onToggle: handlePortfolioToggle,
          }}
        />
      )}
      <div className="sealed-product-view__image-shell">
        {showImage && (
          <img
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.hidden = true;
              setFailedImageSrc(product.image ?? null);
            }}
            src={product.image}
          />
        )}
        {!previewOnly && (portfolioPnl || onEditPurchasePrice) && (
          <PortfolioPnlControl
            busy={editPurchaseBusy}
            itemName={product.name}
            onEditPurchasePrice={onEditPurchasePrice}
            portfolioPnl={portfolioPnl}
            showPnl={showPnl}
          />
        )}
      </div>
      <div className="product-card__content">
        <h2 className="product-card__title product-card__title--two-lines">
          {product.name}
        </h2>
        <p className="product-card__metadata">{product.setName}</p>
        <div className="product-card__badges">
          {product.variant && (
            <Badge
              accent={getSealedProductVariantBadgeAccent(product.variant)}
              size="sm"
            >
              {formatLabel(product.variant)}
            </Badge>
          )}
          <Badge
            accent={getSealedProductFamilyBadgeAccent(product.productFamily)}
            size="sm"
          >
            {formatLabel(product.productFamily)}
          </Badge>
        </div>
        <div className="product-card__price-row">
          <strong
            aria-label={
              product.price === null ? "Price unavailable" : undefined
            }
            className="product-card__price-value"
          >
            {product.price === null ? "—" : formatPokeTraceMoney(product.price)}
          </strong>
          {!previewOnly && (
            <PriceChange
              percent={change}
              period={comparisonPeriod}
              title={`${formatPriceChangePeriodLong(comparisonPeriod)} TCGPlayer unopened price change`}
            />
          )}
        </div>
      </div>
    </ProductCard>
  );
}

type SealedProductPortfolioViewProps = {
  hoverOnlySaveAction?: HoverOnlySaveAction;
  comparisonPeriod: PriceChangePeriod;
  showSavedBorder?: boolean;
  onRemoved?: (productId: string) => void;
  product: PortfolioSealedProduct;
  portfolioPnl?: PortfolioPnl;
  showPnl?: boolean;
};

export function SealedProductPortfolioView({
  hoverOnlySaveAction,
  comparisonPeriod,
  showSavedBorder,
  onRemoved,
  product,
  portfolioPnl,
  showPnl,
}: SealedProductPortfolioViewProps) {
  const { updateSealedPurchasePrice } = useSealedPortfolio();
  const { isItemUpdating } = usePortfolioCache();
  const purchasePriceDialog = usePurchasePriceDialog();
  const quantity = product.quantity;

  async function editPurchasePrice() {
    if (!purchasePriceDialog) return;

    const result = await purchasePriceDialog.requestPurchasePrice({
      title: "Edit purchase",
      name: product.name,
      image: product.image,
      marketPrice: product.price,
      initialPurchasePrice: product.purchasePrice,
      initialQuantity: quantity,
      preview: (
        <SealedProductView
          comparisonPeriod={comparisonPeriod}
          previewOnly
          product={product}
        />
      ),
      currency: product.currency,
    });
    if (!result) return;

    await updateSealedPurchasePrice(
      product.id,
      result.purchasePrice,
      result.quantity,
    );
  }

  return (
    <PortfolioItemCard
      className="sealed-product-portfolio-view"
      quantity={quantity}
    >
      <SealedProductView
        portfolioPnl={portfolioPnl}
        showPnl={showPnl}
        editPurchaseBusy={isItemUpdating("sealed", product.id)}
        onEditPurchasePrice={() => void editPurchasePrice()}
        hoverOnlySaveAction={hoverOnlySaveAction}
        comparisonPeriod={comparisonPeriod}
        showSavedBorder={showSavedBorder}
        onPortfolioChanged={(saved) => {
          if (!saved) onRemoved?.(product.id);
        }}
        product={product}
      />
    </PortfolioItemCard>
  );
}
