import { DEMO_SOURCE_CARD_ID } from "../../../shared/demoCard";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter, Route, Routes, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import { beforeEach, expect, test, vi } from "vitest";
import type { PokemonCard } from "../../types/pokemon";
import type { GrokRequestState } from "../../utils/grok/grokClient";
import PokemonDetails from "./PokemonDetails";

const mocks = vi.hoisted(() => ({
  disableCardAiAnalysis: false,
  authLoading: false,
  authUser: { uid: "user-1" } as { uid: string } | null,
  askGrok: vi.fn(),
  creditsRemaining: 10,
  authenticatedFetch: vi.fn(),
  ebayCreditsRemaining: 10,
  ebayCreditsLoading: false,
  updateEbayCredits: vi.fn(),
  refreshEbayCredits: vi.fn(),
  fetchCardById: vi.fn(),
  fetchCardPriceHistory: vi.fn(),
  fetchMarketPriceHistory: vi.fn(),
  refreshCardPopulation: vi.fn(),
  hasSubscription: true,
  loadingSubscription: false,
  updateSubscription: vi.fn(),
  refreshSubscription: vi.fn(),
}));

const subscription = {
  bonusCreditsRemaining: 0,
  bonusCreditsTotal: 0,
  bonusCreditsUsed: 0,
  cancelAtPeriodEnd: false,
  membershipCreditsRemaining: 10,
  membershipCreditsTotal: 10,
  membershipCreditsUsed: 0,
  planId: "free" as "free" | "basic" | "pro",
  planName: "Free",
  status: "active" as const,
};

function buildCard(id: string, name: string): PokemonCard {
  return {
    id,
    image: `${id}.png`,
    name,
    number: "58/102",
    rarity: "Common",
    set: {
      id: "base1",
      name: "Base Set",
    },
    pokeTrace: {
      currency: "USD",
      marketplaceUrls: {},
      prices: {},
      variant: "Normal",
      variants: [{ id, name: "Normal" }],
    },
  };
}

vi.mock("../../config/cardFeatures", () => ({
  get DISABLE_CARD_AI_ANALYSIS() {
    return mocks.disableCardAiAnalysis;
  },
}));

vi.mock("../../utils/grok/grokClient", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("../../utils/grok/grokClient")>();
  return {
    ...original,
    askGrok: mocks.askGrok,
  };
});

vi.mock("../../services/cardApi", () => ({
  fetchCardById: mocks.fetchCardById,
  fetchCardPriceHistory: mocks.fetchCardPriceHistory,
  fetchMarketPriceHistory: mocks.fetchMarketPriceHistory,
  refreshCardPopulation: mocks.refreshCardPopulation,
}));

vi.mock("../../services/pokeTraceSets", () => ({
  loadPokeTraceSet: vi
    .fn()
    .mockResolvedValue({ cards: [], salesLeaders: { total: null } }),
}));

vi.mock("../../context/authContextValue", () => ({
  useAuth: () => ({
    loading: mocks.authLoading,
    logout: vi.fn(),
    user: mocks.authUser,
  }),
}));

vi.mock("../../subscriptions", () => ({
  useCredits: () => ({
    creditMessage: null,
    creditsRemaining: mocks.creditsRemaining,
    updatingCredits: false,
  }),
  useMembershipSubscription: () => ({
    loadingSubscription: mocks.loadingSubscription,
    subscription: mocks.hasSubscription ? subscription : null,
    updateSubscription: mocks.updateSubscription,
    refreshSubscription: mocks.refreshSubscription,
  }),
}));

vi.mock("../../utils/authenticatedFetch", () => ({
  authenticatedFetch: mocks.authenticatedFetch,
}));

vi.mock("../../ebay/useEbayCredits", () => ({
  useEbayCredits: () => ({
    credits: {
      creditsRemaining: mocks.ebayCreditsRemaining,
      planId: "free",
    },
    loading: mocks.ebayCreditsLoading,
    error: "",
    updateCredits: mocks.updateEbayCredits,
    refreshCredits: mocks.refreshEbayCredits,
  }),
}));

vi.mock("../../context/watchlistCacheContextValue", () => ({
  useWatchlistCache: () => ({
    isItemUpdating: () => false,
    isItemSaved: () => false,
    loadingReferences: false,
    referencesError: null,
  }),
}));
vi.mock("../../hooks/useWatchlist", () => ({
  useWatchlist: () => ({ setWatched: vi.fn() }),
}));

vi.mock("../../context/portfolioCacheContextValue", () => ({
  usePortfolioCache: () => ({
    isItemUpdating: () => false,
    isCardSaved: () => false,
    loadingPortfolioReferences: false,
    portfolioReferencesError: null,
  }),
}));

vi.mock("../../hooks/pokemonPortfolio", () => ({
  usePokemonPortfolio: () => ({
    removePokemonFromPortfolio: vi.fn(),
    savePokemonToPortfolio: vi.fn(),
  }),
}));

vi.mock("../../components/loginmodal/Loginmodal", () => ({
  default: () => null,
}));

vi.mock("./components/CardFeatureHeader", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("./components/CardFeatureHeader")>();
  return {
    CARD_FEATURE_VARIANTS_ID: "card-feature-variants",
    CardFeatureHeader: (
      props: Parameters<typeof actual.CardFeatureHeader>[0],
    ) => {
      if (props.label === "Sold & active")
        return <actual.CardFeatureHeader {...props} />;
      const {
        actionLabel,
        actionDisabled,
        actionHidden,
        actionLoading,
        label,
        onAction,
      }: {
        actionLabel?: string;
        actionDisabled?: boolean;
        actionHidden?: boolean;
        actionLoading?: boolean;
        label: string;
        onAction?: () => void;
      } = props;
      return (
        <header>
          <span>{label}</span>
          {props.errorMessage && <p role="alert">{props.errorMessage}</p>}
          {onAction && !actionHidden && (
            <button
              data-testid="feature-action"
              data-credit-label={actionLabel}
              type="button"
              disabled={actionDisabled || actionLoading}
              aria-busy={actionLoading}
              onClick={onAction}
            >
              {actionLoading ? `Loading ${label}` : `Open ${label}`}
            </button>
          )}
          {actionLoading && props.actionLoadingMessage && (
            <p role="status">{props.actionLoadingMessage}</p>
          )}
        </header>
      );
    },
  };
});

