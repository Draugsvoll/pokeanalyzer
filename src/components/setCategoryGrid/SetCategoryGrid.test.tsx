import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { getGradingOpportunityList } from "../../services/gradingOpportunityListApi";
import { beforeEach, expect, test, vi } from "vitest";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import type { PokemonCard } from "../../types/pokemon";
import type { ReactNode } from "react";
import { loadPokeTraceSet } from "../../services/pokeTraceSets";
import {
  AuthContext,
  type AuthContextType,
} from "../../context/authContextValue";
import {
  PortfolioContext,
  portfolioReferenceKey,
  type PortfolioContextType,
} from "../../context/portfolioCacheContextValue";
import type { PortfolioReference } from "../../types/portfolio";
import { SetCategoryGrid } from "./SetCategoryGrid";

vi.mock("../../services/gradingOpportunityListApi", () => ({
  getGradingOpportunityList: vi.fn().mockResolvedValue(null),
}));

vi.mock("../../hooks/usePokeTraceSetNameOptions", () => ({
  usePokeTraceSetNameOptions: () => [
    {
      label: "Base Set",
      value: "Base Set",
      setSummary: {
        asOf: "2026-10-03T01:00:00.000Z",
        comparableCards: 100,
        currency: "USD",
        pricedCards: 101,
        setName: "Base Set",
        sevenDayChangePercent: 10,
        uniqueCards: 102,
      },
    },
    {
      label: "Base Set 2",
      value: "Base Set 2",
      setSummary: {
        asOf: "2026-10-03T01:00:00.000Z",
        comparableCards: 120,
        currency: "USD",
        pricedCards: 125,
        setName: "Base Set 2",
        sevenDayChangePercent: -5,
        uniqueCards: 130,
      },
    },
    { label: "Arceus", value: "Arceus" },
    { label: "Battle Academy", value: "Battle Academy" },
    { label: "Unmapped Set", value: "Unmapped Set" },
  ],
}));

vi.mock("../../services/pokeTraceSets", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("../../services/pokeTraceSets")>();
  return { ...actual, loadPokeTraceSet: vi.fn() };
});

vi.mock("../pokemonCardView/PokemonCardView", () => ({
  PokemonCardView: ({
    card,
    dimmed,
    marketDisplay,
    badge,
  }: {
    card: PokemonCard;
    dimmed?: boolean;
    badge?: ReactNode;
    marketDisplay?: {
      changePercent?: number;
      changePeriod?: string;
      condition?: string;
      price?: number;
    };
  }) => (
    <p
      data-change-percent={marketDisplay?.changePercent}
      data-change-period={marketDisplay?.changePeriod}
      data-condition={marketDisplay?.condition}
      data-dimmed={dimmed ? "true" : "false"}
      data-price={marketDisplay?.price}
      data-testid="set-card"
    >
      {card.name}
      {badge}
    </p>
  ),
}));

function card(
  id: string,
  number: string,
  price: number,
  snapshots: Partial<Record<"1d" | "7d" | "30d", number | null>> = {},
): PokemonCard {
  return {
    id,
    image: `https://example.com/${id}.webp`,
    name: id,
    number,
    set: { id: "base-set", name: "Base Set" },
    pokeTrace: {
      currency: "USD",
      marketplaceUrls: {},
      marketPriceSnapshots: {
        "1d": price * 0.95,
        "7d": price * 0.9,
        "30d": price * 0.8,
        ...snapshots,
      },
      prices: {
        tcgplayer: {
          LIGHTLY_PLAYED: { avg: price / 2 },
          NEAR_MINT: { avg: price },
        },
      },
    },
  };
}

beforeEach(() => {
  vi.mocked(getGradingOpportunityList).mockReset().mockResolvedValue(null);
  vi.mocked(loadPokeTraceSet).mockReset();
  window.sessionStorage.clear();
});

const salesLeaders = {
  total: { cardId: "Card 10" },
};

test("grading checkbox filters loaded cards before pagination and toggles multiplier badges without refetching", async () => {
  vi.mocked(getGradingOpportunityList).mockResolvedValue({
    schemaVersion: 2,
    generatedAt: new Date().toISOString(),
    items: [{ cardId: "Card 1", psa10Price: 1000 }],
  });
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: Array.from({ length: 60 }, (_, index) =>
      card(`Card ${index + 1}`, `${index + 1}/100`, index + 1),
    ).reverse(),
    salesLeaders,
  });
  renderSetExplorer("/set?set=Base%20Set");
  const checkbox = await screen.findByRole("checkbox", {
    name: "1 Grading opportunity",
  });
  await waitFor(() =>
    expect(screen.getAllByTestId("set-card")).toHaveLength(50),
  );
  expect(
    screen
      .getAllByTestId("set-card")
      .some((node) => node.textContent === "Card 1"),
  ).toBe(false);
  fireEvent.click(checkbox);
  expect(screen.getAllByTestId("set-card")).toHaveLength(1);
  expect(
    screen.getByLabelText(
      "1,000 times TCGPlayer Near Mint price, based on eBay PSA 10 30-day median",
    ),
  ).toBeVisible();
  fireEvent.click(checkbox);
  expect(screen.getAllByTestId("set-card")).toHaveLength(50);
  expect(screen.queryByLabelText(/times TCGPlayer/)).toBeNull();
  fireEvent.click(checkbox);
  fireEvent.click(screen.getByRole("radio", { name: "All variants" }));
  await waitFor(() => expect(checkbox).not.toBeChecked());
  expect(screen.getAllByTestId("set-card")).toHaveLength(50);
  expect(screen.queryByLabelText(/times TCGPlayer/)).toBeNull();
  expect(loadPokeTraceSet).toHaveBeenCalledTimes(1);
});

