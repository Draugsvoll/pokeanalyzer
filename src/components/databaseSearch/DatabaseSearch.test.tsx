import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { getGradingOpportunityList } from "../../services/gradingOpportunityListApi";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import type { PokemonCard } from "../../types/pokemon";
import type { ReactNode } from "react";
import { DatabaseSearch } from "./DatabaseSearch";

const mocks = vi.hoisted(() => ({
  loadPokeTraceFilterOptions: vi.fn(),
  searchResponse: vi.fn(),
  fetchSealedFilterOptions: vi.fn(),
  searchSealedProducts: vi.fn(),
}));

vi.mock("../../services/gradingOpportunityListApi", () => ({
  getGradingOpportunityList: vi.fn().mockResolvedValue(null),
}));

vi.mock("../../services/pokeTraceFilterOptions", () => ({
  loadPokeTraceFilterOptions: mocks.loadPokeTraceFilterOptions,
}));

vi.mock("../../services/sealedApi", () => ({
  fetchSealedFilterOptions: mocks.fetchSealedFilterOptions,
  searchSealedProducts: mocks.searchSealedProducts,
}));

vi.mock("../pokemonCardView/PokemonCardView", () => ({
  PokemonCardView: ({
    card,
    marketDisplay,
    badge,
  }: {
    card: PokemonCard;
    badge?: ReactNode;
    marketDisplay?: { marketLabel?: string; price?: number };
  }) => (
    <div>
      <span>{card.name}</span> {marketDisplay?.marketLabel}{" "}
      {marketDisplay?.price}
      {badge}
    </div>
  ),
}));

function card(id: string, name: string): PokemonCard {
  return {
    id,
    image: "",
    name,
    pokeTrace: { currency: "USD", marketplaceUrls: {}, prices: {} },
    set: { id: "base-set", name: "Base Set" },
  };
}

function pricedCard(id: string, name: string, price: number): PokemonCard {
  const result = card(id, name);
  result.pokeTrace.prices = {
    tcgplayer: { NEAR_MINT: { avg: price } },
  };
  return result;
}