function featureButton(name: string) {
  return screen.getByRole("button", {
    name: name === "Grading" ? /^GradingPSA/ : new RegExp(`^${name}`),
  });
}

function ResponseView({
  emptyLabel,
  grokRequest,
  testId,
}: {
  emptyLabel: string;
  grokRequest: GrokRequestState;
  testId: string;
}) {
  return <div data-testid={testId}>{grokRequest.response || emptyLabel}</div>;
}

vi.mock("./views/CollectorAnalysis/CollectorAnalysisView", () => ({
  default: ({ grokRequest }: { grokRequest: GrokRequestState }) => (
    <ResponseView
      emptyLabel="No collector response"
      grokRequest={grokRequest}
      testId="collector-response"
    />
  ),
}));

vi.mock("./views/WorthGrading/WorthGradingView", () => ({
  WorthGradingView: ({ grokRequest }: { grokRequest: GrokRequestState }) => (
    <ResponseView
      emptyLabel="No grading response"
      grokRequest={grokRequest}
      testId="grading-response"
    />
  ),
}));

vi.mock("./views/MarketAnalysis/MarketAnalysisView", () => ({
  MarketAnalysisView: ({ grokRequest }: { grokRequest: GrokRequestState }) => (
    <div>
      <span data-testid="market-price-response">
        {grokRequest.response || "No market price response"}
      </span>
    </div>
  ),
}));

vi.mock("./views/EbaySold/EbaySoldView", () => ({
  default: ({
    response,
    children,
  }: {
    response: { label: string } | null;
    children?: ReactNode;
  }) => (
    <>
      {children}
      {response && <div data-testid="ebay-response">{response.label}</div>}
    </>
  ),
}));

function TestRoutes() {
  const navigate = useNavigate();

  return (
    <>
      <button type="button" onClick={() => navigate("/card/card-b")}>
        Open next card
      </button>
      <Routes>
        <Route path="/card/:id" element={<PokemonDetails />} />
        <Route path="/profile" element={<span>Profile page</span>} />
      </Routes>
    </>
  );
}

beforeEach(() => {
  mocks.disableCardAiAnalysis = false;
  subscription.planId = "free";
  mocks.authLoading = false;
  mocks.authUser = { uid: "user-1" };
  mocks.creditsRemaining = 10;
  mocks.askGrok.mockReset();
  mocks.ebayCreditsRemaining = 10;
  mocks.ebayCreditsLoading = false;
  mocks.authenticatedFetch.mockReset();
  mocks.updateEbayCredits.mockReset();
  mocks.refreshEbayCredits.mockReset().mockResolvedValue(undefined);
  mocks.authenticatedFetch.mockImplementation(
    async () =>
      new Response(
        JSON.stringify({
          data: {
            label: "Ebay response",
            sold: { items: [] },
            active: { items: [] },
          },
          credits: { creditsRemaining: 9, version: 1 },
          fromDatabase: false,
        }),
      ),
  );
  mocks.fetchCardById.mockReset();
  mocks.fetchCardPriceHistory.mockReset();
  mocks.fetchMarketPriceHistory.mockReset();
  mocks.refreshCardPopulation.mockReset();
  mocks.refreshCardPopulation.mockImplementation(async (cardId: string) =>
    buildCard(cardId, "Card"),
  );
  mocks.hasSubscription = true;
  mocks.loadingSubscription = false;
  mocks.updateSubscription.mockReset();
  mocks.refreshSubscription.mockReset();

  mocks.fetchCardById.mockImplementation(async (cardId: string) =>
    cardId === "card-a"
      ? buildCard("card-a", "Pikachu")
      : cardId === "demo"
        ? buildCard(DEMO_SOURCE_CARD_ID, "Demo card")
        : buildCard("card-b", "Raichu"),
  );
  mocks.fetchMarketPriceHistory.mockImplementation(async (cardId: string) => ({
    cardId,
    market: "US",
    condition: "NEAR_MINT",
    currency: "USD",
    fetchedAt: "2026-09-19T10:00:00.000Z",
    period: "1y",
    series: {},
    stale: false,
  }));
  mocks.fetchCardPriceHistory.mockImplementation(async (cardId: string) => ({
    cardId,
    days: 9,
    snapshots: [],
  }));
  mocks.askGrok.mockImplementation(async (feature: string) => ({
    fromDatabase: false,
    ok: true,
    subscription,
    text: `${feature} response`,
  }));
});

