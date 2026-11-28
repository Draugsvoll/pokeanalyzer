import { vi } from "vitest";

type Viewport = {
  compact?: boolean;
  dual?: boolean;
};

function matchesQuery(query: string, viewport: Required<Viewport>) {
  if (query.includes("min-width: 1100px")) return viewport.dual;
  if (query.includes("max-width: 56rem")) return viewport.compact;
  return false;
}

export function viewportMatchMedia(
  query: string,
  viewport: Viewport = {},
) {
  return {
    matches: matchesQuery(query, {
      compact: viewport.compact ?? false,
      dual: viewport.dual ?? true,
    }),
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  };
}

export function stubViewportMatchMedia(initial: Viewport = {}) {
  const viewport = {
    compact: initial.compact ?? false,
    dual: initial.dual ?? true,
  };
  const listeners = new Map<string, Set<() => void>>();

  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      get matches() {
        return matchesQuery(query, viewport);
      },
      media: query,
      addEventListener: (_event: string, callback: () => void) => {
        const set = listeners.get(query) ?? new Set();
        set.add(callback);
        listeners.set(query, set);
      },
      removeEventListener: (_event: string, callback: () => void) => {
        listeners.get(query)?.delete(callback);
      },
    })),
  );

  return {
    set(next: Viewport) {
      if (next.compact !== undefined) viewport.compact = next.compact;
      if (next.dual !== undefined) viewport.dual = next.dual;
      for (const set of listeners.values()) {
        for (const callback of set) callback();
      }
    },
  };
}
