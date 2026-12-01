import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ComponentProps } from "react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, test, vi } from "vitest";
import type { PokemonCard } from "../../types/pokemon";
import type { PortfolioSingle } from "../../types/portfolio";
import { PokemonCardPortfolioView, PokemonCardView } from "./PokemonCardView";

const auth = vi.hoisted(() => ({ user: null as null | { uid: string } }));
vi.mock("../../context/authContextValue", () => ({ useAuth: () => auth }));
vi.mock("../assetSaveActions/AssetSaveActions", () => ({
  AssetSaveActions: () => <div data-testid="save-actions" />,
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
    updatePokemonQuantity: vi.fn(),
  }),
}));

function card(): PokemonCard {
  return {
    id: "card-1",
    image: "",
    name: "Pikachu",
    pokeTrace: {
      currency: "USD",
      marketplaceUrls: {},
      marketPriceSnapshots: { "7d": 100 },
      prices: { tcgplayer: { NEAR_MINT: { avg: 110 } } },
    },
    set: { id: "base-set", name: "Base Set" },
  };
}

function renderCard(
  props: Partial<ComponentProps<typeof PokemonCardView>> = {},
) {
  return render(
    <MemoryRouter>
      <PokemonCardView card={card()} {...props} />
    </MemoryRouter>,
  );
}

describe("PokemonCardView default price change", () => {
  test("shows rarity and variant badges in the same details row", () => {
    const rareCard = card();
    rareCard.rarity = "Holo Rare";
    rareCard.pokeTrace.variant = "reverse_holofoil";

    const { container } = render(
      <MemoryRouter>
        <PokemonCardView card={rareCard} />
      </MemoryRouter>,
    );

    const badgeRow = container.querySelector(".product-card__badges");
    expect(badgeRow).toContainElement(screen.getByText("reverse holofoil"));
    expect(badgeRow).toContainElement(screen.getByText("Holo Rare"));
    expect(screen.getByText("Holo Rare").closest(".app-badge")).toHaveClass(
      "app-badge--accent-blue",
    );
  });

  test("shows the seven-day change for the default TCGPlayer Near Mint price", () => {
    const { container } = renderCard();

    expect(container.querySelector(".app-price-change")).toHaveAttribute(
      "title",
      "7-day TCGPlayer Near Mint change",
    );
    expect(screen.getByText("7d")).toHaveClass("app-price-change__period");
  });

  test("always displays card prices in USD", () => {
    const malformedCurrencyCard = card();
    malformedCurrencyCard.pokeTrace.currency = "EUR";

    render(
      <MemoryRouter>
        <PokemonCardView card={malformedCurrencyCard} />
      </MemoryRouter>,
    );

    expect(screen.getByText("$110.00")).toBeInTheDocument();
    expect(screen.queryByText("€110.00")).not.toBeInTheDocument();
  });

  test("shows the default change for an explicit Near Mint display", () => {
    renderCard({
      marketDisplay: {
        condition: "NEAR_MINT",
        price: 110,
        source: "tcgplayer",
      },
    });

    expect(screen.getByText("10.0%")).toBeInTheDocument();
  });

  test("does not apply the Near Mint snapshot to another condition", () => {
    const { container } = renderCard({
      marketDisplay: {
        condition: "LIGHTLY_PLAYED",
        price: 90,
        source: "tcgplayer",
      },
    });

    expect(container.querySelector(".app-price-change")).toBeNull();
  });

  test("does not apply the TCGPlayer snapshot to another source", () => {
    const { container } = renderCard({
      marketDisplay: {
        condition: "NEAR_MINT",
        price: 90,
        source: "ebay",
      },
    });

    expect(container.querySelector(".app-price-change")).toBeNull();
  });

  test("does not show a change without a current Near Mint price", () => {
    const withoutCurrentPrice = card();
    withoutCurrentPrice.pokeTrace.prices = {};
    const { container } = render(
      <MemoryRouter>
        <PokemonCardView card={withoutCurrentPrice} />
      </MemoryRouter>,
    );

    expect(container.querySelector(".app-price-change")).toBeNull();
  });

  test("keeps an explicitly supplied category change", () => {
    renderCard({
      marketDisplay: {
        changePercent: 25,
        condition: "NEAR_MINT",
        price: 110,
        source: "tcgplayer",
      },
    });

    expect(screen.getByText("25.0%")).toBeInTheDocument();
    expect(screen.queryByText("10.0%")).not.toBeInTheDocument();
  });

  test("renders an unavailable change for a displayed price below $2", () => {
    const { container } = renderCard({
      marketDisplay: {
        changePercent: 25,
        condition: "NEAR_MINT",
        price: 1.99,
        source: "tcgplayer",
      },
    });

    expect(screen.getByText("$1.99")).toBeInTheDocument();
    expect(screen.getByLabelText("Price change unavailable")).toHaveTextContent(
      "—",
    );
    expect(
      container.querySelector(".app-price-change--unavailable"),
    ).not.toBeNull();
  });

  test("respects an explicitly unavailable portfolio comparison", () => {
    const { container } = renderCard({ comparisonPriceSnapshot: null });

    expect(container.querySelector(".app-price-change")).toBeNull();
  });

  test("renders the selected portfolio comparison period", () => {
    const { container } = renderCard({
      comparisonPeriod: "30d",
      comparisonPriceSnapshot: {
        marketPrice: 90,
        recordedAt: "2026-08-29T00:00:00.000Z",
        sourceUpdatedAt: null,
      },
    });

    expect(screen.getByText("30d")).toHaveClass("app-price-change__period");
    expect(container.querySelector(".app-price-change")).toHaveAttribute(
      "title",
      "30-day change since 29 Aug 2026",
    );
  });
});

describe("PokemonCardPortfolioView purchase editing", () => {
  test("offers purchase editing instead of quantity controls", () => {
    const cards: PortfolioSingle[] = [
      {
        ...card(),
        id: "card-1",
        name: "Pikachu",
        quantity: 1,
        type: "single",
      },
      {
        ...card(),
        id: "card-2",
        name: "Sylveon",
        quantity: 5,
        type: "single",
      },
    ];

    render(
      <MemoryRouter>
        {cards.map((portfolioCard) => (
          <PokemonCardPortfolioView
            key={portfolioCard.id}
            card={portfolioCard}
          />
        ))}
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("button", { name: "Edit purchase for Pikachu" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Edit purchase for Sylveon" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /increase .* quantity/i }),
    ).not.toBeInTheDocument();
  });
});

test("read-only cards hide save actions even for signed-in demo viewers", () => {
  auth.user = { uid: "demo-viewer" };
  try {
    const { rerender } = renderCard();
    expect(screen.getByTestId("save-actions")).toBeInTheDocument();
    rerender(
      <MemoryRouter>
        <PokemonCardView card={card()} readOnly />
      </MemoryRouter>,
    );
    expect(screen.queryByTestId("save-actions")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open Pikachu" })).toBeEnabled();
    expect(
      screen.getByRole("button", { name: "Open Pikachu" }),
    ).toHaveAttribute("data-result-open");
  } finally {
    auth.user = null;
  }
});
