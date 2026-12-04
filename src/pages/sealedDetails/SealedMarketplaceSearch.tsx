import type {
  PokeTraceSealedCatalogProduct,
  PokeTraceSealedDetails,
} from "../../../shared/pokeTraceSealed";
import { SealedEbaySection } from "./SealedEbaySection";
import { SealedTcgSection } from "./SealedTcgSection";

export function SealedMarketplaceSearch({
  product,
  details,
}: {
  product: PokeTraceSealedCatalogProduct;
  details: PokeTraceSealedDetails | null;
}) {
  const tcgplayerId = details?.refs.tcgplayerId?.trim() ?? "";
  const hasValidTcgplayerId =
    /^\d+$/.test(tcgplayerId) && Number(tcgplayerId) > 0;

  return (
    <div className="sealed-marketplace-search__features">
      <SealedEbaySection
        productId={product.id}
        productName={product.name}
        setName={product.setName}
      />
      {hasValidTcgplayerId && (
        <SealedTcgSection
          key={`${product.id}:${tcgplayerId}`}
          productId={product.id}
          productName={product.name}
          setName={product.setName}
        />
      )}
    </div>
  );
}
