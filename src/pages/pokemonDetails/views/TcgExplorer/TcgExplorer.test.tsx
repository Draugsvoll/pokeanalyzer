import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  stubViewportMatchMedia,
  viewportMatchMedia,
} from "../../../../test/viewportMatchMedia";
import { TcgExplorerSection } from "./TcgExplorerSection";
import { TcgExplorerView } from "./TcgExplorerView";
import { getTcgPriceSummary } from "./tcgPrices";
import type { TcgSnapshot } from "../../../../../shared/tcgExplorer";

const mocks = vi.hoisted(() => ({
  fetch: vi.fn(),
  update: vi.fn(),
  refresh: vi.fn(),
  remaining: 5,
  unlimited: false,
  user: { uid: "user", emailVerified: true } as {
    uid: string;
    emailVerified: boolean;
  } | null,
}));
vi.mock("../../../../utils/authenticatedFetch", () => ({
  authenticatedFetch: mocks.fetch,
}));
vi.mock("../../../../context/authContextValue", () => ({
  useAuth: () => ({ user: mocks.user, loading: false }),
}));
vi.mock("../../../../ebay/useEbayCredits", () => ({
  useEbayCredits: () => ({
    credits: { creditsRemaining: mocks.remaining, unlimited: mocks.unlimited },
    updateCredits: mocks.update,
    refreshCredits: mocks.refresh,
    error: "",
  }),
}));
vi.mock("../../../../components/loginmodal/Loginmodal", () => ({
  default: () => null,
}));
vi.mock("../../../../services/auth", () => ({ signInWithGoogle: vi.fn() }));
const sale = {
  price: 10,
  shippingPrice: 2,
  condition: "Near Mint",
  variant: "Holofoil",
  language: "English",
  quantity: 1,
  soldDate: "2026-10-01T12:00:00Z",
};
const snapshot: TcgSnapshot = {
  productId: 123,
  printing: "Holofoil",
  condition: "nearMint",
  language: "English",
  fetchedAt: "2026-10-28T12:00:00Z",
  sales: [sale],
  offers: [],
  offersMatched: true,
};
const balance = {
  planId: "basic",
  membershipCreditsRemaining: 4,
  membershipCreditsTotal: 5,
  membershipCreditsUsed: 1,
  bonusCreditsRemaining: 0,
  bonusCreditsTotal: 0,
  bonusCreditsUsed: 0,
  creditsRemaining: 4,
  version: 1,
};
function success(data = snapshot) {
  return Response.json({ data, credits: balance });
}
function view(cardId = "card-a") {
  return (
    <MemoryRouter>
      <TcgExplorerSection
        cardId={cardId}
        cardName="Charizard"
        printing="Holofoil"
      />
    </MemoryRouter>
  );
}
afterEach(() => vi.unstubAllGlobals());

test.each(["sold", "active"] as const)(
  "renders %s TCG results in scroll batches and resets them when sorting or filtering",
  (side) => {
    render(
      <TcgExplorerView
        initialSide={side}
        data={{
          ...snapshot,
          sales: Array.from({ length: 31 }, (_, index) => ({
            ...sale,
            price: index + 1,
          })),
          offers: Array.from({ length: 31 }, (_, index) => ({
            price: index + 1,
            shippingPrice: 2,
            condition: "Near Mint",
            printing: "Holofoil",
            language: "English",
            quantity: 1,
            sellerName: `Seller ${index + 1}`,
            sellerRating: null,
            verifiedSeller: null,
            directSeller: null,
          })),
        }}
      />,
    );
    const panel = screen.getByRole("region", {
      name:
        side === "sold" ? "TCGplayer sold results" : "TCGplayer active results",
    });
    const results = panel.querySelector(".marketplace-listings__results")!;
    Object.defineProperties(results, {
      scrollHeight: { configurable: true, value: 1000 },
      clientHeight: { configurable: true, value: 500 },
    });
    expect(within(panel).getAllByRole("article")).toHaveLength(25);
    expect(within(panel).getByText("31 results")).toBeInTheDocument();
    fireEvent.scroll(results, { target: { scrollTop: 400 } });
    expect(within(panel).getAllByRole("article")).toHaveLength(25);
    fireEvent.scroll(results, { target: { scrollTop: 405 } });
    expect(within(panel).getAllByRole("article")).toHaveLength(31);
    fireEvent.scroll(results, { target: { scrollTop: 500 } });
    expect(within(panel).getAllByRole("article")).toHaveLength(31);
    fireEvent.click(screen.getByRole("button", { name: "Sort TCG listings" }));
    fireEvent.click(screen.getByRole("option", { name: "Price: low–high" }));
    expect(within(panel).getAllByRole("article")).toHaveLength(25);
    fireEvent.scroll(results, { target: { scrollTop: 500 } });
    expect(within(panel).getAllByRole("article")).toHaveLength(31);
    fireEvent.click(
      screen.getByRole("button", { name: "Filter by TCG condition" }),
    );
    fireEvent.click(screen.getByRole("option", { name: /Near Mint/ }));
    expect(within(panel).getAllByRole("article")).toHaveLength(25);
  },
);

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => viewportMatchMedia(query)),
  );
  vi.clearAllMocks();
  mocks.user = { uid: "user", emailVerified: true };
  mocks.remaining = 5;
  mocks.unlimited = false;
  mocks.fetch.mockResolvedValue(success());
});

