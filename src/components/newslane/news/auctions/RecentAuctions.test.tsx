import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import type { RecentAuction, RecentAuctionsPayload } from "../../../../types/news";
import { RecentAuctions } from "./RecentAuctions";

function auction(
  title: string,
  price: number | null,
  saleDate: string | null,
  condition = "NM",
  bidCount: number | null = null,
): RecentAuction {
  return {
    name: title,
    id: title,
    setName: "Base Set",
    variant: "Holofoil",
    title,
    summary: "",
    condition,
    url: "",
    price,
    metadata: {
      saleDate,
      bidCount,
      marketplace: "eBay",
      saleType: "auction",
      country: null,
    },
    imageUrl: null,
    cardNumber: "1",
    rarity: "Rare",
  };
}

function payload(auctions: RecentAuction[]): RecentAuctionsPayload {
  const empty = { modern: [] as RecentAuction[], vintage: [] as RecentAuction[] };
  const market = {
    ungraded: { ...empty, modern: auctions },
    graded: empty,
    sealed: empty,
  };

  return {
    generatedAt: "2026-12-13T00:00:00.000Z",
    "high-end": market,
    regular: {
      ungraded: empty,
      graded: empty,
      sealed: empty,
    },
  };
}

function titles() {
  return screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent);
}

test("sorts by price and keeps missing prices last", () => {
  const auctions = payload([
    auction("Cheap", 10, "2026-01-01"),
    auction("No price", null, "2026-06-01"),
    auction("Expensive", 100, "2026-03-01"),
  ]);

  const { rerender } = render(
    <RecentAuctions payload={auctions} sort="price-desc" view="singles" />,
  );
  expect(titles()).toEqual(["Expensive", "Cheap", "No price"]);

  rerender(<RecentAuctions payload={auctions} sort="price-asc" view="singles" />);
  expect(titles()).toEqual(["Cheap", "Expensive", "No price"]);
});

test("sorts by sale date and keeps missing dates last", () => {
  const auctions = payload([
    auction("Old", 10, "2024-01-01"),
    auction("No date", 50, null),
    auction("New", 20, "2026-06-01"),
    auction("Bad date", 30, "not-a-date"),
  ]);

  const { rerender } = render(
    <RecentAuctions payload={auctions} sort="date-desc" view="singles" />,
  );
  expect(titles()).toEqual(["New", "Old", "No date", "Bad date"]);

  rerender(<RecentAuctions payload={auctions} sort="date-asc" view="singles" />);
  expect(titles()).toEqual(["Old", "New", "No date", "Bad date"]);
});

test("places a colored condition badge on the image", () => {
  render(
    <RecentAuctions
      payload={payload([
        auction("Gem", 100, "2026-06-01", "PSA 10"),
        auction("Raw", 20, "2026-06-01", "Near Mint"),
      ])}
      sort="price-desc"
      view="singles"
    />,
  );

  const gemBadge = screen.getByText("PSA 10").closest(".app-badge");
  const rawBadge = screen.getByText("Near Mint").closest(".app-badge");

  expect(gemBadge).toHaveClass("app-badge--accent-pink");
  expect(rawBadge).toHaveClass("app-badge--accent-blue");
  expect(
    screen.getByText("PSA 10").closest(".recent-auctions__image-stage"),
  ).not.toBeNull();
  expect(screen.queryByRole("listitem", { name: "PSA 10" })).toBeNull();
  expect(screen.queryByText("Image unavailable")).toBeNull();
});

test("renders bid count facts and skips zero or null counts", () => {
  render(
    <RecentAuctions
      payload={payload([
        auction("Many bids", 100, "2026-06-01", "NM", 12),
        auction("One bid", 80, "2026-06-01", "NM", 1),
        auction("Zero bids", 60, "2026-06-01", "NM", 0),
        auction("No bids", 40, "2026-06-01", "NM", null),
      ])}
      sort="price-desc"
      view="singles"
    />,
  );

  expect(screen.getByText("12 bids")).toBeVisible();
  expect(screen.getByText("1 bid")).toBeVisible();
  expect(screen.queryByText("0 bids")).toBeNull();
});
