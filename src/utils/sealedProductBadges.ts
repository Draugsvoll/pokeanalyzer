import type { RarityBadgeAccent } from "./pokemonRarity";

const PRODUCT_FAMILY_ACCENTS: Record<string, RarityBadgeAccent> = {
  blister: "blue",
  booster_box: "orange",
  booster_bundle: "orange",
  booster_pack: "orange",
  box_collection: "purple",
  deck: "green",
  elite_trainer_box: "teal",
  sealed_case: "yellow",
  tin: "pink",
};

const VARIANT_ACCENTS: Record<string, RarityBadgeAccent> = {
  holofoil: "blue",
  unlimited: "purple",
};

function normalized(value?: string | null) {
  return value?.trim().toLocaleLowerCase("en-US").replaceAll(" ", "_") ?? "";
}

export function getSealedProductFamilyBadgeAccent(
  family?: string | null,
): RarityBadgeAccent {
  const key = normalized(family);
  return Object.hasOwn(PRODUCT_FAMILY_ACCENTS, key)
    ? PRODUCT_FAMILY_ACCENTS[key]
    : "neutral";
}

export function getSealedProductVariantBadgeAccent(
  variant?: string | null,
): RarityBadgeAccent {
  const key = normalized(variant);
  if (!key || key === "normal") return "neutral";
  return Object.hasOwn(VARIANT_ACCENTS, key) ? VARIANT_ACCENTS[key] : "neutral";
}