test("opening does not spend credits; search submits English and all conditions once", async () => {
  render(view());
  expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  expect(screen.queryByRole("radio", { name: "NM" })).not.toBeInTheDocument();
  expect(mocks.fetch).not.toHaveBeenCalled();
  const button = screen.getByRole("button", {
    name: "1 Market credit",
  });
  fireEvent.click(button);
  fireEvent.click(button);
  await waitFor(() => expect(mocks.update).toHaveBeenCalledWith(balance));
  expect(mocks.fetch).toHaveBeenCalledTimes(1);
  expect(JSON.parse(mocks.fetch.mock.calls[0][1].body)).toEqual({
    cardId: "card-a",
    condition: "all",
    language: "English",
  });
});
test("single and dual modes are local controls and prices exclude shipping", () => {
  render(<TcgExplorerView data={snapshot} />);
  expect(
    screen.queryByRole("region", { name: "TCGplayer active results" }),
  ).not.toBeInTheDocument();
  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );
  expect(
    screen.getByRole("region", { name: "TCGplayer active results" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("checkbox", { name: "Include shipping" }),
  ).not.toBeInTheDocument();
  expect(screen.getAllByText("$10.00").length).toBeGreaterThan(0);
  expect(mocks.fetch).not.toHaveBeenCalled();
});

test("shows shipping metadata on TCG listings, not on sales", () => {
  render(
    <TcgExplorerView
      data={{
        ...snapshot,
        offers: [
          {
            price: 15,
            shippingPrice: 3,
            condition: "Near Mint",
            printing: "Holofoil",
            language: "English",
            quantity: 1,
            sellerName: "Seller",
            sellerRating: null,
            verifiedSeller: null,
            directSeller: null,
          },
        ],
      }}
    />,
  );

  const salesPanel = screen.getByRole("region", {
    name: "TCGplayer sold results",
  });
  expect(
    within(salesPanel).queryByText("$2.00 Shipping"),
  ).not.toBeInTheDocument();

  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );

  expect(
    within(
      screen.getByRole("region", { name: "TCGplayer active results" }),
    ).getByText("$3.00 Shipping"),
  ).toBeVisible();
});

test("renders available sales and listing images with the shared preview", () => {
  const saleImage = "https://tcgplayer-cdn.tcgplayer.com/product/sale.jpg";
  const listingImage =
    "https://tcgplayer-cdn.tcgplayer.com/product/listing.jpg";
  render(
    <TcgExplorerView
      data={{
        ...snapshot,
        sales: [{ ...sale, imageUrl: saleImage }],
        offers: [
          {
            price: 15,
            shippingPrice: 3,
            condition: "Near Mint",
            printing: "Holofoil",
            language: "English",
            quantity: 1,
            sellerName: "Shop",
            sellerRating: null,
            verifiedSeller: null,
            directSeller: null,
            imageUrl: listingImage,
          },
        ],
      }}
    />,
  );

  const salePreview = screen.getByRole("button", {
    name: "Enlarge image: TCGplayer product",
  });
  expect(salePreview.querySelector("img")).toHaveAttribute("src", saleImage);

  fireEvent.click(screen.getByRole("radio", { name: "Active" }));
  const listingPreview = screen.getByRole("button", {
    name: "Enlarge image: Shop",
  });
  expect(listingPreview.querySelector("img")).toHaveAttribute(
    "src",
    listingImage,
  );
});