test("grading filter uses the loaded results and their normal NM price without another search", async () => {
  vi.mocked(getGradingOpportunityList).mockResolvedValue({
    schemaVersion: 2,
    generatedAt: new Date().toISOString(),
    items: [{ cardId: "match", psa10Price: 1000 }],
  });
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () =>
      serverResponse([
        pricedCard("match", "Matching Card", 50),
        pricedCard("other", "Other Card", 100),
      ]),
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();
  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "card" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  await screen.findByText("Matching Card");
  const checkbox = await screen.findByRole("checkbox", {
    name: "1 Grading opportunity",
  });
  fireEvent.click(checkbox);
  expect(screen.queryByText("Other Card")).toBeNull();
  expect(
    screen.getByLabelText(
      "20 times TCGPlayer Near Mint price, based on eBay PSA 10 30-day median",
    ),
  ).toBeVisible();
  fireEvent.click(checkbox);
  expect(screen.getByText("Other Card")).toBeVisible();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

function changedCard(
  id: string,
  name: string,
  currentPrice: number,
  sevenDayPrice: number,
): PokemonCard {
  const result = pricedCard(id, name, currentPrice);
  result.pokeTrace.marketPriceSnapshots = { "7d": sevenDayPrice };
  return result;
}

function serverResponse(items: PokemonCard[], total = items.length) {
  return { items, total };
}

function renderSearch() {
  return render(
    <MemoryRouter>
      <DatabaseSearch />
    </MemoryRouter>,
  );
}

function LocationPath() {
  return <output aria-label="Current path">{useLocation().pathname}</output>;
}

function SearchHistoryControls() {
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <>
      <output aria-label="Current search">{location.search}</output>
      <button onClick={() => navigate(-1)} type="button">
        Back
      </button>
    </>
  );
}

beforeEach(() => {
  window.sessionStorage.removeItem("pokelyzer:sealed-mode");
  vi.mocked(getGradingOpportunityList).mockReset().mockResolvedValue(null);
  mocks.loadPokeTraceFilterOptions.mockReset();
  mocks.loadPokeTraceFilterOptions.mockResolvedValue(null);
  mocks.searchResponse.mockReset();
  mocks.searchResponse.mockReturnValue(null);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(String(input));
      if (!url.pathname.endsWith("/api/cards/search")) {
        return { json: async () => ({}), ok: true } as Response;
      }
      const params = url.searchParams;
      const results = await mocks.searchResponse({
        cardNumber: params.get("cardNumber") ?? "",
        condition: params.get("condition") ?? "",
        maxPrice: params.has("maxPrice")
          ? Number(params.get("maxPrice"))
          : undefined,
        minPrice: params.has("minPrice")
          ? Number(params.get("minPrice"))
          : undefined,
        pokemonName: params.get("pokemonName") ?? "",
        rarity: params.get("rarity") ?? "",
        setName: params.get("setName") ?? "",
        ...(params.get("setNameExact") === "true" && { setNameExact: true }),
      });
      const items = results ?? [];
      return { json: async () => serverResponse(items), ok: true } as Response;
    }),
  );
  mocks.fetchSealedFilterOptions.mockReset();
  mocks.fetchSealedFilterOptions.mockResolvedValue({
    productFamilies: [],
    setNames: [],
  });
  mocks.searchSealedProducts.mockReset();
  mocks.searchSealedProducts.mockResolvedValue({ items: [], total: 0 });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("switches and focuses the shared search hero mode without changing the route", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <DatabaseSearch />
      <LocationPath />
    </MemoryRouter>,
  );

  const searchHero = document.querySelector(".search-hero");
  const initialSearchMode = document.querySelector(".database-search-mode");
  expect(searchHero).not.toBeNull();
  expect(initialSearchMode).not.toHaveClass("ui-render-fade");
  expect(screen.getByRole("textbox", { name: "Pokemon name" })).toBeVisible();

  fireEvent.click(screen.getByRole("radio", { name: "Sealed" }));

  expect(
    screen.getByRole("textbox", { name: "Sealed product name" }),
  ).toHaveFocus();
  expect(
    screen.getByRole("heading", { name: "Know your next card." }),
  ).toBeVisible();
  expect(
    screen.queryByRole("spinbutton", { name: "Minimum price" }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  expect(
    screen.getByRole("spinbutton", { name: "Minimum price" }),
  ).toBeVisible();
  expect(document.querySelector(".search-hero")).toBe(searchHero);
  const sealedSearchMode = document.querySelector(".database-search-mode");
  expect(sealedSearchMode).not.toBe(initialSearchMode);
  expect(sealedSearchMode).not.toHaveClass("ui-render-fade");
  expect(screen.getByLabelText("Current path")).toHaveTextContent("/");

  fireEvent.click(screen.getByRole("radio", { name: "Singles" }));

  expect(screen.getByRole("textbox", { name: "Pokemon name" })).toHaveFocus();
  expect(document.querySelector(".database-search-mode")).not.toHaveClass(
    "ui-render-fade",
  );
  expect(document.querySelector(".search-hero")).toBe(searchHero);
  expect(screen.getByLabelText("Current path")).toHaveTextContent("/");
});

test("reports product mode changes resolved from browser history", async () => {
  const onProductTypeChange = vi.fn();

  render(
    <MemoryRouter
      initialEntries={["/explore?mode=sealed", "/explore?mode=singles"]}
      initialIndex={1}
    >
      <DatabaseSearch onProductTypeChange={onProductTypeChange} />
      <SearchHistoryControls />
    </MemoryRouter>,
  );

  await waitFor(() => {
    expect(onProductTypeChange).toHaveBeenLastCalledWith("singles");
  });

  fireEvent.click(screen.getByRole("button", { name: "Back" }));

  await waitFor(() => {
    expect(onProductTypeChange).toHaveBeenLastCalledWith("sealed");
  });
});

test("clears URL criteria instead of carrying fields between product modes", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/explore?mode=singles&set=Base+Set&type=booster_box&condition=NEAR_MINT",
      ]}
    >
      <DatabaseSearch />
      <SearchHistoryControls />
    </MemoryRouter>,
  );

  expect(screen.getByRole("combobox", { name: "Set name" })).toHaveValue(
    "Base Set",
  );

  fireEvent.click(screen.getByRole("radio", { name: "Sealed" }));

  await waitFor(() => {
    expect(screen.getByLabelText("Current search")).toHaveTextContent(/^$/);
    expect(screen.getByRole("combobox", { name: "Set name" })).toHaveValue("");
    expect(
      screen.getByRole("button", { name: "Product type" }),
    ).toHaveTextContent("Type");
  });
});

