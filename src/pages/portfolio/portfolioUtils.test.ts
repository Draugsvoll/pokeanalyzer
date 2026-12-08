import { describe, expect, test } from "vitest";
import type {
  PortfolioSealedProduct,
  PortfolioSingle,
} from "../../types/portfolio";
import {
  getPortfolioStats,
  getPortfolioPerformance,
  getVisiblePortfolioItems,
  portfolioPnl,
  portfolioPriceChange,
  portfolioComparisonSnapshot,
} from "./portfolioUtils";

function card(
  id: string,
  name: string,
  price: number | null,
  quantity = 1,
  snapshot7d: number | null = null,
): PortfolioSingle {
  return {
    id,
    name,
    number: id,
    quantity,
    type: "single",
    rarity: "Rare Holo",
    set: { id: "base", name: "Base Set", printedTotal: 102 },
    pokeTrace: {
      currency: "USD",
      marketplaceUrls: {},
      prices: price == null ? {} : { tcgplayer: { NEAR_MINT: { avg: price } } },
    },
    priceSnapshots:
      snapshot7d == null
        ? undefined
        : {
            "7d": {
              marketPrice: snapshot7d,
              recordedAt: "2026-09-20T00:00:00.000Z",
              sourceUpdatedAt: null,
            },
          },
  };
}