test("filters set cards by their available rarities and restores all cards", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [
      { ...card("Rare card", "1/100", 20), rarity: "Rare" },
      { ...card("Common card", "2/100", 10), rarity: "Common" },
      { ...card("Another rare", "3/100", 15), rarity: "Rare" },
    ],
    salesLeaders,
  });
  renderSetExplorer("/set?set=Base%20Set");
  const trigger = await screen.findByRole("button", {
    name: "Filter by rarity",
  });
  expect(trigger).toHaveTextContent("All rarities");
  fireEvent.click(trigger);
  expect(
    screen.getAllByRole("option", { name: /^Rare\s*\(2\)$/ }),
  ).toHaveLength(1);
  fireEvent.click(screen.getByRole("option", { name: /^Rare\s*\(2\)$/ }));
  expect(
    screen.getAllByTestId("set-card").map((node) => node.textContent),
  ).toEqual(["Rare card", "Another rare"]);
  fireEvent.change(
    screen.getByRole("searchbox", { name: "Filter set cards" }),
    { target: { value: "Another" } },
  );
  expect(screen.getAllByTestId("set-card")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Clear card filter" }));
  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole("option", { name: "All rarities" }));
  expect(screen.getAllByTestId("set-card")).toHaveLength(3);
  expect(loadPokeTraceSet).toHaveBeenCalledTimes(1);
});

function CurrentLocation() {
  const location = useLocation();
  return (
    <output data-testid="current-location">{`${location.pathname}${location.search}`}</output>
  );
}

function HistoryNavigation() {
  const navigate = useNavigate();
  return (
    <>
      <button onClick={() => navigate(-1)} type="button">
        Back in history
      </button>
      <button onClick={() => navigate(1)} type="button">
        Forward in history
      </button>
    </>
  );
}

function renderSetExplorer(initialEntry = "/set") {
  const result = render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <SetCategoryGrid />
      <CurrentLocation />
      <HistoryNavigation />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { name: "Set explorer" })).toBeVisible();
  if (!initialEntry.includes("?set=")) {
    expect(document.querySelector(".ui-autosuggest__search-icon")).toBeNull();
    expect(document.querySelector(".ui-autosuggest__chevron")).not.toBeNull();
    expect(document.querySelector(".grid-view")).toBeNull();
  }
  return result;
}

function renderSetExplorerWithPortfolio(
  references: PortfolioReference[],
  initialEntry = "/set",
) {
  const portfolioReferences = new Map(
    references.map((reference) => [
      portfolioReferenceKey(reference.type, reference.id),
      reference,
    ]),
  );

  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AuthContext.Provider
        value={{
          user: { uid: "test-user" } as AuthContextType["user"],
          loading: false,
          logout: async () => undefined,
        }}
      >
        <PortfolioContext.Provider
          value={
            {
              portfolioReferences,
              portfolioReferencesError: null,
              loadingPortfolioReferences: false,
            } as unknown as PortfolioContextType
          }
        >
          <SetCategoryGrid />
        </PortfolioContext.Provider>
      </AuthContext.Provider>
    </MemoryRouter>,
  );
}

function portfolioSingles(
  count: number,
  setName: string,
): PortfolioReference[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `portfolio-card-${index + 1}`,
    quantity: 1,
    setName,
    type: "single",
  }));
}

test("shows the set completion percentage and matching progress fill", () => {
  renderSetExplorerWithPortfolio(portfolioSingles(6, "Base Set"));

  const setCard = screen.getByRole("button", {
    name: "Open Base Set, 6 singles in your portfolio, 6% complete",
  });
  const progress = setCard.querySelector(
    ".set-category-grid__portfolio-progress",
  );
  const fill = setCard.querySelector(
    ".set-category-grid__portfolio-fill",
  ) as HTMLElement;

  expect(progress).toHaveTextContent("6%");
  expect(Number.parseFloat(fill.style.width)).toBeCloseTo((6 / 102) * 100);
});

test("keeps a visible minimum fill and displays 1% for progress below 1%", () => {
  renderSetExplorerWithPortfolio(portfolioSingles(1, "Base Set"));

  const setCard = screen.getByRole("button", {
    name: "Open Base Set, 1 singles in your portfolio, 1% complete",
  });
  const fill = setCard.querySelector(
    ".set-category-grid__portfolio-fill",
  ) as HTMLElement;

  expect(setCard).toHaveTextContent("1%");
  expect(fill.style.width).toBe("2%");
});

test("caps the progress bar and label at 100%", () => {
  renderSetExplorerWithPortfolio(portfolioSingles(110, "Base Set"));

  const setCard = screen.getByRole("button", {
    name: "Open Base Set, 110 singles in your portfolio, 100% complete",
  });
  const fill = setCard.querySelector(
    ".set-category-grid__portfolio-fill",
  ) as HTMLElement;

  expect(setCard).toHaveTextContent("100%");
  expect(fill.style.width).toBe("100%");
});

test("omits the progress bar when the set total is unknown", () => {
  renderSetExplorerWithPortfolio(portfolioSingles(1, "Battle Academy"));

  const setCard = screen.getByRole("button", {
    name: "Open Battle Academy, 1 singles in your portfolio",
  });

  expect(
    setCard.querySelector(".set-category-grid__portfolio-progress"),
  ).toBeNull();
});

test("counts collected numbered cards once when any printing is in the portfolio", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [
      card("Owned alternate printing", "1/2", 20),
      card("Cheapest unowned printing", "1/2", 10),
      card("Owned second card", "2/2", 30),
    ],
    salesLeaders: { total: null },
  });
  renderSetExplorerWithPortfolio(
    [
      {
        id: "Owned alternate printing",
        quantity: 1,
        setName: "Base Set",
        type: "single",
      },
      {
        id: "Owned second card",
        quantity: 1,
        setName: "Base Set",
        type: "single",
      },
    ],
    "/set?set=Base+Set",
  );

  const progress = await screen.findByRole("group", { name: "My progress" });
  expect(within(progress).getByText("Collected: 2/2")).toBeVisible();
  expect(
    within(progress).getByRole("progressbar", { name: "100% complete" }),
  ).toHaveAttribute("aria-valuenow", "100");
});

