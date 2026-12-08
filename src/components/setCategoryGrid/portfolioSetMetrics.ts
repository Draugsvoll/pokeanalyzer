import type { PortfolioReference } from "../../types/portfolio";

export type PortfolioSetMetrics = {
  singlesCount: number;
  setsCount: number | null;
  countsBySet: ReadonlyMap<string, number>;
  mappingAvailable: boolean;
};

export function normalizePortfolioSetName(setName: string) {
  return setName.trim().toLocaleLowerCase("en-US");
}

export function buildPortfolioSetMetrics(
  references: readonly PortfolioReference[],
  directorySetNames: readonly string[],
): PortfolioSetMetrics {
  const singles = references.filter(({ type }) => type === "single");
  const setNames = new Set<string>();
  const countsBySet = new Map<string, number>();
  const directoryNames = new Map<string, string>(
    directorySetNames.map(
      (setName): [string, string] => [
        normalizePortfolioSetName(setName),
        setName,
      ],
    ),
  );
  let mappingAvailable = true;

  for (const reference of singles) {
    const setName = reference.setName?.trim();
    if (!setName) {
      mappingAvailable = false;
      continue;
    }

    const normalizedName = normalizePortfolioSetName(setName);
    setNames.add(normalizedName);
    const directoryName = directoryNames.get(normalizedName);
    if (!directoryName) {
      mappingAvailable = false;
      continue;
    }

    const directoryKey = normalizePortfolioSetName(directoryName);
    countsBySet.set(directoryKey, (countsBySet.get(directoryKey) ?? 0) + 1);
  }

  return {
    singlesCount: singles.length,
    setsCount:
      singles.every(({ setName }) => Boolean(setName?.trim()))
        ? setNames.size
        : null,
    countsBySet,
    mappingAvailable,
  };
}
