export const POKETRACE_SAVED_REFRESH_SUMMARY_MESSAGE =
  "pokeTraceSavedRefreshSummary";

export type PokeTraceSavedRefreshDeferredStage = {
  stage: string;
  cards: number;
};

export function formatPokeTraceSavedRefreshDeferredStage(
  deferred: PokeTraceSavedRefreshDeferredStage,
) {
  const productLabel = deferred.cards === 1 ? "single" : "singles";
  return `${deferred.cards} saved ${productLabel} failed during: ${deferred.stage}.`;
}

export type PokeTraceSavedRefreshSummary = {
  result: "SUCCESS" | "PARTIAL SUCCESS" | "FAILED";
  selected: number;
  refreshed: number;
  snapshots: number;
  marketSnapshots: number;
  withoutMarketPrice: number;
  withoutTcgplayerRef: number;
  batchFallbacks: number;
  deferred: number;
  deferredByStage: PokeTraceSavedRefreshDeferredStage[];
  retryAttempts: number;
  catalogCards: number | null;
  failedAt: string | null;
  fatalError: string | null;
};

export type PokeTraceSavedRefreshSummaryMessage = {
  type: typeof POKETRACE_SAVED_REFRESH_SUMMARY_MESSAGE;
  summary: PokeTraceSavedRefreshSummary;
};

export function isPokeTraceSavedRefreshSummaryMessage(
  value: unknown,
): value is PokeTraceSavedRefreshSummaryMessage {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const message = value as Partial<PokeTraceSavedRefreshSummaryMessage>;
  const summary = message.summary;
  if (
    message.type !== POKETRACE_SAVED_REFRESH_SUMMARY_MESSAGE ||
    !summary ||
    typeof summary !== "object" ||
    !["SUCCESS", "PARTIAL SUCCESS", "FAILED"].includes(summary.result)
  ) {
    return false;
  }

  const counts = [
    summary.selected,
    summary.refreshed,
    summary.snapshots,
    summary.marketSnapshots,
    summary.withoutMarketPrice,
    summary.withoutTcgplayerRef,
    summary.batchFallbacks,
    summary.deferred,
    summary.retryAttempts,
  ];
  const deferredStagesValid =
    Array.isArray(summary.deferredByStage) &&
    summary.deferredByStage.every(
      (entry) =>
        entry !== null &&
        typeof entry === "object" &&
        typeof entry.stage === "string" &&
        entry.stage.trim().length > 0 &&
        Number.isSafeInteger(entry.cards) &&
        entry.cards > 0,
    ) &&
    summary.deferredByStage.reduce((total, entry) => total + entry.cards, 0) ===
      summary.deferred;

  return (
    counts.every(
      (count) => Number.isSafeInteger(count) && (count as number) >= 0,
    ) &&
    deferredStagesValid &&
    (summary.catalogCards === null ||
      (Number.isSafeInteger(summary.catalogCards) &&
        summary.catalogCards >= 0)) &&
    (summary.failedAt === null || typeof summary.failedAt === "string") &&
    (summary.fatalError === null || typeof summary.fatalError === "string")
  );
}