test("failed and unmatched offer panels do not claim there are no market listings", () => {
  const { rerender } = render(
    <TcgExplorerView data={{ ...snapshot, offers: null }} />,
  );
  fireEvent.click(screen.getByRole("radio", { name: "Active" }));
  expect(
    screen.getByText(/couldn't load TCG active results/),
  ).toBeInTheDocument();
  rerender(<TcgExplorerView data={{ ...snapshot, offersMatched: false }} />);
  expect(screen.getByText(/No exact product match/)).toBeInTheDocument();
});
test("empty sold and active panels use the same no-matching copy pattern as Ebay", () => {
  const { rerender } = render(
    <TcgExplorerView data={{ ...snapshot, sales: [] }} />,
  );
  expect(screen.getByText("No matching TCG sold results found.")).toBeVisible();
  rerender(<TcgExplorerView data={{ ...snapshot, offers: [] }} />);
  fireEvent.click(screen.getByRole("radio", { name: "Active" }));
  expect(
    screen.getByText("No matching TCG active results found."),
  ).toBeVisible();
});
test("a failed search shows the generic message", async () => {
  mocks.fetch.mockResolvedValueOnce(
    new Response("Too many requests", {
      status: 429,
      headers: { "Content-Type": "text/plain" },
    }),
  );
  render(view());
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));
  expect(
    await screen.findByText(
      "We couldn't load TCGplayer results. Please try again.",
    ),
  ).toBeVisible();
  expect(screen.queryByText(/Too many requests/)).not.toBeInTheDocument();
});

