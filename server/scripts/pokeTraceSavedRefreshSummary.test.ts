import assert from "node:assert/strict";
import test from "node:test";
import {
  formatPokeTraceSavedRefreshDeferredStage,
  isPokeTraceSavedRefreshSummaryMessage,
  POKETRACE_SAVED_REFRESH_SUMMARY_MESSAGE,
} from "./pokeTraceSavedRefreshSummary.js";

test("formats deferred saved singles with the action that failed", () => {
  assert.equal(
    formatPokeTraceSavedRefreshDeferredStage({
      stage: "Fetch saved singles by TCGPlayer reference",
      cards: 2,
    }),
    "2 saved singles failed during: Fetch saved singles by TCGPlayer reference.",
  );
  assert.equal(
    formatPokeTraceSavedRefreshDeferredStage({
      stage: "Fetch a saved single by PokeTrace ID",
      cards: 1,
    }),
    "1 saved single failed during: Fetch a saved single by PokeTrace ID.",
  );
});

test("accepts saved refresh summaries with consistent deferred stages", () => {
  const message = {
    type: POKETRACE_SAVED_REFRESH_SUMMARY_MESSAGE,
    summary: {
      result: "PARTIAL SUCCESS",
      selected: 3,
      refreshed: 1,
      snapshots: 1,
      marketSnapshots: 0,
      withoutMarketPrice: 0,
      withoutTcgplayerRef: 0,
      batchFallbacks: 0,
      deferred: 2,
      deferredByStage: [
        { stage: "Fetch saved singles by TCGPlayer reference", cards: 2 },
      ],
      retryAttempts: 0,
      catalogCards: 4,
      failedAt: null,
      fatalError: null,
    },
  };

  assert.equal(isPokeTraceSavedRefreshSummaryMessage(message), true);
  assert.equal(
    isPokeTraceSavedRefreshSummaryMessage({
      ...message,
      summary: { ...message.summary, deferredByStage: [] },
    }),
    false,
  );
});
