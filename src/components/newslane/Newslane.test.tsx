import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import type {
  MarketSummaryPayload,
  NewsFeedsResponse,
  RecentAuctionsPayload,
} from "../../types/news";
import { NewsLane } from "./Newslane";

const newsMocks = vi.hoisted(() => ({
  cacheNewsFeeds: vi.fn(),
  fetchNewsFeeds: vi.fn(),
  readCachedNewsFeeds: vi.fn(),
}));

const summaryMocks = vi.hoisted(() => ({
  cacheMarketSummaries: vi.fn(),
  fetchMarketSummaries: vi.fn(),
  readCachedMarketSummaries: vi.fn(),
}));

const auctionMocks = vi.hoisted(() => ({
  cacheRecentAuctions: vi.fn(),
  fetchRecentAuctions: vi.fn(),
  readCachedRecentAuctions: vi.fn(),
}));

vi.mock("../../services/newsApi", () => newsMocks);
vi.mock("../../services/marketSummaryApi", () => summaryMocks);
vi.mock("../../services/recentAuctionsApi", () => auctionMocks);

const cachedFeeds: NewsFeedsResponse = {
  generalNews: {
    date: "2026-09-18",
    items: [
      {
        action: [],
        headline: "Cached market news",
        label: "market",
        summary: "Previously saved news remains available.",
        url: "",
      },
    ],
  },
};

const freshFeeds: NewsFeedsResponse = {
  generalNews: {
    date: "2026-09-19",
    items: [
      {
        action: [],
        headline: "Fresh market news",
        label: "market",
        summary: "The retry loaded the latest stored news.",
        url: "",
      },
    ],
  },
};

const recentAuctions: RecentAuctionsPayload = {
  generatedAt: "2026-12-13T00:00:00.000Z",
  sales: [],
};

const marketSummary: MarketSummaryPayload = {
  generatedAt: "2026-09-30T12:00:00.000Z",
  marketScore: null,
  marketScoreExplanation: [],
  marketTone: {
    headline: "The market was mixed",
    label: "mixed",
  },
  keyThemesAndChanges: [],
  marketDrivers: [],
  segmentSummary: [],
  collectorOutlook: null,
  whatToWatch: [],
};

beforeEach(() => {
  newsMocks.cacheNewsFeeds.mockReset();
  newsMocks.fetchNewsFeeds.mockReset().mockResolvedValue({
    generalNews: null,
  });
  newsMocks.readCachedNewsFeeds.mockReset().mockReturnValue(null);
  summaryMocks.cacheMarketSummaries.mockReset();
  summaryMocks.fetchMarketSummaries.mockReset().mockResolvedValue(null);
  summaryMocks.readCachedMarketSummaries.mockReset().mockReturnValue(null);
  auctionMocks.cacheRecentAuctions.mockReset();
  auctionMocks.fetchRecentAuctions.mockReset().mockResolvedValue(null);
  auctionMocks.readCachedRecentAuctions.mockReset().mockReturnValue({
    recentAuctions: null,
    isFresh: true,
  });
});

test("uses fresh caches without refetching resources", () => {
  newsMocks.readCachedNewsFeeds.mockReturnValue({
    feeds: cachedFeeds,
    isFresh: true,
  });
  summaryMocks.readCachedMarketSummaries.mockReturnValue({
    marketSummaries: [marketSummary],
    isFresh: true,
  });

  render(<NewsLane />);

  expect(screen.getByText("Cached market news")).toBeInTheDocument();
  expect(screen.getByText("The market was mixed")).toBeInTheDocument();
  expect(newsMocks.fetchNewsFeeds).not.toHaveBeenCalled();
  expect(summaryMocks.fetchMarketSummaries).not.toHaveBeenCalled();
  expect(auctionMocks.fetchRecentAuctions).not.toHaveBeenCalled();
});