test("unlimited users can search without a numeric balance", async () => {
  mocks.remaining = 0;
  mocks.unlimited = true;
  render(view());
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));
  await waitFor(() => expect(mocks.fetch).toHaveBeenCalledTimes(1));
});
test("unverified accounts cannot start a search", () => {
  mocks.user = { uid: "user", emailVerified: false };
  render(view());
  expect(
    screen.getByRole("button", { name: "1 Market credit" }),
  ).toBeDisabled();
  expect(mocks.fetch).not.toHaveBeenCalled();
});
test("changing cards cancels old work and prevents stale results", async () => {
  let finish!: (response: Response) => void;
  mocks.fetch.mockReturnValue(
    new Promise<Response>((resolve) => {
      finish = resolve;
    }),
  );
  const { rerender } = render(view());
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));
  const signal: AbortSignal = mocks.fetch.mock.calls[0][1].signal;
  rerender(view("card-b"));
  expect(signal.aborted).toBe(true);
  await act(async () => finish(success()));
  expect(
    screen.queryByRole("region", { name: "TCGplayer sold results" }),
  ).not.toBeInTheDocument();
  expect(mocks.update).not.toHaveBeenCalled();
});
test("sorting sales by date keeps null dates last", () => {
  render(
    <TcgExplorerView
      data={{
        ...snapshot,
        sales: [
          sale,
          { ...sale, price: 25, soldDate: null },
          { ...sale, price: 20, soldDate: "2026-10-02T12:00:00Z" },
        ],
      }}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Sort TCG listings" }));
  fireEvent.click(screen.getByRole("option", { name: "Newest" }));
  const rows = screen.getAllByRole("article");
  expect(rows[0]).toHaveTextContent("$20.00");
  expect(rows[2]).toHaveTextContent("Date unavailable");
});
test("summaries use returned rows and shipping without multiplying quantities", () => {
  expect(getTcgPriceSummary([], false)).toBeNull();
  expect(
    getTcgPriceSummary([sale, { ...sale, price: 20, quantity: 4 }], true),
  ).toEqual({ high: 22, median: 17, low: 12 });
});

test("shared controls disable date sorting for offers and expand both panels locally", () => {
  render(<TcgExplorerView data={snapshot} />);
  fireEvent.click(screen.getByRole("radio", { name: "Active" }));
  fireEvent.click(screen.getByRole("button", { name: "Sort TCG listings" }));
  expect(screen.getByRole("option", { name: "Newest" })).toBeDisabled();
  expect(screen.getByRole("option", { name: "Oldest" })).toBeDisabled();
  const bothOption = within(
    screen.getByRole("radiogroup", { name: "TCG listing type" }),
  ).getByRole("radio", { name: "Both" });
  fireEvent.pointerDown(bothOption);
  fireEvent.click(bothOption);
  fireEvent.click(screen.getByRole("button", { name: "Sort TCG listings" }));
  expect(screen.getByRole("option", { name: "Newest" })).toBeEnabled();
  fireEvent.keyDown(document, { key: "Escape" });
  fireEvent.click(screen.getByRole("button", { name: "Expand all listings" }));
  for (const row of screen.getAllByRole("article")) {
    expect(row).toHaveClass("marketplace-listings__result--expanded");
  }
  fireEvent.click(
    screen.getByRole("button", { name: "Collapse all listings" }),
  );
  for (const row of screen.getAllByRole("article")) {
    expect(row).not.toHaveClass("marketplace-listings__result--expanded");
  }
  expect(
    screen.queryByRole("searchbox", { name: "Include keywords" }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("group", { name: "Grade" }),
  ).not.toBeInTheDocument();
  expect(mocks.fetch).not.toHaveBeenCalled();
});

test("Compsniper seller metadata and sample limits are rendered", () => {
  render(
    <TcgExplorerView
      data={{
        ...snapshot,
        offers: [
          {
            ...sale,
            printing: "Holofoil",
            sellerName: "Shop",
            sellerRating: 99,
            verifiedSeller: true,
            directSeller: false,
            goldSeller: true,
            sellerSales: 1234,
            sellerLocation: "California",
          },
        ],
      }}
    />,
  );
  expect(screen.queryByText(/Up to 250 recent sales/)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("radio", { name: "Active" }));
  expect(
    screen.queryByText(/First page of up to 50 listings/),
  ).not.toBeInTheDocument();
  expect(screen.getByText("Gold seller")).toBeInTheDocument();
  expect(screen.getByText("California")).toBeInTheDocument();
  expect(screen.getByText(/1.234 seller sales/)).toBeInTheDocument();
});

test("condition dropdown filters all variants locally and updates the summary", () => {
  render(
    <TcgExplorerView
      data={{
        ...snapshot,
        printing: "all",
        sales: [
          sale,
          {
            ...sale,
            condition: "Lightly Played",
            variant: "Reverse Holofoil",
            price: 25,
          },
        ],
      }}
    />,
  );
  fireEvent.click(screen.getByRole("radio", { name: "Active" }));
  expect(screen.getByRole("link", { name: "View on TCG" })).toHaveAttribute(
    "href",
    `https://www.tcgplayer.com/product/${snapshot.productId}`,
  );
  fireEvent.click(screen.getByRole("radio", { name: "Sold" }));
  fireEvent.click(
    screen.getByRole("button", { name: "Filter by TCG condition" }),
  );
  fireEvent.click(screen.getByRole("option", { name: /Lightly Played/ }));
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("article")).toHaveTextContent("$25.00");
  fireEvent.click(
    screen.getByRole("button", { name: "Filter by TCG condition" }),
  );
  expect(
    screen.queryByRole("option", { name: /Damaged/ }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("option", { name: "All conditions" }));
  expect(screen.getAllByRole("article")).toHaveLength(2);
  expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
  expect(mocks.fetch).not.toHaveBeenCalled();
});

test("first streamed side appears immediately, hides header, and keeps the other side loading", async () => {
  let stream!: ReadableStreamDefaultController<Uint8Array>;
  mocks.fetch.mockResolvedValue(
    new Response(
      new ReadableStream({
        start(controller) {
          stream = controller;
        },
      }),
      { headers: { "Content-Type": "application/x-ndjson" } },
    ),
  );
  const send = async (event: unknown) =>
    act(async () => {
      stream.enqueue(new TextEncoder().encode(JSON.stringify(event) + "\n"));
    });
  render(view());
  fireEvent.click(screen.getByRole("button", { name: /1 Market credit/ }));
  await waitFor(() => expect(mocks.fetch).toHaveBeenCalledTimes(1));
  expect(mocks.fetch.mock.calls[0][0]).toContain("stream=1");
  await send({ type: "started", credits: balance });
  await send({
    type: "result",
    side: "active",
    data: { ...snapshot, sales: null },
  });
  expect(
    screen.getByRole("region", { name: "TCGplayer active results" }),
  ).toBeVisible();
  expect(
    screen.queryByRole("button", { name: /1 Market credit/ }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("radio", { name: "Sold" })).toBeDisabled();
  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );
  expect(
    screen.getByRole("status", { name: "Loading sold TCG results" }),
  ).toBeInTheDocument();
  await send({
    type: "result",
    side: "sold",
    data: { ...snapshot, offers: null, offersMatched: false },
  });
  await send({ type: "complete", credits: balance });
  expect(
    screen.queryByRole("status", { name: "Loading sold TCG results" }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("article")).toHaveTextContent("$10.00");
  expect(screen.getByRole("radio", { name: "Sold" })).toBeEnabled();
  fireEvent.click(screen.getByRole("radio", { name: "Sold" }));
  expect(screen.getByRole("radio", { name: "Sold" })).toBeEnabled();
});

test("a failed second side preserves results and restores the retry header", async () => {
  const events = [
    { type: "started", credits: balance },
    {
      type: "result",
      side: "sold",
      data: { ...snapshot, offers: null, offersMatched: false },
    },
    { type: "failure", side: "active", message: "Unavailable" },
    { type: "complete", credits: balance },
  ];
  mocks.fetch.mockResolvedValue(
    new Response(events.map((event) => JSON.stringify(event)).join("\n"), {
      headers: { "Content-Type": "application/x-ndjson" },
    }),
  );
  render(view());
  fireEvent.click(screen.getByRole("button", { name: /1 Market credit/ }));
  await screen.findByRole("article");
  expect(
    screen.getByRole("button", { name: /1 Market credit/ }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/couldn't load TCG active results/),
  ).toBeInTheDocument();
  expect(screen.getByRole("radio", { name: "Active" })).toBeDisabled();
});

test("demo renders saved TCG data without a search, credits, or an unavailable header", () => {
  mocks.user = null;
  mocks.remaining = 0;
  render(
    <MemoryRouter>
      <TcgExplorerSection
        cardId="demo"
        cardName="Charizard"
        isDemo
        demoResponse={snapshot}
      />
    </MemoryRouter>,
  );
  expect(screen.getByRole("article")).toHaveTextContent("$10.00");
  expect(screen.queryByText(/demo has no saved/)).not.toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "1 Market credit" }),
  ).not.toBeInTheDocument();
  expect(mocks.fetch).not.toHaveBeenCalled();
  expect(mocks.update).not.toHaveBeenCalled();
});

test("demo without saved TCG data stays unavailable and never searches", () => {
  render(
    <MemoryRouter>
      <TcgExplorerSection cardId="demo" cardName="Charizard" isDemo />
    </MemoryRouter>,
  );
  expect(
    screen.getByText(/demo has no saved TCGplayer results/),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "1 Market credit" }),
  ).not.toBeInTheDocument();
  expect(mocks.fetch).not.toHaveBeenCalled();
});