test("uses inline filter labels and defaults condition to Near Mint", () => {
  renderSearch();

  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));

  expect(
    screen.getByRole("spinbutton", { name: "Minimum price" }),
  ).toHaveAttribute("placeholder", "Min");
  expect(
    screen.getByRole("spinbutton", { name: "Maximum price" }),
  ).toHaveAttribute("placeholder", "Max");
  expect(
    screen.getByRole("combobox", { name: "Filter by rarity" }),
  ).toHaveAttribute("placeholder", "Rarity");

  const condition = screen.getByRole("button", {
    name: "Filter by condition",
  });
  expect(condition).toHaveTextContent("Near Mint");
  fireEvent.click(condition);
  expect(screen.queryByRole("option", { name: "Any" })).not.toBeInTheDocument();
});

test("stores Singles criteria in the URL and restores searches on Back", async () => {
  mocks.searchResponse.mockImplementation(
    ({ pokemonName }: { pokemonName: string }) => [
      card(`card-${pokemonName}`, `${pokemonName} result`),
    ],
  );
  render(
    <MemoryRouter>
      <DatabaseSearch />
      <SearchHistoryControls />
    </MemoryRouter>,
  );

  const nameInput = screen.getByRole("textbox", { name: "Pokemon name" });
  fireEvent.change(nameInput, { target: { value: "first" } });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(await screen.findByText("first result")).toBeInTheDocument();
  expect(screen.getByLabelText("Current search")).toHaveTextContent(
    "?mode=singles&name=first&condition=NEAR_MINT",
  );

  await waitFor(
    () => {
      expect(screen.getByRole("button", { name: "Search" })).toBeEnabled();
    },
    { timeout: 2_000 },
  );
  fireEvent.change(nameInput, { target: { value: "second" } });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  expect(await screen.findByText("second result")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Back" }));

  await waitFor(() => {
    expect(nameInput).toHaveValue("first");
    expect(screen.getByText("first result")).toBeInTheDocument();
  });
});

test("writes every submitted Singles filter to the URL", async () => {
  mocks.searchResponse.mockReturnValue([]);
  render(
    <MemoryRouter>
      <DatabaseSearch />
      <SearchHistoryControls />
    </MemoryRouter>,
  );

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "Pikachu" },
  });
  fireEvent.change(screen.getByRole("textbox", { name: "Card number" }), {
    target: { value: "25" },
  });
  fireEvent.change(screen.getByRole("combobox", { name: "Set name" }), {
    target: { value: "Base Set" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  fireEvent.change(screen.getByRole("spinbutton", { name: "Minimum price" }), {
    target: { value: "10" },
  });
  fireEvent.change(screen.getByRole("spinbutton", { name: "Maximum price" }), {
    target: { value: "50" },
  });
  fireEvent.change(screen.getByRole("combobox", { name: "Filter by rarity" }), {
    target: { value: "Holo Rare" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Filter by condition" }));
  fireEvent.click(screen.getByRole("option", { name: "Lightly Played" }));

  await waitFor(() => {
    const params = new URLSearchParams(
      screen.getByLabelText("Current search").textContent ?? "",
    );
    expect(Object.fromEntries(params)).toEqual({
      condition: "LIGHTLY_PLAYED",
      max: "50",
      min: "10",
      mode: "singles",
      name: "Pikachu",
      number: "25",
      rarity: "Holo Rare",
      set: "Base Set",
    });
  });
});

test("removes cleared Singles filters from the URL", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/explore?mode=singles&name=Pikachu&min=10&max=50&rarity=Holo+Rare&condition=LIGHTLY_PLAYED",
      ]}
    >
      <DatabaseSearch />
      <SearchHistoryControls />
    </MemoryRouter>,
  );

  const filtersButton = screen.getByRole("button", {
    name: /^Search filters,/,
  });
  fireEvent.click(filtersButton);
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));

  await waitFor(() => {
    const params = new URLSearchParams(
      screen.getByLabelText("Current search").textContent ?? "",
    );
    expect(Object.fromEntries(params)).toEqual({
      mode: "singles",
      name: "Pikachu",
    });
  });
  expect(filtersButton).toHaveAttribute("aria-expanded", "false");
  expect(
    screen.queryByRole("spinbutton", { name: "Minimum price" }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("group", { name: "Optional search filters" }),
  ).not.toBeInTheDocument();
});

