import { afterEach, expect, test, vi } from "vitest";
import { fetchMarketSummaries } from "./marketSummaryApi";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function jsonResponse(body: unknown, ok = true) {
  return {
    ok,
    json: async () => body,
  };
}

test("returns the full server market summary history", async () => {
  const history = [
    {
      generatedAt: "2026-11-07T12:00:00.000Z",
      marketScore: 54,
      marketTone: { headline: "Earlier report", label: "mixed" },
      keyThemesAndChanges: [],
      marketDrivers: [],
      segmentSummary: [],
      collectorOutlook: null,
      whatToWatch: [],
    },
    {
      generatedAt: "2026-11-21T12:00:00.000Z",
      marketScore: 58,
      marketScoreExplanation: ["Indexes eased over the week."],
      marketTone: {
        headline: "Modern chase softened while vintage gained.",
        label: "mixed",
      },
      keyThemesAndChanges: [],
      marketDrivers: [],
      segmentSummary: [],
      collectorOutlook: null,
      whatToWatch: [],
    },
  ];
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      jsonResponse({
        marketSummaries: history,
      }),
    ),
  );

  expect(await fetchMarketSummaries()).toEqual(history);
});

test("returns an empty result when the response has no report history", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      jsonResponse({
        marketSummaries: null,
      }),
    ),
  );

  expect(await fetchMarketSummaries()).toBeNull();
});