test("keeps accessible progress at 1% for small positive completion", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: Array.from({ length: 207 }, (_, index) =>
      card(`Card ${index + 1}`, `${index + 1}/207`, index + 1),
    ),
    salesLeaders: { total: null },
  });
  renderSetExplorerWithPortfolio(
    [
      {
        id: "Card 1",
        quantity: 1,
        setName: "Base Set",
        type: "single",
      },
    ],
    "/set?set=Base+Set",
  );

  const progress = await screen.findByRole("group", { name: "My progress" });
  expect(within(progress).getByText("1%")).toBeVisible();
  expect(
    within(progress).getByRole("progressbar", { name: "1% complete" }),
  ).toHaveAttribute("aria-valuenow", "1");
});

test("Highlight collected dims unowned cards without filtering and keeps progress numbered", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [
      card("Owned alternate printing", "1/2", 20),
      card("Cheapest unowned printing", "1/2", 10),
      card("Owned second card", "2/2", 30),
    ],
    salesLeaders: { total: null },
  });
  renderSetExplorerWithPortfolio(
    [
      {
        id: "Owned alternate printing",
        quantity: 1,
        setName: "Base Set",
        type: "single",
      },
      {
        id: "Owned second card",
        quantity: 1,
        setName: "Base Set",
        type: "single",
      },
    ],
    "/set?set=Base+Set",
  );

  const checkbox = await screen.findByRole("checkbox", {
    name: "Highlight collected",
  });
  expect(screen.getAllByTestId("set-card")).toHaveLength(2);
  fireEvent.click(checkbox);

  expect(screen.getAllByTestId("set-card")).toHaveLength(2);
  const numberedCards = screen.getAllByTestId("set-card");
  expect(
    numberedCards.find(
      (element) => element.textContent === "Cheapest unowned printing",
    ),
  ).toHaveAttribute("data-dimmed", "true");
  expect(
    numberedCards.find(
      (element) => element.textContent === "Owned second card",
    ),
  ).toHaveAttribute("data-dimmed", "false");

  fireEvent.click(screen.getByRole("radio", { name: "All variants" }));
  await waitFor(() =>
    expect(screen.getAllByTestId("set-card")).toHaveLength(3),
  );
  const variantCards = screen.getAllByTestId("set-card");
  expect(
    variantCards.find(
      (element) => element.textContent === "Owned alternate printing",
    ),
  ).toHaveAttribute("data-dimmed", "false");
  expect(
    variantCards.find(
      (element) => element.textContent === "Cheapest unowned printing",
    ),
  ).toHaveAttribute("data-dimmed", "true");
  expect(
    within(screen.getByRole("group", { name: "My progress" })).getByText(
      "Collected: 2/2",
    ),
  ).toBeVisible();
});

test("hides Highlight collected when the set has no collected cards", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Unowned card", "1/2", 10)],
    salesLeaders: { total: null },
  });
  renderSetExplorerWithPortfolio([], "/set?set=Base+Set");

  expect(await screen.findByTestId("set-card")).toBeVisible();
  expect(
    screen.queryByRole("checkbox", { name: "Highlight collected" }),
  ).not.toBeInTheDocument();
});

test("resets Highlight collected when the last card leaves the portfolio", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Owned card", "1/2", 20), card("Unowned card", "2/2", 10)],
    salesLeaders: { total: null },
  });
  const ownedReference: PortfolioReference = {
    id: "Owned card",
    quantity: 1,
    setName: "Base Set",
    type: "single",
  };
  let references = [ownedReference];
  const renderWithCurrentPortfolio = () => (
    <MemoryRouter initialEntries={["/set?set=Base+Set"]}>
      <AuthContext.Provider
        value={{
          user: { uid: "test-user" } as AuthContextType["user"],
          loading: false,
          logout: async () => undefined,
        }}
      >
        <PortfolioContext.Provider
          value={
            {
              portfolioReferences: new Map(
                references.map((reference) => [
                  portfolioReferenceKey(reference.type, reference.id),
                  reference,
                ]),
              ),
              portfolioReferencesError: null,
              loadingPortfolioReferences: false,
            } as unknown as PortfolioContextType
          }
        >
          <SetCategoryGrid />
        </PortfolioContext.Provider>
      </AuthContext.Provider>
    </MemoryRouter>
  );
  const { rerender } = render(renderWithCurrentPortfolio());

  const checkbox = await screen.findByRole("checkbox", {
    name: "Highlight collected",
  });
  fireEvent.click(checkbox);
  expect(screen.getByText("Unowned card")).toHaveAttribute(
    "data-dimmed",
    "true",
  );

  references = [];
  rerender(renderWithCurrentPortfolio());
  expect(
    screen.queryByRole("checkbox", { name: "Highlight collected" }),
  ).not.toBeInTheDocument();
  expect(screen.getByText("Unowned card")).toHaveAttribute(
    "data-dimmed",
    "false",
  );

  references = [ownedReference];
  rerender(renderWithCurrentPortfolio());
  expect(
    await screen.findByRole("checkbox", { name: "Highlight collected" }),
  ).not.toBeChecked();
});

test("resets Highlight collected when opening another set", async () => {
  vi.mocked(loadPokeTraceSet).mockImplementation(async (setName) => ({
    cards:
      setName === "Base Set"
        ? [card("Owned card", "1/2", 20), card("Unowned card", "2/2", 10)]
        : [card("Other set card", "1/2", 15)],
    salesLeaders: { total: null },
  }));
  renderSetExplorerWithPortfolio(
    [
      {
        id: "Owned card",
        quantity: 1,
        setName: "Base Set",
        type: "single",
      },
    ],
    "/set?set=Base+Set",
  );

  const checkbox = await screen.findByRole("checkbox", {
    name: "Highlight collected",
  });
  fireEvent.click(checkbox);
  expect(screen.getByText("Unowned card")).toHaveAttribute(
    "data-dimmed",
    "true",
  );

  fireEvent.click(screen.getByRole("button", { name: "Open Base Set 2" }));

  await waitFor(() =>
    expect(
      screen.getAllByTestId("set-card").map((element) => element.textContent),
    ).toContain("Other set card"),
  );
  const otherSetCard = screen
    .getAllByTestId("set-card")
    .find((element) => element.textContent === "Other set card");
  expect(otherSetCard).toHaveAttribute("data-dimmed", "false");
  expect(
    screen.queryByRole("checkbox", { name: "Highlight collected" }),
  ).not.toBeInTheDocument();
});