test("shows server search results", async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse([card("card-api", "API Charizard")]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "charizard" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(screen.getByLabelText("Searching")).toBeInTheDocument();
  expect(await screen.findByText("API Charizard")).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledOnce();
});

test("suggests matching rarity options from filter options", async () => {
  mocks.loadPokeTraceFilterOptions.mockResolvedValue({
    rarities: ["Future Rare", "Holo Rare"],
    setNames: [],
    setSummaries: [],
  });
  renderSearch();

  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  const rarityInput = screen.getByRole("combobox", {
    name: "Filter by rarity",
  });
  fireEvent.change(rarityInput, { target: { value: "future" } });

  const futureRareOption = await screen.findByRole("option", {
    name: "Future Rare",
  });
  expect(futureRareOption).toHaveAttribute("tabindex", "-1");
  expect(
    screen.queryByRole("option", { name: "Holo Rare" }),
  ).not.toBeInTheDocument();

  fireEvent.click(futureRareOption);
  expect(rarityInput).toHaveValue("Future Rare");
  await waitFor(() => {
    expect(mocks.searchResponse).toHaveBeenCalledWith({
      cardNumber: "",
      condition: "NEAR_MINT",
      maxPrice: undefined,
      minPrice: undefined,
      pokemonName: "",
      rarity: "Future Rare",
      setName: "",
    });
  });

  mocks.searchResponse.mockClear();
  fireEvent.click(rarityInput);
  expect(rarityInput).toHaveValue("");
  expect(mocks.searchResponse).not.toHaveBeenCalled();
});

test("marks a suggested set name exact and preserves it when reopened", async () => {
  mocks.loadPokeTraceFilterOptions.mockResolvedValue({
    rarities: [],
    setNames: ["Base Set", "Base Set 2"],
    setSummaries: [],
  });
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse([]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  const setNameInput = screen.getByRole("combobox", { name: "Set name" });
  fireEvent.change(setNameInput, { target: { value: "base" } });

  const baseSetOption = await screen.findByRole("option", {
    name: "Base Set",
  });
  expect(
    screen.getByRole("option", { name: "Base Set 2" }),
  ).toBeInTheDocument();
  fireEvent.click(baseSetOption);

  expect(
    await screen.findByText(/^0 cards matching .*Base Set/),
  ).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3001/api/cards/search?setName=Base+Set&setNameExact=true&condition=NEAR_MINT",
    { signal: expect.any(AbortSignal) },
  );

  fireEvent.click(setNameInput);
  expect(setNameInput).toHaveValue("Base Set");
  expect(
    screen.getByRole("button", { name: "Clear set filter" }),
  ).toBeVisible();
  expect(fetchMock).toHaveBeenCalledOnce();
});

test("keeps static set suggestions when filter options are unavailable", async () => {
  renderSearch();

  const setNameInput = screen.getByRole("combobox", { name: "Set name" });
  fireEvent.change(setNameInput, { target: { value: "aquapolis" } });

  expect(
    await screen.findByRole("option", { name: "Aquapolis" }),
  ).toBeInTheDocument();
});

