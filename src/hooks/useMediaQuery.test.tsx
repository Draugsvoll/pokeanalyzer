import { act, renderHook } from "@testing-library/react";
import { expect, test } from "vitest";
import { useMediaQuery } from "./useMediaQuery";

test("tracks the given media query", () => {
  const listeners: Array<() => void> = [];
  let matches = false;
  window.matchMedia = ((query: string) => ({
    get matches() {
      return matches;
    },
    media: query,
    addEventListener: (_event: string, callback: () => void) => {
      listeners.push(callback);
    },
    removeEventListener: () => undefined,
  })) as unknown as typeof window.matchMedia;

  const { result } = renderHook(() => useMediaQuery("(max-width: 56rem)"));
  expect(result.current).toBe(false);

  act(() => {
    matches = true;
    listeners.forEach((listener) => listener());
  });
  expect(result.current).toBe(true);
});