test.each(["input click", "clear button", "delete text"])(
  "keeps the opened set when clicking its input and clears it via %s otherwise",
  async (method) => {
    vi.mocked(loadPokeTraceSet).mockResolvedValue({
      cards: [card("Pikachu", "1", 10)],
      salesLeaders: { total: null },
    });
    renderSetExplorer("/set?set=Base+Set&other=keep");
    await screen.findByTestId("set-card");
    const input = screen.getByRole("combobox", { name: "Set name" });

    if (method === "input click") fireEvent.click(input);
    else if (method === "clear button")
      fireEvent.click(screen.getByRole("button", { name: "Clear set filter" }));
    else fireEvent.change(input, { target: { value: "" } });

    const shouldClear = method !== "input click";
    expect(input).toHaveValue(shouldClear ? "" : "Base Set");
    expect(screen.getByTestId("current-location")).toHaveTextContent(
      method === "input click"
        ? /^\/set\?set=Base\+Set&other=keep$/
        : /^\/set\?other=keep$/,
    );
    if (method === "input click") {
      expect(screen.getByTestId("set-card")).toBeVisible();
      expect(screen.getByRole("option", { name: "Base Set" })).toBeVisible();
    } else {
      expect(screen.queryByTestId("set-card")).not.toBeInTheDocument();
    }
    expect(loadPokeTraceSet).toHaveBeenCalledTimes(1);
  },
);

test("rejects manually typed text even when it exactly matches an option", () => {
  renderSetExplorer();
  const input = screen.getByRole("combobox", { name: "Set name" });

  fireEvent.change(input, { target: { value: "Base Set" } });
  fireEvent.keyDown(input, { key: "Enter" });

  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription(
    "Choose a set from the suggestions before opening it.",
  );
  expect(loadPokeTraceSet).not.toHaveBeenCalled();
});

test("filters the set directory and opens a set from its card", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Card 2", "2/102", 10)],
    salesLeaders,
  });
  renderSetExplorer();

  expect(screen.getByRole("button", { name: "Open Base Set" })).toBeVisible();
  expect(screen.getByRole("button", { name: "Open Base Set 2" })).toBeVisible();
  const baseGroup = screen
    .getByRole("heading", { level: 3, name: "Base" })
    .closest("section");
  const otherGroup = screen
    .getByRole("heading", { level: 3, name: "Other" })
    .closest("section");
  expect(baseGroup).toContainElement(
    screen.getByRole("button", { name: "Open Base Set" }),
  );
  expect(baseGroup).toHaveClass("ui-scroll-reveal");
  expect(screen.getByRole("button", { name: "Open Base Set" })).toHaveClass(
    "ui-render-fade",
  );
  expect(otherGroup).toContainElement(
    screen.getByRole("button", { name: "Open Unmapped Set" }),
  );
  expect(
    baseGroup?.querySelectorAll(".set-category-grid__set-card")[0],
  ).toHaveAccessibleName("Open Base Set 2");
  expect(
    screen
      .getByRole("heading", { level: 3, name: "Sword & Shield" })
      .compareDocumentPosition(
        screen.getByRole("heading", { level: 3, name: "Platinum" }),
      ) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    screen
      .getByRole("heading", { level: 3, name: "Base" })
      .compareDocumentPosition(
        screen.getByRole("heading", { level: 3, name: "Other" }),
      ) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Open Base Set" }),
  ).toHaveTextContent("Base Set1999 · 102 cards");
  expect(
    screen.getByRole("button", { name: "Open Base Set" }),
  ).not.toHaveTextContent("Base ·");

  fireEvent.change(screen.getByRole("combobox", { name: "Set name" }), {
    target: { value: "Set 2" },
  });

  expect(screen.queryByRole("button", { name: "Open Base Set" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Open Base Set 2" }));

  expect(screen.getByTestId("current-location")).toHaveTextContent(
    "/set?set=Base+Set+2",
  );

  await waitFor(() =>
    expect(loadPokeTraceSet).toHaveBeenCalledWith(
      "Base Set 2",
      expect.any(AbortSignal),
    ),
  );
  expect(screen.getByRole("combobox", { name: "Set name" })).toHaveValue(
    "Base Set 2",
  );
});

test("adds an opened set to browser history", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Card 2", "2/102", 10)],
    salesLeaders,
  });
  renderSetExplorer();

  fireEvent.click(screen.getByRole("button", { name: "Open Base Set" }));
  await waitFor(() =>
    expect(screen.getByTestId("current-location")).toHaveTextContent(
      "/set?set=Base+Set",
    ),
  );

  fireEvent.click(screen.getByRole("button", { name: "Back in history" }));

  await waitFor(() =>
    expect(screen.getByTestId("current-location")).toHaveTextContent(/^\/set$/),
  );
});

test("restores the cleared directory after navigating Back and Forward", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Pikachu", "1", 10)],
    salesLeaders: { total: null },
  });
  renderSetExplorer("/set?other=keep");
  fireEvent.click(screen.getByRole("button", { name: "Open Base Set" }));
  await screen.findByTestId("set-card");
  const input = screen.getByRole("combobox", { name: "Set name" });

  fireEvent.click(screen.getByRole("button", { name: "Clear set filter" }));
  expect(input).toHaveValue("");
  expect(screen.queryByTestId("set-card")).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Back in history" }));
  await screen.findByTestId("set-card");
  expect(input).toHaveValue("Base Set");

  fireEvent.click(screen.getByRole("button", { name: "Forward in history" }));
  await waitFor(() => expect(input).toHaveValue(""));
  expect(screen.getByTestId("current-location")).toHaveTextContent(
    /^\/set\?other=keep$/,
  );
  expect(screen.queryByTestId("set-card")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Open Arceus" })).toBeVisible();
  expect(input).not.toHaveAttribute("aria-invalid", "true");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(screen.getByTestId("current-location")).toHaveTextContent(
    /^\/set\?other=keep$/,
  );
});