test("shows links to the card directory and current set in the breadcrumb", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  const breadcrumb = await screen.findByRole("navigation", {
    name: "Breadcrumb",
  });

  expect(breadcrumb.closest(".details-page")).toHaveClass(
    "card-view--poketrace",
  );
  expect(
    within(breadcrumb).getByRole("link", { name: "Cards" }),
  ).toHaveAttribute("href", "/explore");
  expect(
    await within(breadcrumb).findByRole("link", { name: "Base Set" }),
  ).toHaveAttribute("href", "/set?set=Base%20Set");
  expect(within(breadcrumb).getByText("Pikachu")).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("calculator-only mode replaces card AI tabs without changing marketplace tabs", async () => {
  mocks.disableCardAiAnalysis = true;
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  const calculatorTab = await screen.findByRole("button", {
    name: "Grading calculator",
  });
  expect(calculatorTab).toHaveStyle({
    "--feature-accent": "var(--custom-color-pink)",
  });
  expect(
    screen.queryByRole("button", { name: /^Collector Insights/ }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: /^Market Analysis/ }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Grading" }),
  ).not.toBeInTheDocument();
  expect(document.querySelectorAll(".grading-calculator")).toHaveLength(1);
  fireEvent.click(calculatorTab);
  expect(
    screen.getByRole("region", { name: "Grading calculator" }),
  ).toBeVisible();
  fireEvent.change(screen.getByLabelText("Raw market value"), {
    target: { value: "100" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Available on TCG" }));
  expect(
    screen.queryByRole("region", { name: "Grading calculator" }),
  ).not.toBeInTheDocument();
  fireEvent.click(calculatorTab);
  expect(screen.getByLabelText("Raw market value")).toHaveValue(100);
  fireEvent.click(screen.getByRole("button", { name: "Available on Ebay" }));
  expect(
    screen.getByRole("button", { name: "Available on Ebay" }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(mocks.askGrok).not.toHaveBeenCalled();
});

test.each([
  ["Grading", "Building grading report..."],
  ["Collector Insights", "Building collector report..."],
  ["Market Analysis", "Building market report..."],
])("shows %s loading text inside its header", async (feature, message) => {
  let resolveRequest!: (value: unknown) => void;
  mocks.askGrok.mockReturnValue(
    new Promise((resolve) => {
      resolveRequest = resolve;
    }),
  );
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  await screen.findByTestId("feature-action");
  expect(screen.queryByText(message)).not.toBeInTheDocument();
  fireEvent.click(featureButton(feature));
  fireEvent.click(screen.getByTestId("feature-action"));
  const status = await screen.findByText(message);
  expect(
    screen.getByTestId("feature-action").closest("header"),
  ).toContainElement(status);
  expect(screen.getAllByText(message)).toHaveLength(1);
  await act(async () => resolveRequest({ ok: false, status: 502 }));
  expect(screen.queryByText(message)).not.toBeInTheDocument();
  expect(
    screen.getByTestId("feature-action").closest("header"),
  ).toContainElement(screen.getByRole("alert"));
});

test.each(["Grading", "Collector Insights", "Market Analysis"])(
  "keeps the %s request error inside its header",
  async (feature) => {
    mocks.askGrok.mockResolvedValue({ ok: false, status: 502 });
    render(
      <MemoryRouter initialEntries={["/card/card-a"]}>
        <TestRoutes />
      </MemoryRouter>,
    );
    await screen.findByTestId("feature-action");
    fireEvent.click(featureButton(feature));
    fireEvent.click(screen.getByTestId("feature-action"));
    const alert = await screen.findByRole("alert");
    expect(
      screen.getByTestId("feature-action").closest("header"),
    ).toContainElement(alert);
    expect(screen.getAllByRole("alert")).toHaveLength(1);
  },
);

test("places the card number between the title and rarity without repeating the set", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  const title = await screen.findByRole("heading", {
    name: "Pikachu",
    level: 1,
  });
  const number = screen.getByLabelText("Card number 058/102");
  const rarity = screen.getByText("Common");

  expect(title.compareDocumentPosition(number)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(number.compareDocumentPosition(rarity)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  const cardDetails = title.closest(".details-page__primary") as HTMLElement;
  expect(within(cardDetails).getAllByText("Base Set")).toHaveLength(1);
});

test("keeps the embedded card search open while using its controls", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(screen.getByRole("button", { name: "Next card" }));

  const dialog = await screen.findByRole("dialog", { name: "Switch card" });
  const filtersButton = screen.getByRole("button", {
    name: "Search filters",
  });
  fireEvent.mouseDown(filtersButton);
  fireEvent.click(filtersButton);

  const minimumPrice = screen.getByRole("spinbutton", {
    name: "Minimum price",
  });
  fireEvent.change(minimumPrice, { target: { value: "25" } });
  const clearFilters = screen.getByRole("button", { name: "Clear filters" });
  fireEvent.mouseDown(clearFilters);
  fireEvent.click(clearFilters);

  expect(minimumPrice).not.toBeInTheDocument();
  expect(filtersButton).toHaveAttribute("aria-expanded", "false");
  expect(dialog).toBeInTheDocument();
});

test("closes the embedded card search with its visible close button", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  const trigger = screen.getByRole("button", { name: "Next card" });
  trigger.focus();
  fireEvent.click(trigger);

  expect(
    await screen.findByRole("dialog", { name: "Switch card" }),
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Close card search" }));

  expect(
    screen.queryByRole("dialog", { name: "Switch card" }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Next card" })).toHaveFocus();
});

test("shows regular loading instead of locked content while the demo card loads", async () => {
  mocks.authUser = null;
  mocks.hasSubscription = false;
  let resolveCard!: (card: PokemonCard) => void;
  mocks.fetchCardById.mockReturnValue(
    new Promise<PokemonCard>((resolve) => {
      resolveCard = resolve;
    }),
  );
  render(
    <MemoryRouter initialEntries={["/card/demo"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  expect(
    screen.getByRole("status", { name: "Loading marketplace price history" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("status", { name: "Loading graded prices" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByText("Available with Basic or Pro membership."),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("status", { name: "Loading market data" }),
  ).not.toBeInTheDocument();
  expect(mocks.fetchMarketPriceHistory).not.toHaveBeenCalled();
  const loadingPage = screen
    .getByRole("heading", { name: "Loading card…", level: 1 })
    .closest("article")!;
  expect(loadingPage).toHaveClass("details-page");
  expect(
    loadingPage.querySelector(".details-page__media .card-view__loading-image"),
  ).toBeInTheDocument();
  expect(
    loadingPage.querySelector(".details-page__content .poketrace-market"),
  ).toBeInTheDocument();
  await act(async () => {
    resolveCard(buildCard(DEMO_SOURCE_CARD_ID, "Demo card"));
  });
  expect(
    await screen.findByRole("heading", { name: "Demo card", level: 1 }),
  ).toBeVisible();
  expect(
    screen
      .getByRole("heading", { name: "Demo card", level: 1 })
      .closest("article"),
  ).toBe(loadingPage);
});

test("loads a regular card with in-box market loaders instead of a full-page overlay", async () => {
  subscription.planId = "basic";
  mocks.fetchCardById.mockReturnValue(new Promise<PokemonCard>(() => {}));
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  expect(
    screen.getByRole("status", { name: "Loading marketplace price history" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("status", { name: "Loading graded prices" }),
  ).toBeInTheDocument();
  expect(screen.queryByText("No price data")).not.toBeInTheDocument();
  expect(
    screen.queryByText("Available with Basic or Pro membership."),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("status", { name: "Loading market data" }),
  ).not.toBeInTheDocument();
});

test("shows membership pricing at the bottom of the demo card page", async () => {
  render(
    <MemoryRouter initialEntries={["/card/demo"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  expect(
    await screen.findByRole("heading", { name: "Compare plans" }),
  ).toBeVisible();
  expect(
    screen.queryByRole("button", { name: "Current plan" }),
  ).not.toBeInTheDocument();
  expect(
    screen.getByText("Current plan", {
      selector: ".pricing-bar__current-indicator",
    }),
  ).toBeVisible();
  expect(screen.getByRole("button", { name: "Choose Basic" })).toBeVisible();
});

test("contains focus and lets autocomplete dismiss itself before the dialog", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(screen.getByRole("button", { name: "Next card" }));

  const dialog = await screen.findByRole("dialog", { name: "Switch card" });
  const closeButton = screen.getByRole("button", {
    name: "Close card search",
  });
  const filtersButton = screen.getByRole("button", { name: "Search filters" });

  filtersButton.focus();
  fireEvent.keyDown(filtersButton, { key: "Tab" });
  expect(closeButton).toHaveFocus();

  fireEvent.click(filtersButton);
  const rarityInput = screen.getByRole("combobox", {
    name: "Filter by rarity",
  });
  fireEvent.focus(rarityInput);
  expect(
    screen.getByRole("listbox", { name: "Rarity suggestions" }),
  ).toBeInTheDocument();

  fireEvent.keyDown(rarityInput, { key: "Escape" });
  expect(dialog).toBeInTheDocument();
  expect(
    screen.queryByRole("listbox", { name: "Rarity suggestions" }),
  ).not.toBeInTheDocument();

  fireEvent.keyDown(rarityInput, { key: "Escape" });
  expect(
    screen.queryByRole("dialog", { name: "Switch card" }),
  ).not.toBeInTheDocument();
});

test("enables feature actions after authentication and subscription loading", async () => {
  mocks.authLoading = true;
  mocks.authUser = null;
  mocks.hasSubscription = false;
  mocks.loadingSubscription = true;

  const renderView = () => (
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>
  );
  const { rerender } = render(renderView());

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(screen.getByRole("button", { name: /^Market Analysis/ }));
  let actionButton = screen.getByRole("button", {
    name: "Loading Market Analysis",
  });

  expect(actionButton).toBeDisabled();
  expect(actionButton).toHaveAttribute("aria-busy", "true");

  mocks.authLoading = false;
  mocks.authUser = { uid: "user-1" };
  rerender(renderView());

  actionButton = screen.getByRole("button", {
    name: "Loading Market Analysis",
  });
  expect(actionButton).toBeDisabled();

  mocks.hasSubscription = true;
  mocks.loadingSubscription = false;
  rerender(renderView());

  actionButton = screen.getByRole("button", {
    name: "Open Market Analysis",
  });
  expect(actionButton).toBeEnabled();
  expect(actionButton).toHaveAttribute("aria-busy", "false");
});

test("sends a user with no credits to the profile page", async () => {
  mocks.creditsRemaining = 0;

  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  const action = await screen.findByTestId("feature-action");
  expect(action).toBeEnabled();

  fireEvent.click(action);

  expect(await screen.findByText("Profile page")).toBeVisible();
});

test("offers a top-up for grading with one credit while other features remain affordable", async () => {
  mocks.creditsRemaining = 1;
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  const action = await screen.findByTestId("feature-action");
  expect(action).toHaveAttribute("data-credit-label", "1 AI credit");
  expect(action).toBeEnabled();

  fireEvent.click(featureButton("Grading"));
  expect(screen.getByTestId("feature-action")).toHaveAttribute(
    "data-credit-label",
    "Add credits",
  );
  fireEvent.click(screen.getByTestId("feature-action"));

  expect(await screen.findByText("Profile page")).toBeVisible();
  expect(mocks.askGrok).not.toHaveBeenCalled();
});

test("offers grading for two credits when the balance is exactly two", async () => {
  mocks.creditsRemaining = 2;
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByTestId("feature-action");
  fireEvent.click(featureButton("Grading"));
  const action = screen.getByTestId("feature-action");
  expect(action).toHaveAttribute("data-credit-label", "2 AI credits");
  expect(action).toBeEnabled();
  fireEvent.click(action);

  await waitFor(() => {
    expect(mocks.askGrok).toHaveBeenCalledWith(
      "worth_grading",
      expect.any(Object),
    );
  });
});

test.each(["Grading", "Collector Insights", "Market Analysis"])(
  "%s refreshes a stale balance after a credit rejection and offers a top-up",
  async (feature) => {
    mocks.askGrok.mockResolvedValue({
      ok: false,
      status: 409,
      error: "Unavailable",
    });
    mocks.refreshSubscription.mockImplementation(async () => {
      mocks.creditsRemaining = 0;
      return { ...subscription, membershipCreditsRemaining: 0 };
    });

    render(
      <MemoryRouter initialEntries={["/card/card-a"]}>
        <TestRoutes />
      </MemoryRouter>,
    );

    await screen.findByTestId("feature-action");
    fireEvent.click(featureButton(feature));
    fireEvent.click(screen.getByTestId("feature-action"));

    await waitFor(() => {
      expect(mocks.refreshSubscription).toHaveBeenCalledTimes(1);
      expect(screen.getByTestId("feature-action")).toHaveAttribute(
        "data-credit-label",
        "Add credits",
      );
      expect(screen.getByTestId("feature-action")).toBeEnabled();
    });
    expect(mocks.askGrok).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByTestId("feature-action"));
    expect(await screen.findByText("Profile page")).toBeVisible();
  },
);

test("does not refresh the balance for an unrelated analysis failure", async () => {
  mocks.askGrok.mockResolvedValue({
    ok: false,
    status: 502,
    error: "Unavailable",
  });
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByTestId("feature-action");
  fireEvent.click(featureButton("Grading"));
  fireEvent.click(screen.getByTestId("feature-action"));

  await waitFor(() => {
    expect(mocks.askGrok).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("feature-action")).toHaveAttribute(
      "aria-busy",
      "false",
    );
  });
  expect(mocks.refreshSubscription).not.toHaveBeenCalled();
});

test("shows market loading while fetching a variant and reuses the result", async () => {
  const cardA = buildCard("card-a", "Pikachu");
  cardA.pokeTrace.prices = { tcgplayer: { NEAR_MINT: { avg: 10 } } };
  cardA.pokeTrace.variants = [
    { id: "card-a", name: "Normal" },
    { id: "card-b", name: "Holofoil" },
  ];
  const cardB = buildCard("card-b", "Raichu");
  cardB.pokeTrace.prices = { tcgplayer: { NEAR_MINT: { avg: 20 } } };
  cardB.pokeTrace.variant = "Holofoil";
  cardB.pokeTrace.variants = cardA.pokeTrace.variants;
  let resolveCardB!: (card: PokemonCard) => void;
  const cardBRequest = new Promise<PokemonCard>((resolve) => {
    resolveCardB = resolve;
  });
  mocks.fetchCardById.mockImplementation((cardId: string) =>
    cardId === "card-a" ? Promise.resolve(cardA) : cardBRequest,
  );

  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(screen.getByRole("radio", { name: "Holofoil" }));
  expect(
    screen.getByRole("heading", { name: "Pikachu", level: 1 }),
  ).toBeInTheDocument();
  const variantLoading = screen.getByRole("status", {
    name: "Loading market data",
  });
  expect(variantLoading).toBeInTheDocument();
  expect(variantLoading.closest(".poketrace-market")).not.toBeNull();
  expect(
    screen.queryByRole("status", { name: "Loading Ebay prices" }),
  ).not.toBeInTheDocument();
  expect(screen.queryByText(/Loading Pok/)).not.toBeInTheDocument();

  await act(async () => {
    resolveCardB(cardB);
    await cardBRequest;
  });
  await screen.findByRole("heading", { name: "Raichu", level: 1 });

  expect(
    mocks.fetchCardById.mock.calls.filter(([cardId]) => cardId === "card-b"),
  ).toHaveLength(1);
});

test("keeps navigation details visible while the complete card loads", async () => {
  const navigationCard = buildCard("card-a", "Cached Pikachu");
  navigationCard.pokeTrace.prices = {
    tcgplayer: { NEAR_MINT: { avg: 10 } },
  };
  const completeCard = buildCard("card-a", "Complete Pikachu");
  let resolveRequest!: (card: PokemonCard) => void;
  mocks.fetchCardById.mockReturnValue(
    new Promise<PokemonCard>((resolve) => {
      resolveRequest = resolve;
    }),
  );

  render(
    <MemoryRouter
      initialEntries={[
        { pathname: "/card/card-a", state: { card: navigationCard } },
      ]}
    >
      <TestRoutes />
    </MemoryRouter>,
  );

  expect(
    screen.getByRole("heading", { name: "Cached Pikachu", level: 1 }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("status", { name: "Loading complete card details" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("status", { name: "Loading market data" }),
  ).not.toBeInTheDocument();
  expect(screen.getByText("$10.00")).toBeInTheDocument();
  expect(
    screen.getByRole("status", { name: "Loading Ebay prices" }),
  ).toBeInTheDocument();
  expect(
    screen.getAllByText("Available with Basic or Pro membership."),
  ).toHaveLength(2);
  expect(screen.queryAllByText("No price data")).toHaveLength(0);
  expect(screen.queryByText("No graded prices")).not.toBeInTheDocument();
  expect(screen.queryByText(/Loading Pok/)).not.toBeInTheDocument();

  resolveRequest(completeCard);
  await screen.findByRole("heading", { name: "Complete Pikachu", level: 1 });
  expect(
    screen.queryByRole("status", { name: "Loading complete card details" }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("status", { name: "Loading market data" }),
  ).not.toBeInTheDocument();
  expect(screen.getAllByText("No price data")).toHaveLength(3);
  expect(
    screen.getAllByText("Available with Basic or Pro membership."),
  ).toHaveLength(2);
});

test("keeps navigation data and offers retry when complete card loading fails", async () => {
  const navigationCard = buildCard("card-a", "Cached Pikachu");
  navigationCard.pokeTrace.prices = {
    tcgplayer: { NEAR_MINT: { avg: 10 } },
  };
  const completeCard = buildCard("card-a", "Complete Pikachu");
  mocks.fetchCardById
    .mockRejectedValueOnce(new Error("Temporary failure"))
    .mockResolvedValueOnce(completeCard);

  render(
    <MemoryRouter
      initialEntries={[
        { pathname: "/card/card-a", state: { card: navigationCard } },
      ]}
    >
      <TestRoutes />
    </MemoryRouter>,
  );

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Card details couldn’t be refreshed.",
  );
  expect(screen.getByText("$10.00")).toBeInTheDocument();
  expect(screen.queryAllByText("No price data")).toHaveLength(0);

  fireEvent.click(screen.getByRole("button", { name: "Retry" }));

  await screen.findByRole("heading", { name: "Complete Pikachu", level: 1 });
  expect(mocks.fetchCardById).toHaveBeenCalledTimes(2);
});

test("Market Analysis fetches the stored market report", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(screen.getByRole("button", { name: /^Market Analysis/ }));
  fireEvent.click(screen.getByRole("button", { name: "Open Market Analysis" }));

  await waitFor(() => {
    expect(screen.getByTestId("market-price-response")).toHaveTextContent(
      "market_analysis response",
    );
  });
  expect(mocks.askGrok).toHaveBeenCalledWith(
    "market_analysis",
    expect.objectContaining({
      cardId: "card-a",
      cardName: "Pikachu",
      cardNumber: "58/102",
      setName: "Base Set",
    }),
  );
  expect(mocks.askGrok.mock.calls[0]?.[1]).not.toHaveProperty("variantName");
});

test("Worth Grading sends the normalized active variant", async () => {
  const activeCard = buildCard("card-a", "Pikachu");
  activeCard.pokeTrace.variant = "  1st_Edition  ";
  activeCard.pokeTrace.variants = [
    { id: "card-a", name: "1st Edition" },
    { id: "card-b", name: "Unlimited" },
  ];
  mocks.fetchCardById.mockResolvedValue(activeCard);

  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(featureButton("Grading"));
  const openGradingButton = screen.getByRole("button", {
    name: "Open Grading",
  });
  await waitFor(() => expect(openGradingButton).toBeEnabled(), {
    timeout: 2_000,
  });
  fireEvent.click(openGradingButton);

  await waitFor(() => {
    expect(mocks.askGrok).toHaveBeenCalledWith(
      "worth_grading",
      expect.objectContaining({
        cardId: "card-a",
        cardName: "Pikachu",
        cardNumber: "58/102",
        setName: "Base Set",
        variantName: "1st edition",
      }),
    );
  });
});

test("Ebay data survives feature switches and clears for a new card", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));

  await waitFor(() => {
    expect(screen.getByTestId("ebay-response")).toHaveTextContent(
      "Ebay response",
    );
  });

  fireEvent.click(screen.getByRole("button", { name: /Collector Insights/ }));
  expect(screen.getByTestId("ebay-response")).not.toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Available on Ebay" }));
  expect(screen.getByTestId("ebay-response")).toBeVisible();
  expect(screen.getByTestId("ebay-response")).toHaveTextContent(
    "Ebay response",
  );
  expect(mocks.authenticatedFetch).toHaveBeenCalledTimes(1);

  fireEvent.click(screen.getByRole("button", { name: "Open next card" }));
  await screen.findByRole("heading", { name: "Raichu", level: 1 });

  expect(screen.queryByTestId("ebay-response")).not.toBeInTheDocument();
  expect(mocks.authenticatedFetch).toHaveBeenCalledTimes(1);
});

test("feature responses survive view switches and clear for a new card", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  await screen.findByRole("heading", { name: "Pikachu", level: 1 });

  fireEvent.click(screen.getByRole("button", { name: /Collector Insights/ }));
  fireEvent.click(
    screen.getByRole("button", { name: "Open Collector Insights" }),
  );
  await waitFor(() => {
    expect(screen.getByTestId("collector-response")).toHaveTextContent(
      "collector_analysis response",
    );
  });

  fireEvent.click(featureButton("Grading"));
  const openGradingButton = screen.getByRole("button", {
    name: "Open Grading",
  });
  await waitFor(() => expect(openGradingButton).toBeEnabled(), {
    timeout: 2_000,
  });
  fireEvent.click(openGradingButton);
  await waitFor(() => {
    expect(screen.getByTestId("grading-response")).toHaveTextContent(
      "worth_grading response",
    );
  });

  fireEvent.click(screen.getByRole("button", { name: /Collector Insights/ }));
  expect(screen.getByTestId("collector-response")).toHaveTextContent(
    "collector_analysis response",
  );
  expect(mocks.askGrok).toHaveBeenCalledTimes(2);

  fireEvent.click(screen.getByRole("button", { name: "Open next card" }));
  await screen.findByRole("heading", { name: "Raichu", level: 1 });
  fireEvent.click(screen.getByRole("button", { name: /Collector Insights/ }));

  await waitFor(() => {
    expect(screen.getByTestId("collector-response")).toHaveTextContent(
      "No collector response",
    );
  });
  expect(
    screen.getByRole("button", { name: "Open Collector Insights" }),
  ).toBeEnabled();
  expect(mocks.askGrok).toHaveBeenCalledTimes(2);
});

test.each(["card-a", "demo"])(
  "rejects a fetched card whose ID does not match route %s",
  async (routeId) => {
    mocks.fetchCardById.mockResolvedValue(buildCard("card-b", "Wrong card"));
    render(
      <MemoryRouter initialEntries={[`/card/${routeId}`]}>
        <TestRoutes />
      </MemoryRouter>,
    );
    expect(await screen.findByRole("heading", { name: "Oops" })).toBeVisible();
    expect(screen.queryByText("Wrong card")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Home" })).toBeEnabled();
  },
);

test("opens the Ebay tab in the shared feature layout without an automatic request", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );

  const title = await screen.findByRole("heading", {
    name: "Pikachu",
    level: 1,
  });
  const primary = title.closest(".details-page__primary")!;
  const ebay = screen.getByRole("region", {
    name: "Ebay sold and active results",
  });
  const ai = screen.getByRole("region", { name: "Card insights" });
  const calculator = document.querySelector("section.grading-calculator")!;
  expect(primary.nextElementSibling).toBe(calculator);
  expect(calculator.nextElementSibling).toBe(ai);
  expect(calculator).not.toBeVisible();
  expect(ai).toContainElement(ebay);
  expect(
    within(ai).getByRole("button", { name: "Available on Ebay" }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(
    screen.getByRole("button", { name: /^Market Analysis/ }),
  ).toHaveAttribute("aria-pressed", "false");
  expect(ebay).toBeVisible();
  expect(screen.getByTestId("feature-action")).not.toBeVisible();
  expect(mocks.askGrok).not.toHaveBeenCalled();
  expect(mocks.authenticatedFetch).not.toHaveBeenCalled();
});

test("TCG tab is independent of eBay and analysis and does not automatically search", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(screen.getByRole("button", { name: "Available on TCG" }));
  expect(
    screen.getByRole("button", { name: "Available on TCG" }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(
    screen.getByRole("region", { name: "Available on TCG" }),
  ).toBeVisible();
  expect(
    screen.getByRole("button", { name: "Available on Ebay" }),
  ).toHaveAttribute("aria-pressed", "false");
  expect(mocks.authenticatedFetch).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Available on Ebay" }));
  expect(
    screen.queryByRole("region", { name: "Available on TCG" }),
  ).not.toBeInTheDocument();
});

test("runs Ebay and AI simultaneously and updates only their respective credits", async () => {
  let resolveEbay!: (response: Response) => void;
  let resolveAi!: (response: unknown) => void;
  mocks.authenticatedFetch.mockReturnValue(
    new Promise<Response>((resolve) => {
      resolveEbay = resolve;
    }),
  );
  mocks.askGrok.mockReturnValue(
    new Promise((resolve) => {
      resolveAi = resolve;
    }),
  );

  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));
  fireEvent.click(screen.getByRole("button", { name: /^Market Analysis/ }));
  expect(
    screen.getByRole("button", { name: "Open Market Analysis" }),
  ).toBeEnabled();
  fireEvent.click(screen.getByRole("button", { name: /^Collector Insights/ }));
  fireEvent.click(
    screen.getByRole("button", { name: "Open Collector Insights" }),
  );
  expect(mocks.askGrok).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "Available on Ebay" }));
  expect(
    screen.getByRole("button", { name: "Loading sold and active results..." }),
  ).toBeDisabled();
  const ebayTab = screen.getByRole("button", { name: "Available on Ebay" });
  expect(ebayTab).toBeEnabled();
  expect(ebayTab).toHaveAttribute("aria-busy", "true");
  expect(ebayTab.querySelector(".feature-button__spinner")).not.toBeNull();

  await act(async () => {
    resolveEbay(
      new Response(
        JSON.stringify({
          data: {
            label: "independent Ebay results",
            sold: { items: [] },
            active: { items: [] },
          },
          credits: { creditsRemaining: 9, version: 1 },
        }),
      ),
    );
  });
  expect(screen.getByTestId("ebay-response")).toHaveTextContent(
    "independent Ebay results",
  );
  expect(mocks.updateEbayCredits).toHaveBeenCalledTimes(1);
  expect(ebayTab).toHaveAttribute("aria-busy", "false");
  expect(ebayTab.querySelector(".feature-button__spinner")).toBeNull();
  expect(mocks.updateSubscription).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: /^Collector Insights/ }));
  expect(
    screen.getByRole("button", { name: "Loading Collector Insights" }),
  ).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Available on Ebay" }));
  const ebaySection = screen.getByRole("region", {
    name: "Ebay sold and active results",
  });
  expect(within(ebaySection).getByTestId("ebay-response")).toBeVisible();
  expect(
    within(ebaySection).queryByRole("heading", { name: "Available on Ebay" }),
  ).not.toBeInTheDocument();
  expect(
    within(ebaySection).queryByRole("button", {
      name: /1 Market credit|Hide results|Show results/,
    }),
  ).not.toBeInTheDocument();

  await act(async () => {
    resolveAi({
      ok: true,
      fromDatabase: false,
      subscription,
      text: "independent AI results",
    });
  });
  expect(screen.getByTestId("collector-response")).toHaveTextContent(
    "independent AI results",
  );
  expect(screen.getByTestId("ebay-response")).toHaveTextContent(
    "independent Ebay results",
  );
  expect(mocks.updateEbayCredits).toHaveBeenCalledTimes(1);
  expect(mocks.updateSubscription).toHaveBeenCalledTimes(1);
});

test("AI loading and credit refreshes do not disable Ebay", async () => {
  mocks.loadingSubscription = true;
  mocks.creditsRemaining = 0;
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  const action = await screen.findByRole("button", {
    name: "1 Market credit",
  });
  expect(action).toBeEnabled();
  fireEvent.click(action);
  expect(await screen.findByTestId("ebay-response")).toBeVisible();
  expect(mocks.updateSubscription).not.toHaveBeenCalled();
  expect(mocks.refreshSubscription).not.toHaveBeenCalled();
});

test("Market credit rejection stays local while AI actions remain available", async () => {
  mocks.authenticatedFetch.mockResolvedValue(
    new Response("{}", { status: 409 }),
  );
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  fireEvent.click(
    await screen.findByRole("button", { name: "1 Market credit" }),
  );
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "enough Market credits",
  );
  fireEvent.click(screen.getByRole("button", { name: /^Market Analysis/ }));
  expect(
    screen.getByRole("button", { name: "Open Market Analysis" }),
  ).toBeEnabled();
  expect(mocks.refreshEbayCredits).toHaveBeenCalledTimes(1);
  expect(mocks.refreshSubscription).not.toHaveBeenCalled();
});

test.each(["basic", "pro"] as const)(
  "allows price history for an active %s member",
  async (planId) => {
    subscription.planId = planId;
    const card = buildCard("card-a", "Bulbasaur");
    card.pokeTrace!.prices = { tcgplayer: { NEAR_MINT: { avg: 10 } } };
    mocks.fetchCardById.mockResolvedValue(card);
    render(
      <MemoryRouter initialEntries={["/card/card-a"]}>
        <TestRoutes />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(mocks.fetchMarketPriceHistory).toHaveBeenCalled(),
    );
    await waitFor(() =>
      expect(mocks.refreshCardPopulation).toHaveBeenCalledWith(
        "card-a",
        expect.any(AbortSignal),
      ),
    );
    expect(
      screen.queryByText("Available with Basic or Pro membership."),
    ).not.toBeInTheDocument();
  },
);

test("adds the PSA Pop toggle only after population refresh finishes", async () => {
  subscription.planId = "basic";
  const card = buildCard("card-a", "Bulbasaur");
  card.pokeTrace.prices = { tcgplayer: { NEAR_MINT: { avg: 10 } } };
  card.pokeTrace.population = {
    total: 10,
    gemRate: 0.1,
    updatedAt: "2026-11-18T23:51:24.142Z",
    grades: [{ grade: "10", count: 1, qualified: 0 }],
  };
  let resolvePopulation!: (value: PokemonCard) => void;
  mocks.fetchCardById.mockResolvedValue(card);
  mocks.refreshCardPopulation.mockReturnValue(
    new Promise<PokemonCard>((resolve) => {
      resolvePopulation = resolve;
    }),
  );
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  await screen.findByRole("heading", { name: "Bulbasaur", level: 1 });
  expect(screen.getByText("$10.00")).toBeInTheDocument();
  expect(
    screen.queryByRole("radio", { name: "PSA Pop" }),
  ).not.toBeInTheDocument();
  await waitFor(() => expect(mocks.refreshCardPopulation).toHaveBeenCalled());
  await act(async () => {
    resolvePopulation(card);
  });
  expect(await screen.findByRole("radio", { name: "PSA Pop" })).toBeVisible();
});

test("renders mock history beneath locked content for a Free member", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(
      screen.getAllByText("Available with Basic or Pro membership."),
    ).toHaveLength(2),
  );
  expect(mocks.fetchMarketPriceHistory).not.toHaveBeenCalled();
  expect(mocks.refreshCardPopulation).not.toHaveBeenCalled();
  await waitFor(() => expect(mocks.fetchCardPriceHistory).toHaveBeenCalled());
});

test("shows membership pricing at the bottom of a regular card when logged out", async () => {
  mocks.authUser = null;
  mocks.hasSubscription = false;
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  expect(
    await screen.findByRole("heading", { name: "Compare plans" }),
  ).toBeVisible();
  for (const link of screen.getAllByRole("link", { name: "View pricing" })) {
    expect(link).toHaveAttribute("href", "#membership-pricing");
  }
  expect(document.getElementById("membership-pricing")).toContainElement(
    screen.getByRole("heading", { name: "Compare plans" }),
  );
  expect(mocks.refreshCardPopulation).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Get started" })).toBeEnabled();
  expect(screen.getByRole("button", { name: "Choose Basic" })).toBeEnabled();
  expect(screen.getByRole("button", { name: "Choose Pro" })).toBeEnabled();
});

test("does not show membership pricing on a regular card when logged in", async () => {
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  await screen.findByRole("heading", { name: "Pikachu", level: 1 });
  for (const link of screen.getAllByRole("link", { name: "View pricing" })) {
    expect(link).toHaveAttribute("href", "/profile");
  }
  expect(
    screen.queryByRole("heading", { name: "Compare plans" }),
  ).not.toBeInTheDocument();
});

test("keeps logged-out pricing links on the card page while card data loads", async () => {
  mocks.authUser = null;
  mocks.hasSubscription = false;
  mocks.fetchCardById.mockReturnValue(new Promise<PokemonCard>(() => {}));
  render(
    <MemoryRouter initialEntries={["/card/card-a"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  for (const link of await screen.findAllByRole("link", {
    name: "View pricing",
  })) {
    expect(link).toHaveAttribute("href", "#membership-pricing");
  }
});

test("unlocks demo market history and graded prices without login or membership", async () => {
  mocks.authUser = null;
  mocks.hasSubscription = false;
  const liveId = DEMO_SOURCE_CARD_ID;
  const demo = buildCard(liveId, "Charizard");
  demo.pokeTrace!.prices = {
    ebay: { NEAR_MINT: { avg: 10 }, PSA_10: { avg: 100, saleCount: 20 } },
  };
  mocks.fetchCardById.mockResolvedValue(demo);
  render(
    <MemoryRouter initialEntries={["/card/demo"]}>
      <TestRoutes />
    </MemoryRouter>,
  );
  await screen.findByRole("heading", { name: "Compare plans" });
  expect(
    screen.queryByText("Available with Basic or Pro membership."),
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Price history condition or grade" }),
  ).toBeEnabled();
  await waitFor(() =>
    expect(mocks.refreshCardPopulation).toHaveBeenCalledWith(
      liveId,
      expect.any(AbortSignal),
    ),
  );
  await waitFor(() =>
    expect(mocks.fetchMarketPriceHistory).toHaveBeenCalledWith(
      liveId,
      expect.any(AbortSignal),
      "NEAR_MINT",
      "US",
    ),
  );
  expect(mocks.fetchCardPriceHistory).toHaveBeenCalledWith(
    liveId,
    9,
    expect.any(AbortSignal),
  );
  for (const radio of within(
    screen.getByRole("radiogroup", { name: "Grading company" }),
  ).getAllByRole("radio")) {
    expect(radio).toBeEnabled();
  }
});