test("renders stale cached news while refreshing it", async () => {
  newsMocks.readCachedNewsFeeds.mockReturnValue({
    feeds: cachedFeeds,
    isFresh: false,
  });
  newsMocks.fetchNewsFeeds.mockResolvedValue(freshFeeds);

  render(<NewsLane />);

  expect(screen.getByText("Cached market news")).toBeInTheDocument();
  expect(await screen.findByText("Fresh market news")).toBeInTheDocument();
  expect(newsMocks.cacheNewsFeeds).toHaveBeenCalledWith(freshFeeds);
});

test("retries once when the news request fails", async () => {
  newsMocks.fetchNewsFeeds
    .mockRejectedValueOnce(new Error("Temporary failure"))
    .mockResolvedValueOnce(freshFeeds);

  render(<NewsLane />);

  expect(await screen.findByText("Fresh market news")).toBeInTheDocument();
  await waitFor(() =>
    expect(newsMocks.fetchNewsFeeds).toHaveBeenCalledTimes(2),
  );
});

test("loads a market summary independently from market news", async () => {
  const olderSummary = {
    ...marketSummary,
    marketTone: { headline: "Older market report", label: "mixed" },
  };
  const history = [olderSummary, marketSummary];
  summaryMocks.fetchMarketSummaries.mockResolvedValue(history);

  render(<NewsLane />);

  expect(
    await screen.findByRole("heading", { name: "Weekly Market Report" }),
  ).toBeVisible();
  expect(screen.getByText("The market was mixed")).toBeVisible();
  expect(screen.queryByText("Older market report")).not.toBeInTheDocument();
  expect(summaryMocks.cacheMarketSummaries).toHaveBeenCalledWith(history);
});

test("a fresh news cache does not suppress the summary request", async () => {
  newsMocks.readCachedNewsFeeds.mockReturnValue({
    feeds: cachedFeeds,
    isFresh: true,
  });
  summaryMocks.fetchMarketSummaries.mockResolvedValue([marketSummary]);

  render(<NewsLane />);

  expect(await screen.findByText("The market was mixed")).toBeVisible();
  expect(newsMocks.fetchNewsFeeds).not.toHaveBeenCalled();
  expect(summaryMocks.fetchMarketSummaries).toHaveBeenCalledTimes(1);
});

test("skips market summary when its request fails", async () => {
  newsMocks.fetchNewsFeeds.mockResolvedValue(freshFeeds);
  summaryMocks.fetchMarketSummaries.mockRejectedValue(
    new Error("Market summary unavailable"),
  );

  render(<NewsLane />);

  expect(await screen.findByText("Fresh market news")).toBeVisible();
  await waitFor(() =>
    expect(summaryMocks.fetchMarketSummaries).toHaveBeenCalledTimes(2),
  );
  expect(
    screen.queryByRole("region", { name: "Weekly Market Report" }),
  ).toBeNull();
});

test("skips market summary when the API has no stored summary", async () => {
  newsMocks.fetchNewsFeeds.mockResolvedValue(freshFeeds);
  summaryMocks.fetchMarketSummaries.mockResolvedValue(null);

  render(<NewsLane />);

  expect(await screen.findByText("Fresh market news")).toBeVisible();
  await waitFor(() =>
    expect(summaryMocks.fetchMarketSummaries).toHaveBeenCalledTimes(2),
  );
  expect(
    screen.queryByRole("region", { name: "Weekly Market Report" }),
  ).toBeNull();
});

test("uses the product type pill switch for recent auctions", () => {
  auctionMocks.readCachedRecentAuctions.mockReturnValue({
    recentAuctions,
    isFresh: true,
  });

  render(<NewsLane />);

  const viewToggle = screen.getByRole("radiogroup", { name: "Product type" });
  const singles = screen.getByRole("radio", { name: "Singles" });
  const sealed = screen.getByRole("radio", { name: "Sealed" });

  expect(viewToggle).toBeVisible();
  expect(singles).toBeChecked();
  expect(sealed).not.toBeChecked();

  fireEvent.click(sealed);

  expect(sealed).toBeChecked();
  expect(singles).not.toBeChecked();
});