test("keeps a typed set name as a partial match", async () => {
  mocks.searchResponse.mockReturnValue([]);
  renderSearch();

  fireEvent.change(screen.getByRole("combobox", { name: "Set name" }), {
    target: { value: "base" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(
    await screen.findByText(/^0 cards matching .*Base/),
  ).toBeInTheDocument();
  expect(mocks.searchResponse).toHaveBeenCalledWith({
    cardNumber: "",
    condition: "NEAR_MINT",
    maxPrice: undefined,
    minPrice: undefined,
    pokemonName: "",
    rarity: "",
    setName: "base",
  });
});

test("shows API search results", async () => {
  mocks.searchResponse.mockReturnValue(null);
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse([card("card-api", "API Charizard")]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "charizard" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(await screen.findByText("API Charizard")).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3001/api/cards/search?pokemonName=charizard&condition=NEAR_MINT",
    { signal: expect.any(AbortSignal) },
  );
});

test("uses the server search endpoint", async () => {
  mocks.searchResponse.mockReturnValue(null);
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse([card("card-api", "API Charizard")]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "charizard" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(await screen.findByText("API Charizard")).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledOnce();
});

test("aborts an active server search when the component unmounts", async () => {
  mocks.searchResponse.mockReturnValue(null);
  let requestSignal: AbortSignal | undefined;
  const fetchMock = vi.fn<typeof fetch>().mockImplementation((_input, init) => {
    requestSignal = init?.signal ?? undefined;
    return new Promise<Response>((_resolve, reject) => {
      requestSignal?.addEventListener(
        "abort",
        () => reject(requestSignal?.reason),
        { once: true },
      );
    });
  });
  vi.stubGlobal("fetch", fetchMock);
  const { unmount } = renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "charizard" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
  expect(requestSignal?.aborted).toBe(false);

  unmount();

  expect(requestSignal?.aborted).toBe(true);
});

test("distinguishes an empty search from a failed request", async () => {
  mocks.searchResponse.mockReturnValue([]);
  const { unmount } = renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "missing" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(await screen.findByRole("status")).toHaveTextContent(
    /^0 cards matching .*Missing/,
  );
  expect(screen.getByRole("status")).not.toHaveTextContent("Near Mint");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Sort search results" }),
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Close search results" }),
  ).toBeInTheDocument();

  unmount();
  mocks.searchResponse.mockReturnValue(null);
  const fetchMock = vi
    .fn()
    .mockResolvedValue({ json: async () => [], ok: false, status: 503 });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "charizard" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(
    await screen.findByText(
      "We couldn’t complete your search. Please try again.",
    ),
  ).toHaveAttribute("role", "alert");
  expect(screen.queryByText(/^0 cards matching/)).not.toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Retry" }),
  ).not.toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("hides an empty result summary while the next search loads", async () => {
  mocks.searchResponse.mockReturnValue([]);
  renderSearch();

  const nameInput = screen.getByRole("textbox", { name: "Pokemon name" });
  const searchButton = screen.getByRole("button", { name: "Search" });
  fireEvent.change(nameInput, { target: { value: "missing" } });
  fireEvent.click(searchButton);

  expect(
    await screen.findByText(/^0 cards matching .*Missing/),
  ).toBeInTheDocument();
  expect(screen.getByRole("status")).not.toHaveTextContent("Near Mint");
  await waitFor(() => expect(searchButton).toBeEnabled(), { timeout: 2_000 });

  let resolveNextSearch!: (cards: PokemonCard[]) => void;
  mocks.searchResponse.mockReturnValue(
    new Promise<PokemonCard[]>((resolve) => {
      resolveNextSearch = resolve;
    }),
  );
  fireEvent.change(nameInput, { target: { value: "pikachu" } });
  fireEvent.click(searchButton);

  await waitFor(() => expect(mocks.searchResponse).toHaveBeenCalledTimes(2));
  expect(screen.queryByText(/^0 cards matching/)).not.toBeInTheDocument();

  resolveNextSearch([card("card-pikachu", "Pikachu")]);
  expect(await screen.findByText("Pikachu")).toBeInTheDocument();
});

test("loads every match and reveals results 50 at a time", async () => {
  mocks.searchResponse.mockReturnValue(
    Array.from({ length: 51 }, (_, index) =>
      pricedCard(`card-${index + 1}`, `Card ${index + 1}`, 51 - index),
    ),
  );
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "card" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(await screen.findByText("Card 50")).toBeInTheDocument();
  expect(screen.queryByText("Card 51")).not.toBeInTheDocument();
  expect(mocks.searchResponse).toHaveBeenCalledWith({
    cardNumber: "",
    condition: "NEAR_MINT",
    maxPrice: undefined,
    minPrice: undefined,
    pokemonName: "card",
    rarity: "",
    setName: "",
  });

  fireEvent.click(screen.getByRole("button", { name: "Show more" }));

  expect(screen.getByText("Card 51")).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Show more" }),
  ).not.toBeInTheDocument();
});

test("reveals server fallback results 50 at a time", async () => {
  mocks.searchResponse.mockReturnValue(null);
  const serverResults = Array.from({ length: 51 }, (_, index) =>
    pricedCard(`server-${index + 1}`, `Server Card ${index + 1}`, 51 - index),
  );
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse(serverResults, 51),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "server" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(await screen.findByText(/51 cards matching/)).toBeInTheDocument();
  expect(screen.getByText("Server Card 50")).toBeInTheDocument();
  expect(screen.queryByText("Server Card 51")).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Show more" }));

  expect(screen.getByText("Server Card 51")).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Show more" }),
  ).not.toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("sorts server search results without making another request", async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () =>
      serverResponse([
        pricedCard("low-card", "Low Card", 10),
        pricedCard("high-card", "High Card", 20),
      ]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "card" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  expect(await screen.findByText("High Card")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Sort search results" }),
  ).toHaveTextContent("Sort by");
  expect(
    screen
      .getByText("Low Card")
      .compareDocumentPosition(screen.getByText("High Card")) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Sort search results" }));
  expect(
    screen.queryByRole("option", { name: "Unsorted" }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("option", { name: "Sort by" }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("option", { name: "Price: high–low" }));

  expect(document.querySelector(".grid-view")).toHaveAttribute(
    "aria-busy",
    "true",
  );
  await waitFor(() =>
    expect(
      screen
        .getByText("High Card")
        .compareDocumentPosition(screen.getByText("Low Card")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy(),
  );
  expect(document.querySelector(".grid-view")).not.toHaveAttribute("aria-busy");

  fireEvent.click(screen.getByRole("button", { name: "Sort search results" }));
  fireEvent.click(screen.getByRole("option", { name: "Price: low–high" }));

  await waitFor(() =>
    expect(
      screen
        .getByText("Low Card")
        .compareDocumentPosition(screen.getByText("High Card")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy(),
  );
  expect(fetchMock).toHaveBeenCalledOnce();
});

test("sorts local results by card number", async () => {
  const cardTen = card("card-10", "Card 10");
  cardTen.number = "10";
  const cardTwo = card("card-2", "Card 2");
  cardTwo.number = "2";
  mocks.searchResponse.mockReturnValue([cardTen, cardTwo]);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "card" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  expect(await screen.findByText("Card 10")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Sort search results" }));
  fireEvent.click(screen.getByRole("option", { name: "Number: low–high" }));

  await waitFor(() =>
    expect(
      screen
        .getByText("Card 2")
        .compareDocumentPosition(screen.getByText("Card 10")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy(),
  );
  expect(mocks.searchResponse).toHaveBeenCalledTimes(1);
});

test("sorts server results by 7-day percentage change without refetching", async () => {
  mocks.searchResponse.mockResolvedValue(null);
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () =>
      serverResponse([
        changedCard("steady", "Steady Card", 200, 190),
        changedCard("gainer", "Top Gainer", 150, 100),
      ]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "card" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  expect(await screen.findByText("Steady Card")).toBeInTheDocument();
  expect(
    screen
      .getByText("Steady Card")
      .compareDocumentPosition(screen.getByText("Top Gainer")) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Sort search results" }));
  fireEvent.click(screen.getByRole("option", { name: "% Change: high–low" }));

  await waitFor(() =>
    expect(
      screen
        .getByText("Top Gainer")
        .compareDocumentPosition(screen.getByText("Steady Card")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy(),
  );
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3001/api/cards/search?pokemonName=card&condition=NEAR_MINT",
    { signal: expect.any(AbortSignal) },
  );
});

test("keeps results closed after sorting locally", async () => {
  mocks.searchResponse.mockReturnValue([
    card("card-10", "Card 10"),
    card("card-2", "Card 2"),
  ]);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "card" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  expect(await screen.findByText("Card 10")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Sort search results" }));
  fireEvent.click(screen.getByRole("option", { name: "Number: low–high" }));
  fireEvent.click(screen.getByRole("button", { name: "Close search results" }));

  expect(screen.queryByText("Card 10")).not.toBeInTheDocument();
  expect(screen.queryByText("Card 2")).not.toBeInTheDocument();
});

test("keeps the original server result set while changing sort", async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse([card("card-10", "Card 10")]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "card" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  expect(await screen.findByText("Card 10")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Sort search results" }));
  fireEvent.click(screen.getByRole("option", { name: "Number: low–high" }));

  expect(await screen.findByText("Card 10")).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledOnce();
});

test("does not request the server again when server results are sorted", async () => {
  mocks.searchResponse.mockReturnValue(null);
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () =>
      serverResponse([
        pricedCard("server-1", "Server Card 1", 20),
        pricedCard("server-2", "Server Card 2", 10),
      ]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "server" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  expect(await screen.findByText("Server Card 1")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Sort search results" }));
  fireEvent.click(screen.getByRole("option", { name: "Price: low–high" }));
  await waitFor(() =>
    expect(
      screen
        .getByText("Server Card 2")
        .compareDocumentPosition(screen.getByText("Server Card 1")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy(),
  );
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("supports filter-only searches and forwards the filters", async () => {
  mocks.searchResponse.mockReturnValue(null);
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () =>
      serverResponse([card("filtered-card", "Filtered Charizard")]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  fireEvent.change(screen.getByRole("spinbutton", { name: "Minimum price" }), {
    target: { value: "25" },
  });
  fireEvent.change(screen.getByRole("spinbutton", { name: "Maximum price" }), {
    target: { value: "100" },
  });
  fireEvent.focus(screen.getByRole("combobox", { name: "Filter by rarity" }));
  fireEvent.click(screen.getByRole("option", { name: "Holo Rare" }));

  expect(await screen.findByText("Filtered Charizard")).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3001/api/cards/search?minPrice=25&maxPrice=100&rarity=Holo+Rare&condition=NEAR_MINT",
    { signal: expect.any(AbortSignal) },
  );
});

test("uses the selected TCGPlayer price for condition searches", async () => {
  const lightlyPlayedCard = card("condition-card", "Played Charizard");
  lightlyPlayedCard.pokeTrace.prices = {
    tcgplayer: { LIGHTLY_PLAYED: { avg: 30 } },
  };
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse([lightlyPlayedCard]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  fireEvent.click(screen.getByRole("button", { name: "Filter by condition" }));
  fireEvent.click(screen.getByRole("option", { name: "Lightly Played" }));

  expect(await screen.findByText("Played Charizard")).toBeInTheDocument();
  expect(screen.getByText("Played Charizard").parentElement).toHaveTextContent(
    "Lightly Played 30",
  );
  expect(fetchMock).toHaveBeenCalledOnce();
});

test("changing condition searches immediately, including switching back to Near Mint", async () => {
  const result = pricedCard("condition-switch", "Condition Charizard", 50);
  result.pokeTrace.prices.tcgplayer = {
    NEAR_MINT: { avg: 50 },
    LIGHTLY_PLAYED: { avg: 30 },
  };
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => serverResponse([result]),
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();
  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "charizard" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  fireEvent.click(screen.getByRole("button", { name: "Filter by condition" }));
  fireEvent.click(screen.getByRole("option", { name: "Lightly Played" }));
  const name = await screen.findByText("Condition Charizard");
  expect(name.parentElement).toHaveTextContent("Lightly Played 30");
  fireEvent.click(screen.getByRole("button", { name: "Filter by condition" }));
  fireEvent.click(screen.getByRole("option", { name: "Near Mint" }));
  await waitFor(() => {
    expect(
      screen.getByText("Condition Charizard").parentElement,
    ).toHaveTextContent("50");
  });
  expect(
    screen.getByText("Condition Charizard").parentElement,
  ).not.toHaveTextContent("Near Mint");
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(fetchMock.mock.calls[1][0]).toContain("condition=NEAR_MINT");
});

test("keeps the Near Mint price without rendering its condition label on cards", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () =>
        serverResponse([pricedCard("mint-card", "Mint Charizard", 50)]),
    }),
  );
  renderSearch();
  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "charizard" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  const name = await screen.findByText("Mint Charizard");
  expect(name.parentElement).toHaveTextContent("50");
  expect(name.parentElement).not.toHaveTextContent("Near Mint");
});

test("uses the server fallback when local condition search is unavailable", async () => {
  const lightlyPlayedCard = card("server-condition", "Server Charizard");
  lightlyPlayedCard.pokeTrace.prices = {
    tcgplayer: { LIGHTLY_PLAYED: { avg: 30 } },
  };
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse([lightlyPlayedCard]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  fireEvent.click(screen.getByRole("button", { name: "Filter by condition" }));
  fireEvent.click(screen.getByRole("option", { name: "Lightly Played" }));

  expect(await screen.findByText("Server Charizard")).toBeInTheDocument();
  expect(screen.getByText("Server Charizard").parentElement).toHaveTextContent(
    "Lightly Played 30",
  );
  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3001/api/cards/search?condition=LIGHTLY_PLAYED",
    { signal: expect.any(AbortSignal) },
  );
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

test("shows an empty state when a condition search has no matches", async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => serverResponse([]),
    ok: true,
  });
  vi.stubGlobal("fetch", fetchMock);
  renderSearch();

  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  fireEvent.click(screen.getByRole("button", { name: "Filter by condition" }));
  fireEvent.click(screen.getByRole("option", { name: "Damaged" }));

  expect(
    await screen.findByText(/^0 cards matching .*Damaged/),
  ).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledOnce();
});

test("prevents a search when the minimum price exceeds the maximum", () => {
  mocks.searchResponse.mockReturnValue([]);
  renderSearch();

  fireEvent.click(screen.getByRole("button", { name: "Search filters" }));
  fireEvent.change(screen.getByRole("spinbutton", { name: "Minimum price" }), {
    target: { value: "100" },
  });
  fireEvent.change(screen.getByRole("spinbutton", { name: "Maximum price" }), {
    target: { value: "25" },
  });

  expect(
    screen.getByRole("spinbutton", { name: "Minimum price" }),
  ).not.toHaveAttribute("aria-invalid");
  const maximumPrice = screen.getByRole("spinbutton", {
    name: "Maximum price",
  });
  const validationMessage = screen.getByText(
    "Maximum price cannot be lower than minimum price.",
  );
  expect(maximumPrice).toHaveAttribute("aria-invalid", "true");
  expect(maximumPrice).toHaveAttribute(
    "aria-describedby",
    validationMessage.id,
  );
  expect(validationMessage).toHaveClass("database-search-visually-hidden");
  expect(screen.getByRole("button", { name: "Search" })).toBeDisabled();
});

test("closes an embedded search from the results toolbar", async () => {
  mocks.searchResponse.mockReturnValue([card("card-local", "Local Charizard")]);
  const onClose = vi.fn();

  render(
    <MemoryRouter>
      <DatabaseSearch embedded onClose={onClose} />
    </MemoryRouter>,
  );

  fireEvent.change(screen.getByRole("textbox", { name: "Pokemon name" }), {
    target: { value: "charizard" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  fireEvent.click(
    await screen.findByRole("button", { name: "Close search results" }),
  );

  expect(onClose).toHaveBeenCalledOnce();
});

test("switches product type inside embedded search without changing page URL search state", () => {
  render(
    <MemoryRouter initialEntries={["/card/card-1?mode=sealed&name=box"]}>
      <DatabaseSearch embedded />
      <SearchHistoryControls />
    </MemoryRouter>,
  );

  expect(screen.getByRole("radio", { name: "Singles" })).toBeChecked();
  expect(screen.getByRole("textbox", { name: "Pokemon name" })).toHaveValue("");
  expect(
    screen.queryByRole("textbox", { name: "Sealed product name" }),
  ).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("radio", { name: "Sealed" }));

  expect(
    screen.getByRole("textbox", { name: "Sealed product name" }),
  ).toHaveFocus();
  expect(screen.getByLabelText("Current search")).toHaveTextContent(
    "?mode=sealed&name=box",
  );

  fireEvent.click(screen.getByRole("radio", { name: "Singles" }));

  expect(screen.getByRole("textbox", { name: "Pokemon name" })).toHaveFocus();
  expect(screen.getByLabelText("Current search")).toHaveTextContent(
    "?mode=sealed&name=box",
  );
});