describe("portfolio utilities", () => {
  test("uses entered per-copy costs and current price fallback for P&L", () => {
    const entered = card("1", "Entered", 120, 2, 110);
    entered.purchasePrice = 80;
    const legacy = card("2", "Legacy", 50, 1, 40);
    const result = getPortfolioPerformance([entered, legacy]);

    expect(result.currentPnl).toBe(80);
    expect(result.currentPnlPercent).toBeCloseTo((80 / 210) * 100);
    expect(result.missingPurchasePrices).toBe(1);
    expect(result.periods.find(({ period }) => period === "7d")).toMatchObject({
      amount: 30,
      percent: (30 / 260) * 100,
      pnlAmount: 50,
      pnlPercent: (50 / 210) * 100,
      missingAssets: 0,
    });
  });

  test("calculates quantity-adjusted P&L for singles and sealed products", () => {
    const single = card("1", "Single", 120, 2);
    single.purchasePrice = 80;
    const sealed: PortfolioSealedProduct = {
      currency: "USD",
      id: "box-1",
      name: "Booster Box",
      price: 90,
      priceSnapshots: { "1d": null, "7d": null, "30d": null },
      productFamily: "booster_box",
      quantity: 3,
      purchasePrice: 100,
      setName: "Base Set",
      type: "sealed",
    };

    expect(portfolioPnl(single)).toEqual({
      amount: 80,
      purchasePrice: 80,
      quantity: 2,
    });
    expect(portfolioPnl(sealed)).toEqual({
      amount: -30,
      purchasePrice: 100,
      quantity: 3,
    });
  });

  test("returns unavailable P&L when market price or purchase price is missing", () => {
    const missingPurchasePrice = card("1", "Missing cost", 100);
    const missingMarketPrice = card("2", "Missing market", null);
    missingMarketPrice.purchasePrice = 75;

    expect(portfolioPnl(missingPurchasePrice)).toMatchObject({
      amount: null,
      purchasePrice: null,
    });
    expect(portfolioPnl(missingMarketPrice)).toMatchObject({
      amount: null,
      purchasePrice: 75,
    });
  });

  test("newly saved search results retain their cached comparison prices without inventing dates", () => {
    const saved = card("4", "Charizard", 100, 2);
    saved.pokeTrace.marketPriceSnapshots = { "7d": 80, "30d": 50 };
    expect(portfolioComparisonSnapshot(saved, "7d")).toEqual({
      marketPrice: 80,
      recordedAt: null,
      sourceUpdatedAt: null,
    });
    expect(portfolioPriceChange(saved, "7d")).toBe(25);
    expect(getPortfolioStats([saved], "30d").changePercent).toBe(100);
    expect(portfolioComparisonSnapshot(saved, "1d")).toBeNull();
  });

  test("calculates collection value, quantities, most valuable asset, and comparable change", () => {
    const cards = [
      card("4", "Charizard", 100, 2, 80),
      card("2", "Blastoise", 50, 1, 50),
      card("1", "Missing price", null, 3),
    ];

    expect(getPortfolioStats(cards, "7d")).toMatchObject({
      bestPerformer: {
        item: cards[0],
        change: 25,
        value: 100,
      },
      weakestPerformer: {
        item: cards[1],
        change: 0,
        value: 50,
      },
      changePercent: (40 / 210) * 100,
      pricedAssets: 3,
      singleAssets: 6,
      sealedAssets: 0,
      mostValuable: { item: cards[0], change: 25, value: 100 },
      totalAssets: 6,
      totalValue: 250,
      uniqueAssets: 3,
    });
  });

  test("uses the highest selected-period change as the best performer", () => {
    const down = card("1", "Down", 90, 1, 100);
    const smallGain = card("2", "Small gain", 110, 2, 100);
    const biggestGain = card("3", "Biggest gain", 150, 1, 100);
    const unavailable = card("4", "Unavailable", 200);

    expect(
      getPortfolioStats([down, smallGain, biggestGain, unavailable], "7d")
        .bestPerformer,
    ).toEqual({ item: biggestGain, change: 50, value: 150 });
    expect(
      getPortfolioStats([down, smallGain, biggestGain, unavailable], "7d")
        .weakestPerformer,
    ).toEqual({ item: down, change: -10, value: 90 });
    expect(getPortfolioStats([down, unavailable], "7d").bestPerformer).toEqual({
      item: down,
      change: -10,
      value: 90,
    });
  });

  test("excludes assets below the gainer and loser price threshold", () => {
    const cheapGainer = card("1", "Cheap gainer", 1.99, 1, 0.5);
    const cheapLoser = card("2", "Cheap loser", 1, 1, 2);
    const eligibleGainer = card("3", "Eligible gainer", 3, 1, 2);
    const eligibleLoser = card("4", "Eligible loser", 3, 1, 4);

    const stats = getPortfolioStats(
      [cheapGainer, cheapLoser, eligibleGainer, eligibleLoser],
      "7d",
    );

    expect(stats.bestPerformer?.item).toBe(eligibleGainer);
    expect(stats.weakestPerformer?.item).toBe(eligibleLoser);
  });

  test("selects the most valuable asset by unit price rather than quantity", () => {
    const manyCopies = card("1", "Many copies", 25, 10);
    const highestUnitValue = card("2", "Highest unit value", 100);

    expect(
      getPortfolioStats([manyCopies, highestUnitValue], "7d").mostValuable,
    ).toEqual({ item: highestUnitValue, change: null, value: 100 });
  });

  test("shows performer unit prices rather than quantity-adjusted holdings", () => {
    const gainer = card("1", "Gainer", 100, 4, 50);
    const loser = card("2", "Loser", 80, 5, 100);

    const stats = getPortfolioStats([gainer, loser], "7d");

    expect(stats.bestPerformer).toEqual({
      item: gainer,
      change: 100,
      value: 100,
    });
    expect(stats.weakestPerformer).toEqual({
      item: loser,
      change: -20,
      value: 80,
    });
    expect(stats.totalValue).toBe(800);
  });

  test("sorts by the same selected-period change rendered by portfolio cards", () => {
    const down = card("1", "Down", 90, 1, 100);
    const up = card("2", "Up", 120, 1, 100);
    const unavailable = card("3", "Unavailable", 200);

    expect(portfolioPriceChange(up, "7d")).toBe(20);
    expect(
      getVisiblePortfolioItems(
        [down, unavailable, up],
        "",
        "change-high",
        "7d",
      ).map((item) => item.name),
    ).toEqual(["Up", "Down", "Unavailable"]);
  });

  test("sorts by P&L in both directions and leaves unavailable values last", () => {
    const gain = card("1", "Gain", 120, 2);
    gain.purchasePrice = 100;
    const even = card("2", "Even", 40);
    even.purchasePrice = 40;
    const loss = card("3", "Loss", 20, 2);
    loss.purchasePrice = 30;
    const unavailable = card("4", "Unavailable", 100);

    const items = [loss, unavailable, even, gain];

    expect(
      getVisiblePortfolioItems(items, "", "pnl-high", "7d").map(
        (item) => item.name,
      ),
    ).toEqual(["Gain", "Even", "Loss", "Unavailable"]);
    expect(
      getVisiblePortfolioItems(items, "", "pnl-low", "7d").map(
        (item) => item.name,
      ),
    ).toEqual(["Loss", "Even", "Gain", "Unavailable"]);
  });

  test("filters across card, set, rarity, number, and variant", () => {
    const match = card("4", "Charizard", 100);
    match.pokeTrace.variant = "1ST_EDITION_HOLO";

    expect(
      getVisiblePortfolioItems([match], "base holo 4", "unsorted", "7d"),
    ).toEqual([match]);
    expect(
      getVisiblePortfolioItems([match], "004/102", "unsorted", "7d"),
    ).toEqual([match]);
  });

  test("combines singles and sealed quantities in the asset count", () => {
    const single = card("4", "Charizard", 100, 2, 80);
    const sealed: PortfolioSealedProduct = {
      currency: "USD",
      id: "box-1",
      name: "Booster Box",
      price: 150,
      priceSnapshots: { "1d": null, "7d": 125, "30d": null },
      productFamily: "booster_box",
      quantity: 3,
      setName: "Base Set",
      type: "sealed",
    };

    expect(getPortfolioStats([single, sealed], "7d")).toMatchObject({
      sealedAssets: 3,
      singleAssets: 2,
      totalAssets: 5,
      uniqueAssets: 2,
      totalValue: 650,
    });
  });

  test("totals every price regardless of malformed currency metadata", () => {
    const first = card("1", "First", 100, 1, 80);
    first.pokeTrace.currency = "EUR";
    const second = card("2", "Second", 50, 1, 40);

    expect(getPortfolioStats([first, second], "7d")).toMatchObject({
      pricedAssets: 2,
      totalValue: 150,
    });
    expect(getPortfolioStats([second, first], "7d")).toMatchObject({
      pricedAssets: 2,
      totalValue: 150,
    });
  });
});