test("shows a generated seven-day change on its set card", () => {
  renderSetExplorer();

  const setCard = screen.getByRole("button", { name: "Open Base Set" });
  expect(setCard).toHaveTextContent("10.0%7d");
  expect(setCard).toHaveAccessibleDescription(
    "Price increased by 10.0%. 7-day Near Mint set value change as of 3 Oct 2026",
  );
  expect(
    within(setCard).getByTitle(
      "7-day Near Mint set value change as of 3 Oct 2026",
    ),
  ).toBeVisible();
});

test("opens the set named in the URL", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Card 2", "2/102", 10)],
    salesLeaders,
  });

  renderSetExplorer("/set?set=Base+Set");

  expect(screen.getByRole("combobox", { name: "Set name" })).toHaveValue(
    "Base Set",
  );
  expect(screen.getByRole("heading", { level: 3, name: "Base" })).toBeVisible();
  expect(screen.queryByRole("heading", { name: "Platinum" })).toBeNull();
  expect(screen.queryByRole("heading", { name: "Sword & Shield" })).toBeNull();
  expect(screen.queryByRole("heading", { name: "Other" })).toBeNull();
  expect(
    await screen.findByRole("region", { name: "Base Set market overview" }),
  ).toBeVisible();
  expect(loadPokeTraceSet).toHaveBeenCalledTimes(1);
  expect(loadPokeTraceSet).toHaveBeenCalledWith(
    "Base Set",
    expect.any(AbortSignal),
  );
});

test("defaults to unique card numbers and can show every set card", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [
      card("Expensive print", "1/102", 20),
      card("Cheapest print", "1/102", 10),
      card("Other card", "2/102", 5),
    ],
    salesLeaders: {
      total: {
        cardId: "Expensive print",
      },
    },
  });

  renderSetExplorer("/set?set=Base+Set");

  const overview = await screen.findByRole("region", {
    name: "Base Set market overview",
  });
  const scope = within(overview).getByRole("radiogroup", {
    name: "Cards included in set value",
  });
  expect(scope).toHaveClass("segmented-radio-group--small");
  expect(within(scope).getByRole("radio", { name: "Numbered" })).toBeChecked();
  expect(
    within(scope).getByRole("radio", { name: "All variants" }),
  ).not.toBeChecked();
  expect(within(overview).queryByText(/1999.*cards/)).not.toBeInTheDocument();
  expect(within(overview).getByText("$15.00")).toBeVisible();
  const initialMostValuable = within(overview)
    .getByText("Most valuable")
    .closest("article");
  expect(initialMostValuable).not.toBeNull();
  expect(initialMostValuable).toHaveClass("ui-render-fade");
  expect(
    within(initialMostValuable!).getByText("Cheapest print"),
  ).toBeVisible();
  expect(within(initialMostValuable!).getByText("$10.00")).toBeVisible();
  expect(
    screen.getAllByTestId("set-card").map(({ textContent }) => textContent),
  ).toEqual(["Cheapest print", "Other card"]);

  fireEvent.click(within(scope).getByRole("radio", { name: "All variants" }));

  expect(
    within(scope).getByRole("radio", { name: "All variants" }),
  ).toBeChecked();
  await waitFor(() =>
    expect(within(overview).getByText("1999 · 3 cards")).toBeVisible(),
  );
  expect(within(overview).getByText("$35.00")).toBeVisible();
  const updatedMostValuable = within(overview)
    .getByText("Most valuable")
    .closest("article");
  expect(updatedMostValuable).not.toBe(initialMostValuable);
  expect(updatedMostValuable).toHaveClass("ui-render-fade");
  expect(
    within(updatedMostValuable!).getByText("Expensive print"),
  ).toBeVisible();
  expect(within(updatedMostValuable!).getByText("$20.00")).toBeVisible();
  expect(overview).not.toHaveAttribute("aria-busy");
  expect(document.querySelector(".card-grid")).not.toHaveClass(
    "card-grid--sorting",
  );
  expect(
    screen.getAllByTestId("set-card").map(({ textContent }) => textContent),
  ).toEqual(["Expensive print", "Cheapest print", "Other card"]);
});

test("restores the last displayed set from session storage", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Card 2", "2/102", 10)],
    salesLeaders,
  });
  const firstRender = renderSetExplorer();

  fireEvent.click(screen.getByRole("button", { name: "Open Base Set" }));
  expect(
    await screen.findByRole("region", { name: "Base Set market overview" }),
  ).toBeVisible();
  expect(loadPokeTraceSet).toHaveBeenCalledTimes(1);

  firstRender.unmount();
  vi.mocked(loadPokeTraceSet).mockClear();
  renderSetExplorer("/set?set=Base+Set");

  expect(
    await screen.findByRole("region", { name: "Base Set market overview" }),
  ).toBeVisible();
  expect(loadPokeTraceSet).not.toHaveBeenCalled();
});

test("filters the directory by era and restores it when cleared", () => {
  renderSetExplorer();
  const eraSelect = screen.getByRole("button", { name: "Filter sets by era" });

  fireEvent.click(eraSelect);
  fireEvent.click(screen.getByRole("option", { name: "Base" }));

  expect(screen.getByRole("heading", { level: 3, name: "Base" })).toBeVisible();
  expect(screen.getByRole("button", { name: "Open Base Set" })).toBeVisible();
  expect(screen.queryByRole("button", { name: "Open Arceus" })).toBeNull();
  expect(
    screen.queryByRole("button", { name: "Open Unmapped Set" }),
  ).toBeNull();

  fireEvent.click(eraSelect);
  fireEvent.click(screen.getByRole("option", { name: "All Eras" }));

  expect(eraSelect).toHaveTextContent("All Eras");
  expect(screen.getByRole("button", { name: "Open Arceus" })).toBeVisible();
  expect(
    screen.getByRole("button", { name: "Open Unmapped Set" }),
  ).toBeVisible();
});