test("falls back to single mode on narrow screens and restores dual on widening", () => {
  const viewport = stubViewportMatchMedia({ dual: true, compact: false });
  render(<TcgExplorerView data={snapshot} />);
  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );
  expect(screen.getByRole("radio", { name: "Sold" })).not.toBeChecked();
  act(() => {
    viewport.set({ dual: false, compact: true });
  });
  expect(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).queryByRole("radio", { name: "Both" }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("radio", { name: "Sold" })).toBeChecked();
  act(() => {
    viewport.set({ dual: true, compact: false });
  });
  expect(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).getByRole("radio", { name: "Both" }),
  ).toBeChecked();
});

test("keeps item expansion attached to the original row after sorting and filtering", () => {
  const clientWidth = vi
    .spyOn(HTMLElement.prototype, "clientWidth", "get")
    .mockReturnValue(100);
  const scrollWidth = vi
    .spyOn(HTMLElement.prototype, "scrollWidth", "get")
    .mockReturnValue(300);
  try {
    const { container } = render(
      <TcgExplorerView
        data={{
          ...snapshot,
          sales: [
            {
              ...sale,
              price: 30,
              condition: "Lightly Played",
              soldDate: "2026-10-01T12:00:00Z",
            },
            { ...sale, price: 20, soldDate: "2026-10-02T12:00:00Z" },
            { ...sale, price: 10, soldDate: "2026-10-03T12:00:00Z" },
          ],
        }}
      />,
    );
    const rows = () => Array.from(container.querySelectorAll("article"));
    const expandedRow = rows()[1];
    const results = container.querySelector<HTMLDivElement>(
      ".marketplace-listings__results",
    )!;
    const selectSort = (label: string) => {
      fireEvent.click(
        screen.getByRole("button", { name: "Sort TCG listings" }),
      );
      fireEvent.click(screen.getByRole("option", { name: label }));
    };
    results.scrollTop = 300;
    fireEvent.click(
      within(expandedRow).getByRole("button", { name: "Expand listing title" }),
    );
    selectSort("Price: low–high");
    expect(results.scrollTop).toBe(0);
    expect(rows()[1]).toBe(expandedRow);
    expect(expandedRow).toHaveClass("marketplace-listings__result--expanded");
    results.scrollTop = 200;
    fireEvent.click(
      screen.getByRole("button", { name: "Filter by TCG condition" }),
    );
    fireEvent.click(screen.getByRole("option", { name: /Near Mint/ }));
    expect(results.scrollTop).toBe(0);
    selectSort("Price: high–low");
    expect(rows()[0]).toBe(expandedRow);
    expect(expandedRow).toHaveClass("marketplace-listings__result--expanded");
    expect(rows()[1]).not.toHaveClass("marketplace-listings__result--expanded");
  } finally {
    clientWidth.mockRestore();
    scrollWidth.mockRestore();
  }
});

