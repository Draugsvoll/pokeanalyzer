import { CircleDollarSign, Gavel } from "lucide-react";
import type { MouseEventHandler } from "react";
import { getCustomColors } from "../../utils/customStylings";
import type { FeatureBarItem } from "./FeatureBar";

const preserveFeatureFocus: MouseEventHandler<HTMLButtonElement> = (event) =>
  event.preventDefault();

const EBAY_FEATURE = {
  id: "ebay",
  title: "Available on Ebay",
  icon: <Gavel size={22} strokeWidth={2} />,
  style: getCustomColors("teal"),
  onMouseDown: preserveFeatureFocus,
};

const TCG_FEATURE = {
  id: "tcg",
  title: "Available on TCG",
  icon: <CircleDollarSign size={22} strokeWidth={2} />,
  style: getCustomColors("orange"),
};

export function getMarketplaceFeatureItems({
  ebayLoading,
  showTcg = true,
  tcgLoading,
}: {
  ebayLoading: boolean;
  showTcg?: boolean;
  tcgLoading: boolean;
}): FeatureBarItem[] {
  return [
    { ...EBAY_FEATURE, loading: ebayLoading },
    ...(showTcg ? [{ ...TCG_FEATURE, loading: tcgLoading }] : []),
  ];
}