test("shows all set suggestions while combining the directory filters", () => {
  renderSetExplorer();

  fireEvent.click(screen.getByRole("button", { name: "Filter sets by era" }));
  fireEvent.click(screen.getByRole("option", { name: "Base" }));
  const setInput = screen.getByRole("combobox", { name: "Set name" });
  fireEvent.click(setInput);

  const suggestions = screen.getByRole("listbox", {
    name: "Set name suggestions",
  });
  expect(suggestions).toHaveTextContent("Base Set");
  expect(suggestions).toHaveTextContent("Arceus");

  fireEvent.change(setInput, { target: { value: "Arceus" } });
  expect(screen.getByText("No sets match the current filters.")).toBeVisible();
});

test("preserves the set filter when its input is clicked", () => {
  renderSetExplorer();
  const setInput = screen.getByRole("combobox", { name: "Set name" });

  expect(setInput).toHaveAttribute("placeholder", "Set");

  fireEvent.change(setInput, { target: { value: "Base" } });
  fireEvent.click(setInput);
  expect(setInput).toHaveValue("Base");
  expect(screen.getByRole("option", { name: "Base Set" })).toBeVisible();
});

test("keeps the displayed set when the era filter is clicked", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Card 2", "2/102", 10)],
    salesLeaders,
  });
  renderSetExplorer();

  fireEvent.click(screen.getByRole("button", { name: "Open Base Set" }));
  expect(
    await screen.findByRole("region", { name: "Base Set market overview" }),
  ).toBeVisible();

  fireEvent.click(screen.getByRole("button", { name: "Filter sets by era" }));
  expect(
    screen.getByRole("region", { name: "Base Set market overview" }),
  ).toBeVisible();
  expect(document.querySelector(".grid-view")).not.toBeNull();
});

test("sorts eras and their sets by oldest release year with Other last", () => {
  renderSetExplorer();

  fireEvent.click(screen.getByRole("button", { name: "Sort set directory" }));
  fireEvent.click(screen.getByRole("option", { name: "Oldest" }));

  const headings = screen
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
  expect(headings).toEqual(["Base", "Platinum", "Sword & Shield", "Other"]);

  const baseGroup = screen
    .getByRole("heading", { level: 3, name: "Base" })
    .closest("section");
  expect(
    [
      ...(baseGroup?.querySelectorAll(".set-category-grid__set-card") ?? []),
    ].map((cardElement) => cardElement.getAttribute("aria-label")),
  ).toEqual(["Open Base Set", "Open Base Set 2"]);
});

test("sorts all sets globally by percentage change and hides era headings", () => {
  renderSetExplorer();

  fireEvent.click(screen.getByRole("button", { name: "Sort set directory" }));
  fireEvent.click(screen.getByRole("option", { name: "% Change: high–low" }));

  expect(screen.queryAllByRole("heading", { level: 3 })).toHaveLength(0);
  expect(
    [...document.querySelectorAll(".set-category-grid__set-card")].map(
      (cardElement) => cardElement.getAttribute("aria-label"),
    ),
  ).toEqual([
    "Open Base Set",
    "Open Base Set 2",
    "Open Battle Academy",
    "Open Arceus",
    "Open Unmapped Set",
  ]);

  fireEvent.click(screen.getByRole("button", { name: "Sort set directory" }));
  fireEvent.click(screen.getByRole("option", { name: "% Change: low–high" }));

  expect(
    [...document.querySelectorAll(".set-category-grid__set-card")].map(
      (cardElement) => cardElement.getAttribute("aria-label"),
    ),
  ).toEqual([
    "Open Base Set 2",
    "Open Base Set",
    "Open Battle Academy",
    "Open Arceus",
    "Open Unmapped Set",
  ]);
});

test("clears the set filter and restores the full directory", () => {
  renderSetExplorer();
  const input = screen.getByRole("combobox", { name: "Set name" });

  fireEvent.change(input, { target: { value: "Set 2" } });
  expect(screen.queryByRole("button", { name: "Open Base Set" })).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Clear set filter" }));

  expect(input).toHaveValue("");
  expect(screen.getByRole("button", { name: "Open Base Set" })).toBeVisible();
  expect(screen.getByRole("button", { name: "Open Base Set 2" })).toBeVisible();
});

