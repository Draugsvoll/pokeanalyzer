import { expect, test } from "vitest";
import { getAuctionConditionBadgeAccent } from "./auctionConditionBadge";

test("uses blue for ungraded conditions", () => {
  expect(getAuctionConditionBadgeAccent("Near Mint")).toBe("blue");
  expect(getAuctionConditionBadgeAccent("Factory Sealed")).toBe("blue");
  expect(getAuctionConditionBadgeAccent("")).toBe("blue");
});

test("maps graded conditions onto rarity badge accents", () => {
  expect(getAuctionConditionBadgeAccent("PSA 10")).toBe("pink");
  expect(getAuctionConditionBadgeAccent("BGS 9.5")).toBe("orange");
  expect(getAuctionConditionBadgeAccent("PSA 9")).toBe("orange");
  expect(getAuctionConditionBadgeAccent("CGC 8.5")).toBe("yellow");
  expect(getAuctionConditionBadgeAccent("CGC 8")).toBe("yellow");
  expect(getAuctionConditionBadgeAccent("PSA 7")).toBe("teal");
  expect(getAuctionConditionBadgeAccent("SGC 6")).toBe("teal");
});
