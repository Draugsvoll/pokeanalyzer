import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import type {
  RecentAuction,
  RecentAuctionsPayload,
} from "../../../../types/news";
import { RecentAuctions } from "./RecentAuctions";

function auction(
  title: string,
  price: number,
  saleDate: string,
  condition = "NM",
  bidCount: number | null = null,
  productType: "single" | "sealed" = "single",
): RecentAuction {
  return {
    title,
    price,
    summary: "A notable completed sale.",
    url: "https://example.com/sales/" + encodeURIComponent(title),
    sale_date: saleDate,
    country: null,
    condition,
    sale_type: "auction",
    bid_count: bidCount,
    marketplace: "eBay",
    product_type: productType,
    product_subtype: productType === "sealed" ? "Booster Box" : null,
    product_era: "vintage",
    set_name: "Base Set",
  };
}

function payload(auctions: RecentAuction[]): RecentAuctionsPayload {
  return {
    generatedAt: "2026-12-13T00:00:00.000Z",
    sales: auctions,
  };
}

function titles() {
  return screen
    .getAllByRole("heading", { level: 2 })
    .map((heading) => heading.textContent);
}

test("sorts sales by price in either direction", () => {
  const auctions = payload([
    auction("Cheap", 10, "2026-01-01"),
    auction("Expensive", 100, "2026-03-01"),
    auction("Mid-price", 50, "2026-02-01"),
  ]);

  const { rerender } = render(
    <RecentAuctions payload={auctions} sort="price-desc" view="singles" />,
  );
  expect(titles()).toEqual(["Expensive", "Mid-price", "Cheap"]);

  rerender(
    <RecentAuctions payload={auctions} sort="price-asc" view="singles" />,
  );
  expect(titles()).toEqual(["Cheap", "Mid-price", "Expensive"]);
});

test("sorts sales by date in either direction", () => {
  const auctions = payload([
    auction("Old", 10, "2024-01-01"),
    auction("New", 20, "2026-06-01"),
    auction("Middle", 30, "2025-06-01"),
  ]);

  const { rerender } = render(
    <RecentAuctions payload={auctions} sort="date-desc" view="singles" />,
  );
  expect(titles()).toEqual(["New", "Middle", "Old"]);

  rerender(
    <RecentAuctions payload={auctions} sort="date-asc" view="singles" />,
  );
  expect(titles()).toEqual(["Old", "Middle", "New"]);
});

test("renders era and product details instead of condition", () => {
  const gem = auction("Gem", 100, "2026-06-01", "PSA 10");
  gem.card_number = "107";
  render(
    <RecentAuctions
      payload={payload([gem, auction("Raw", 20, "2026-06-01", "Near Mint")])}
      sort="price-desc"
      view="singles"
    />,
  );

  const eraBadge = screen.getAllByText("vintage")[0]?.closest(".app-badge");
  expect(eraBadge).toHaveClass("app-badge--accent-yellow");
  expect(screen.getAllByText("Base Set")).toHaveLength(2);
  expect(screen.getByText("#107")).toBeVisible();
  expect(screen.queryByText("PSA 10")).toBeNull();
  expect(screen.queryByText("Near Mint")).toBeNull();
  expect(screen.getByText("$100")).toBeVisible();
  expect(screen.getAllByText("Sold for")).toHaveLength(2);
  expect(screen.queryByText("Image unavailable")).toBeNull();
});

test("formats decimal auction prices to two cents and whole prices without cents", () => {
  render(
    <RecentAuctions
      payload={payload([
        auction("Decimal price", 64.5, "2026-06-01"),
        auction("Whole price", 64, "2026-06-02"),
      ])}
      sort="price-desc"
      view="singles"
    />,
  );

  expect(screen.getByText("$64.50")).toBeVisible();
  expect(screen.getByText("$64")).toBeVisible();
});

test("renders sale facts and skips unavailable optional facts", () => {
  render(
    <RecentAuctions
      payload={payload([
        {
          ...auction("Many bids", 100, "2026-06-01", "PSA 9", 12),
          country: "United States",
        },
        {
          ...auction("Fixed price", 80, "2026-06-02"),
          sale_type: "fixed_price",
        },
        auction("No optional facts", 60, "2026-06-03", "Near Mint"),
      ])}
      sort="price-desc"
      view="singles"
    />,
  );

  expect(screen.getByText("12 bids")).toBeVisible();
  expect(screen.getByText("United States")).toBeVisible();
  expect(screen.getAllByText("eBay")).toHaveLength(3);
  expect(screen.queryByText("Auction")).toBeNull();
  expect(screen.queryByText("Fixed Price")).toBeNull();
  expect(screen.getByText("Jun 1, 2026")).toBeVisible();
});
