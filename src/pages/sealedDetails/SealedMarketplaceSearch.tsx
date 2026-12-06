import { useState } from "react";
import {
  FeatureBar,
  FeatureBarPanel,
} from "../../components/featureBar/FeatureBar";
import { getMarketplaceFeatureItems } from "../../components/featureBar/marketplaceFeatureItems";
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
  const [activeProvider, setActiveProvider] = useState<"ebay" | "tcg">("ebay");
  const visibleProvider = hasValidTcgplayerId ? activeProvider : "ebay";
  const [ebayLoading, setEbayLoading] = useState(false);
  const [tcgLoading, setTcgLoading] = useState(false);
  const features = getMarketplaceFeatureItems({
    ebayLoading,
    showTcg: hasValidTcgplayerId,
    tcgLoading,
  });
  return (
    <FeatureBar
      activeFeature={visibleProvider}
      ariaLabel="Sealed product features"
      features={features}
      onFeatureSelect={(featureId) => {
        if (featureId === "ebay" || featureId === "tcg")
          setActiveProvider(featureId);
      }}
      sectionLabel="Sealed product marketplace"
    >
      <FeatureBarPanel active={visibleProvider === "ebay"}>
        <SealedEbaySection
          onLoadingChange={setEbayLoading}
          productId={product.id}
          productName={product.name}
          setName={product.setName}
        />
      </FeatureBarPanel>
      {hasValidTcgplayerId && (
        <FeatureBarPanel active={visibleProvider === "tcg"}>
          <SealedTcgSection
            key={`${product.id}:${tcgplayerId}`}
            onLoadingChange={setTcgLoading}
            productId={product.id}
            productName={product.name}
            setName={product.setName}
          />
        </FeatureBarPanel>
      )}
    </FeatureBar>
  );
}