test("opens a set immediately on suggestion click and sorts the fetched cards locally", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Card 10", "10/102", 20), card("Card 2", "2/102", 10)],
    salesLeaders,
  });
  renderSetExplorer();
  const input = screen.getByRole("combobox", { name: "Set name" });

  fireEvent.focus(input);
  fireEvent.click(screen.getByRole("option", { name: "Base Set" }));

  expect(screen.getByTestId("current-location")).toHaveTextContent(
    "/set?set=Base+Set",
  );

  await waitFor(() =>
    expect(screen.getAllByTestId("set-card")).toHaveLength(2),
  );
  const overview = screen.getByRole("region", {
    name: "Base Set market overview",
  });
  expect(overview).toHaveClass("ui-scroll-reveal");
  expect(overview.querySelector(".set-explorer-overview__summary")).toHaveClass(
    "app-overview-panel",
    "ui-render-fade",
  );
  expect(overview.querySelector(".set-explorer-overview__market")).toHaveClass(
    "app-overview-metric",
    "app-overview-metric--primary",
  );
  expect(
    overview.querySelector(
      ".set-explorer-overview__market .app-overview-metric-content",
    ),
  ).not.toBeNull();
  const resultControls = screen.getByRole("group", {
    name: "Set card controls",
  });
  const firstCard = screen.getAllByTestId("set-card")[0];
  expect(overview.contains(resultControls)).toBe(true);
  expect(resultControls.parentElement).toBe(overview);
  expect(
    overview.compareDocumentPosition(resultControls) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    resultControls.compareDocumentPosition(firstCard) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    within(overview).getByRole("heading", { name: "Base Set" }),
  ).toBeVisible();
  expect(within(overview).queryByText(/1999.*cards/)).not.toBeInTheDocument();
  expect(within(overview).getByText("Set value")).toBeVisible();
  expect(
    within(overview).queryByText("All cards have price data"),
  ).not.toBeInTheDocument();
  const movement = within(overview).getByLabelText(
    "Up by 11.1%. 7-day Near Mint movement",
  );
  expect(movement).toHaveTextContent("11.1%");
  expect(movement.parentElement).toHaveTextContent("11.1%7d");
  expect(movement).toHaveClass("app-price-change--up");
  expect(movement.querySelector(".app-price-change__arrow")).not.toBeNull();
  expect(within(overview).queryByText("Lightly Played")).toBeNull();
  expect(
    within(overview).getByRole("radiogroup", {
      name: "Cards included in set value",
    }),
  ).toBeVisible();
  expect(within(overview).queryByText("7-day TCG sales")).toBeNull();
  const cardsMetric = within(overview).getByText("Cards").closest("article");
  expect(cardsMetric).toHaveClass("app-overview-metric--compact");
  expect(cardsMetric).toHaveTextContent("2 numbered");
  expect(cardsMetric).toHaveTextContent("0 all variants");
  const bestPerformerMetric = within(overview)
    .getByText("Best performer")
    .closest("article");
  expect(bestPerformerMetric).not.toBeNull();
  expect(within(bestPerformerMetric!).getByText("$20.00")).toBeVisible();
  expect(within(bestPerformerMetric!).getByText("Card 10")).toBeVisible();
  const mostValuableMetric = within(overview)
    .getByText("Most valuable")
    .closest("article");
  expect(mostValuableMetric).not.toBeNull();
  expect(within(mostValuableMetric!).getByText("$20.00")).toBeVisible();
  expect(
    mostValuableMetric!.querySelector(".app-card-identity"),
  ).toHaveTextContent("10/102Card 10");
  const mostValuableChange = within(mostValuableMetric!).getByLabelText(
    "7-day price change 11.1%",
  );
  expect(mostValuableChange).toHaveTextContent("11.1%");
  expect(
    mostValuableChange.querySelector(".app-price-change__arrow"),
  ).not.toBeNull();
  const mostSoldMetric = within(overview)
    .getByText("Most sold")
    .closest("article");
  expect(mostSoldMetric).not.toBeNull();
  expect(within(mostSoldMetric!).getByText("$20.00")).toBeVisible();
  expect(within(mostSoldMetric!).getByText("Card 10")).toBeVisible();
  expect(
    within(mostSoldMetric!).getByLabelText(
      "Most sold card 7-day price change 11.1%",
    ),
  ).toHaveTextContent("11.1%");
  expect(within(overview).queryByText("7-day NM movement")).toBeNull();
  expect(loadPokeTraceSet).toHaveBeenCalledTimes(1);
  expect(loadPokeTraceSet).toHaveBeenCalledWith(
    "Base Set",
    expect.any(AbortSignal),
  );
  expect(
    screen.getByRole("button", { name: "Sort set cards" }),
  ).toHaveTextContent("Sort by");
  expect(document.querySelector(".grid-view")).toHaveClass("ui-scroll-reveal");
  expect(
    screen.getAllByTestId("set-card").map((node) => node.textContent),
  ).toEqual(["Card 10", "Card 2"]);
  expect(
    overview.querySelectorAll(".app-overview-metric--featured"),
  ).toHaveLength(3);
  const cardFilter = screen.getByRole("searchbox", {
    name: "Filter set cards",
  });
  for (const metric of [
    bestPerformerMetric,
    mostValuableMetric,
    mostSoldMetric,
  ]) {
    fireEvent.change(cardFilter, { target: { value: "Card 2" } });
    fireEvent.click(within(metric!).getByRole("button"));
    expect(cardFilter).toHaveValue("Card 10 10/102");
    await waitFor(() => {
      expect(cardFilter).toHaveFocus();
      expect((cardFilter as HTMLInputElement).selectionStart).toBe(
        "Card 10 10/102".length,
      );
      expect((cardFilter as HTMLInputElement).selectionEnd).toBe(
        "Card 10 10/102".length,
      );
    });
    expect(
      screen.getAllByTestId("set-card").map((node) => node.textContent),
    ).toEqual(["Card 10"]);
  }
  fireEvent.change(cardFilter, { target: { value: "2/102" } });
  expect(
    screen.getAllByTestId("set-card").map((node) => node.textContent),
  ).toEqual(["Card 2"]);
  fireEvent.click(screen.getByRole("button", { name: "Clear card filter" }));
  expect(
    screen.getAllByTestId("set-card").map((node) => node.textContent),
  ).toEqual(["Card 10", "Card 2"]);

  fireEvent.click(screen.getByRole("button", { name: "Sort set cards" }));
  fireEvent.click(screen.getByRole("option", { name: "Number: low–high" }));

  const gridView = document.querySelector(".grid-view");
  expect(gridView).toHaveAttribute("aria-busy", "true");
  expect(overview).not.toHaveAttribute("aria-busy");
  expect(gridView).toHaveClass("ui-scroll-reveal", "ui-scroll-reveal--visible");
  expect(gridView).not.toHaveClass("grid-view--sorting");
  expect(gridView?.querySelector(".card-grid")).toHaveClass(
    "card-grid--sorting",
  );
  await waitFor(() =>
    expect(
      screen.getAllByTestId("set-card").map((node) => node.textContent),
    ).toEqual(["Card 2", "Card 10"]),
  );
  expect(gridView).not.toHaveAttribute("aria-busy");
  expect(overview).not.toHaveAttribute("aria-busy");
  expect(gridView).toHaveClass("ui-scroll-reveal--visible");
  expect(gridView?.querySelector(".card-grid")).not.toHaveClass(
    "card-grid--sorting",
  );
  expect(loadPokeTraceSet).toHaveBeenCalledTimes(1);

  expect(
    screen.getAllByTestId("set-card").map((node) => ({
      condition: node.getAttribute("data-condition"),
      price: node.getAttribute("data-price"),
    })),
  ).toEqual([
    { condition: "NEAR_MINT", price: "10" },
    { condition: "NEAR_MINT", price: "20" },
  ]);

  fireEvent.click(screen.getByRole("button", { name: "Sort set cards" }));
  expect(
    screen.getByRole("option", { name: "% Change: high–low" }),
  ).toBeVisible();
  fireEvent.click(screen.getByRole("option", { name: "Price: high–low" }));
  await waitFor(() =>
    expect(
      screen.getAllByTestId("set-card").map((node) => node.textContent),
    ).toEqual(["Card 10", "Card 2"]),
  );
  expect(
    screen.queryByRole("button", { name: "Close set results" }),
  ).toBeNull();
});