test("keeps the TCG link in the Active panel header in single and dual views", () => {
  render(<TcgExplorerView data={snapshot} initialSide="active" />);
  const assertActiveLink = () => {
    const panel = screen.getByRole("region", {
      name: "TCGplayer active results",
    });
    const link = within(panel).getByRole("link", {
      name: "View on TCG",
    });
    expect(link.closest("header")).toContainElement(
      within(panel).getByRole("heading", { name: /Active.*0 results/ }),
    );
    expect(screen.getAllByRole("link", { name: "View on TCG" })).toHaveLength(
      1,
    );
  };
  assertActiveLink();
  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );
  assertActiveLink();
  expect(
    within(
      screen.getByRole("region", { name: "TCGplayer sold results" }),
    ).queryByRole("link", { name: "View on TCG" }),
  ).not.toBeInTheDocument();
});

test("provider rate limiting disables TCG search for 15 seconds", async () => {
  const events = [
    { type: "started", credits: balance },
    {
      type: "failure",
      side: "sold",
      message: "Rate limited",
      rateLimited: true,
    },
    {
      type: "failure",
      side: "active",
      message: "Rate limited",
      rateLimited: true,
    },
    { type: "error", message: "Search failed" },
  ];
  mocks.fetch.mockResolvedValueOnce(
    new Response(
      events.map((event) => JSON.stringify(event)).join("\n") + "\n",
      {
        headers: { "Content-Type": "application/x-ndjson" },
      },
    ),
  );
  render(view());
  vi.useFakeTimers();
  try {
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));
    });
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Experiencing issues right now. Please try again later.",
    );
    const button = screen.getByRole("button", { name: "1 Market credit" });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(mocks.fetch).toHaveBeenCalledTimes(1);
    await act(async () => {
      vi.advanceTimersByTime(14_999);
    });
    expect(button).toBeDisabled();
    await act(async () => {
      vi.advanceTimersByTime(1);
    });
    expect(button).toBeEnabled();
  } finally {
    vi.useRealTimers();
  }
});
