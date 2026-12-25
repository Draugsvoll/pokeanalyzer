import { expect, test } from "vitest";
import { formatUsdPrice } from "./formatUsdPrice";

test("formats whole dollar prices without cents", () => {
  expect(formatUsdPrice(64)).toBe("$64");
});

test("formats decimal prices with two cents", () => {
  expect(formatUsdPrice(64.5)).toBe("$64.50");
  expect(formatUsdPrice(64.567)).toBe("$64.57");
});

test("keeps thousands separators for decimal prices", () => {
  expect(formatUsdPrice(1234.5)).toBe("$1,234.50");
});