test("shows more set cards when additional results remain", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: Array.from({ length: 51 }, (_, index) =>
      card(`Card ${index + 1}`, `${index + 1}/102`, index + 1),
    ),
    salesLeaders,
  });
  renderSetExplorer();

  const input = screen.getByRole("combobox", { name: "Set name" });
  fireEvent.focus(input);
  fireEvent.click(screen.getByRole("option", { name: "Base Set" }));

  expect(
    await screen.findByRole("button", { name: "Show more" }),
  ).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Show more" }));
  expect(screen.queryByRole("button", { name: "Show more" })).toBeNull();
});

test("changes set movement, featured cards, and card badges with the selected period", async () => {
  const mislabeledCurrencyCard = card("Loser", "2/102", 15, { "30d": 30 });
  mislabeledCurrencyCard.pokeTrace.currency = "EUR";
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Gainer", "1/102", 20, { "30d": 10 }), mislabeledCurrencyCard],
    salesLeaders: { total: { cardId: "Gainer" } },
  });
  renderSetExplorer("/set?set=Base+Set");

  const overview = await screen.findByRole("region", {
    name: "Base Set market overview",
  });
  const periodControl = screen.getByRole("radiogroup", {
    name: "Price change period",
  });
  const resultControls = screen.getByRole("group", {
    name: "Set card controls",
  });
  expect(periodControl).toHaveClass("price-change-period-selector");
  expect(resultControls).toContainElement(periodControl);
  expect(overview).toContainElement(resultControls);

  expect(
    within(periodControl).getByRole("radio", { name: "7D" }),
  ).toBeChecked();
  const initialBestPerformer = within(overview)
    .getByText("Best performer")
    .closest("article");
  fireEvent.click(within(periodControl).getByRole("radio", { name: "30D" }));

  expect(
    within(overview).getByLabelText("Down by 12.5%. 30-day Near Mint movement"),
  ).toBeVisible();
  const bestPerformer = within(overview)
    .getByText("Best performer")
    .closest("article");
  expect(bestPerformer).not.toBe(initialBestPerformer);
  expect(bestPerformer).toHaveClass("ui-render-fade");
  expect(
    within(bestPerformer!).getByLabelText("30-day price change 100.0%"),
  ).toBeVisible();

  const renderedCards = screen.getAllByTestId("set-card");
  expect(renderedCards[0]).toHaveAttribute("data-change-period", "30d");
  expect(renderedCards[0]).toHaveAttribute("data-change-percent", "100");
  expect(renderedCards[1]).toHaveAttribute("data-change-period", "30d");
  expect(renderedCards[1]).toHaveAttribute("data-change-percent", "-50");
});

test("reports cards without price data", async () => {
  const pricedCard = card("Priced", "1/102", 10);
  const unpricedCard = card("Unpriced", "2/102", 10);
  unpricedCard.pokeTrace.prices = {};
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [pricedCard, unpricedCard],
    salesLeaders: { total: null },
  });
  renderSetExplorer("/set?set=Base+Set");

  const overview = await screen.findByRole("region", {
    name: "Base Set market overview",
  });
  expect(within(overview).getByText("1 card has no price")).toBeVisible();
});

test("shows clean fallbacks when overview metrics are unavailable", async () => {
  const cardWithoutHistory = card("No history", "1/102", 10);
  cardWithoutHistory.pokeTrace.marketPriceSnapshots = {};
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [cardWithoutHistory],
    salesLeaders: { total: null },
  });
  renderSetExplorer("/set?set=Base+Set");

  const overview = await screen.findByRole("region", {
    name: "Base Set market overview",
  });
  const bestPerformerMetric = within(overview)
    .getByText("Best performer")
    .closest("article");
  const unavailableMovement = within(overview).getByLabelText(
    "7-day Near Mint movement is not available",
  );

  expect(unavailableMovement).toHaveClass(
    "app-price-change--unavailable",
    "ui-render-fade",
  );
  expect(unavailableMovement).toHaveTextContent("—");
  expect(within(overview).queryByText("Building history")).toBeNull();
  expect(bestPerformerMetric).not.toBeNull();
  expect(within(bestPerformerMetric!).getByText("—")).toBeVisible();
  expect(
    within(bestPerformerMetric!).getByText("Price change unavailable"),
  ).toBeVisible();

  const mostSoldMetric = within(overview)
    .getByText("Most sold")
    .closest("article");

  expect(mostSoldMetric).not.toBeNull();
  expect(within(mostSoldMetric!).getByText("—")).toBeVisible();
  expect(
    within(mostSoldMetric!).getByText("Sales data unavailable"),
  ).toBeVisible();
});

test("editing a selected value invalidates it until another option is selected", async () => {
  vi.mocked(loadPokeTraceSet).mockResolvedValue({
    cards: [card("Card 2", "2/102", 10)],
    salesLeaders,
  });
  renderSetExplorer();
  const input = screen.getByRole("combobox", { name: "Set name" });

  fireEvent.focus(input);
  fireEvent.click(screen.getByRole("option", { name: "Base Set" }));
  await screen.findByTestId("set-card");
  vi.mocked(loadPokeTraceSet).mockClear();
  fireEvent.change(input, { target: { value: "Base Set 2" } });
  fireEvent.keyDown(input, { key: "Enter" });

  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(loadPokeTraceSet).not.toHaveBeenCalled();
});

test("disables set cards while a set is loading", () => {
  vi.mocked(loadPokeTraceSet).mockReturnValue(new Promise(() => undefined));
  renderSetExplorer();
  fireEvent.click(screen.getByRole("button", { name: "Open Base Set" }));

  const pendingSet = screen.getByRole("button", { name: "Open Base Set" });
  expect(pendingSet).toBeDisabled();
  expect(pendingSet).toHaveAttribute("aria-current", "true");
  expect(pendingSet).toHaveClass("is-active");
  expect(
    screen.getByRole("status", { name: "Loading card category" }),
  ).toBeVisible();
});
