import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { viewportMatchMedia } from "../../test/viewportMatchMedia";
import { SealedEbaySection } from "./SealedEbaySection";
import { SealedTcgSection } from "./SealedTcgSection";

const mocks = vi.hoisted(() => ({
  authenticatedFetch: vi.fn(),
  refreshCredits: vi.fn(),
  updateCredits: vi.fn(),
}));

vi.mock("../../context/authContextValue", () => ({
  useAuth: () => ({
    user: { uid: "user", emailVerified: true },
    loading: false,
  }),
}));

vi.mock("../../ebay/useEbayCredits", () => ({
  useEbayCredits: () => ({
    credits: {
      planId: "basic",
      membershipCreditsRemaining: 5,
      membershipCreditsTotal: 5,
      membershipCreditsUsed: 0,
      bonusCreditsRemaining: 0,
      bonusCreditsTotal: 0,
      bonusCreditsUsed: 0,
      creditsRemaining: 5,
      version: 1,
    },
    refreshCredits: mocks.refreshCredits,
    updateCredits: mocks.updateCredits,
    error: "",
  }),
}));

vi.mock("../../utils/authenticatedFetch", () => ({
  authenticatedFetch: mocks.authenticatedFetch,
}));

vi.mock("../../components/loginmodal/Loginmodal", () => ({
  default: () => null,
}));

const credits = {
  planId: "basic",
  membershipCreditsRemaining: 5,
  membershipCreditsTotal: 5,
  membershipCreditsUsed: 0,
  bonusCreditsRemaining: 0,
  bonusCreditsTotal: 0,
  bonusCreditsUsed: 0,
  creditsRemaining: 5,
  version: 1,
};

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => viewportMatchMedia(query, { dual: true })),
  );
  vi.clearAllMocks();
});

afterEach(() => vi.unstubAllGlobals());

test("miscellaneous sealed eBay results require Pokemon in each title", async () => {
  mocks.authenticatedFetch.mockResolvedValueOnce(
    Response.json({
      data: {
        sold: {
          items: [
            {
              title: "Pok\u00e9mon TCG Valentine Box",
              listingType: "sold",
              soldPrice: "25.00",
              soldCurrency: "USD",
            },
            {
              title: "Valentine Box without game name",
              listingType: "sold",
              soldPrice: "20.00",
              soldCurrency: "USD",
            },
          ],
        },
        active: {
          items: [
            {
              title: "Pokemon TCG Valentine Box listing",
              listingType: "active",
              currentPrice: "30.00",
              currentCurrency: "USD",
            },
            {
              title: "Valentine Box listing without game name",
              listingType: "active",
              currentPrice: "27.00",
              currentCurrency: "USD",
            },
          ],
        },
        request_query: "valentine box",
      },
      credits,
    }),
  );

  render(
    <MemoryRouter>
      <SealedEbaySection
        productId="sealed-1"
        productName="Valentine Box"
        setName="Miscellaneous Cards & Products"
      />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));

  const salesPanel = await screen.findByRole("region", {
    name: "eBay sealed product sold results",
  });
  expect(
    within(salesPanel).getByText("Pok\u00e9mon TCG Valentine Box"),
  ).toBeVisible();
  expect(
    within(salesPanel).queryByText("Valentine Box without game name"),
  ).not.toBeInTheDocument();

  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "Ebay listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );
  const listingsPanel = screen.getByRole("region", {
    name: "eBay sealed product active results",
  });
  expect(
    within(listingsPanel).getByText("Pokemon TCG Valentine Box listing"),
  ).toBeVisible();
  expect(
    within(listingsPanel).queryByText(
      "Valentine Box listing without game name",
    ),
  ).not.toBeInTheDocument();
});

test("sealed eBay shows shipping on listings but not on sales in Both view", async () => {
  mocks.authenticatedFetch.mockResolvedValueOnce(
    Response.json({
      data: {
        sold: {
          items: [
            {
              title: "Sold sealed item",
              listingType: "sold",
              soldPrice: "25.00",
              soldCurrency: "USD",
              shippingPrice: "5.70",
              shippingCurrency: "USD",
            },
          ],
        },
        active: {
          items: [
            {
              title: "Listed sealed item",
              listingType: "active",
              currentPrice: "30.00",
              currentCurrency: "USD",
              shippingPrice: "5.70",
              shippingCurrency: "USD",
            },
            {
              title: "Listed free shipping item",
              listingType: "active",
              currentPrice: "31.00",
              currentCurrency: "USD",
              shippingPrice: "0",
              shippingCurrency: "USD",
            },
          ],
        },
        request_query: "sealed item",
      },
      credits,
    }),
  );

  render(
    <MemoryRouter>
      <SealedEbaySection
        productId="sealed-1"
        productName="Sealed item"
        setName="Test set"
      />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));

  const salesPanel = await screen.findByRole("region", {
    name: "eBay sealed product sold results",
  });
  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "Ebay listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );

  const listingsPanel = screen.getByRole("region", {
    name: "eBay sealed product active results",
  });
  expect(
    within(salesPanel).queryByText("$5.70 Shipping"),
  ).not.toBeInTheDocument();
  expect(within(listingsPanel).getByText("$5.70 Shipping")).toBeVisible();
  expect(within(listingsPanel).getByText("Free Shipping")).toBeVisible();
  expect(screen.queryByText("0 shipping")).not.toBeInTheDocument();

  fireEvent.change(
    screen.getByRole("searchbox", { name: "Include keywords" }),
    {
      target: { value: "listed" },
    },
  );
  fireEvent.change(
    screen.getByRole("searchbox", { name: "Exclude keywords" }),
    {
      target: { value: "free" },
    },
  );
  expect(within(listingsPanel).getByText("$5.70 Shipping")).toBeVisible();
  expect(
    within(listingsPanel).queryByText("Free Shipping"),
  ).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(within(listingsPanel).getByText("Free Shipping")).toBeVisible();
});

test("sealed TCG shows shipping on listings but not on sales in Both view", async () => {
  mocks.authenticatedFetch.mockResolvedValueOnce(
    Response.json({
      data: {
        productId: 123,
        fetchedAt: "2026-10-28T12:00:00Z",
        sales: [
          {
            price: 25,
            shippingPrice: 2,
            condition: "Near Mint",
            variant: "Holofoil",
            language: "English",
            quantity: 1,
            soldDate: "2026-10-01T12:00:00Z",
          },
        ],
        offers: [
          {
            price: 30,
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
        offersMatched: true,
      },
      credits,
    }),
  );

  render(
    <MemoryRouter>
      <SealedTcgSection
        productId="sealed-1"
        productName="Sealed item"
        setName="Test set"
      />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));

  const salesPanel = await screen.findByRole("region", {
    name: "TCGplayer sealed product sold results",
  });
  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );

  expect(
    within(salesPanel).queryByText("$2.00 Shipping"),
  ).not.toBeInTheDocument();
  expect(
    within(
      screen.getByRole("region", {
        name: "TCGplayer sealed product active results",
      }),
    ).getByText("$3.00 Shipping"),
  ).toBeVisible();
});

test("sealed TCG hides Unopened metadata and renders available row images", async () => {
  const saleImage = "https://tcgplayer-cdn.example/sealed-sale.jpg";
  const listingImage = "https://seller-images.example/sealed-listing.jpg";
  mocks.authenticatedFetch.mockResolvedValueOnce(
    Response.json({
      data: {
        productId: 123,
        fetchedAt: "2026-10-28T12:00:00Z",
        sales: [
          {
            price: 25,
            shippingPrice: 2,
            condition: "Unopened",
            variant: "Normal",
            language: "English",
            quantity: 1,
            soldDate: "2026-10-01T12:00:00Z",
            imageUrl: saleImage,
          },
          {
            price: 20,
            shippingPrice: 2,
            condition: "Near Mint",
            variant: "Normal",
            language: "English",
            quantity: 1,
            soldDate: "2026-10-02T12:00:00Z",
          },
        ],
        offers: [
          {
            price: 30,
            shippingPrice: 3,
            condition: "Unopened",
            printing: "Normal",
            language: "English",
            quantity: 1,
            sellerName: "Seller",
            sellerRating: null,
            verifiedSeller: null,
            directSeller: null,
            imageUrl: listingImage,
          },
        ],
        offersMatched: true,
      },
      credits,
    }),
  );

  render(
    <MemoryRouter>
      <SealedTcgSection
        productId="sealed-1"
        productName="Sealed item"
        setName="Test set"
      />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole("button", { name: "1 Market credit" }));

  const salesPanel = await screen.findByRole("region", {
    name: "TCGplayer sealed product sold results",
  });
  expect(within(salesPanel).queryByText("Unopened")).not.toBeInTheDocument();
  expect(within(salesPanel).getByText("Near Mint")).toBeVisible();
  expect(
    salesPanel.querySelector(".marketplace-listings__image-trigger img"),
  ).toHaveAttribute("src", saleImage);

  fireEvent.click(
    within(
      screen.getByRole("radiogroup", { name: "TCG listing type" }),
    ).getByRole("radio", { name: "Both" }),
  );
  const listingsPanel = screen.getByRole("region", {
    name: "TCGplayer sealed product active results",
  });
  expect(within(listingsPanel).queryByText("Unopened")).not.toBeInTheDocument();
  expect(
    listingsPanel.querySelector(".marketplace-listings__image-trigger img"),
  ).toHaveAttribute("src", listingImage);
});
