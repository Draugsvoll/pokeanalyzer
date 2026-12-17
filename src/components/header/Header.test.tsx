import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { stubViewportMatchMedia } from "../../test/viewportMatchMedia";
import { Header } from "./Header";

const mocks = vi.hoisted(() => ({
  auth: { user: null as null | { uid: string } },
  unlimitedEbay: false,
}));

vi.mock("../../context/authContextValue", () => ({
  useAuth: () => mocks.auth,
}));

vi.mock("../../subscriptions", () => ({
  useMembershipSubscription: () => ({ subscription: null }),
  useCredits: () => ({ creditsRemaining: 0 }),
}));

vi.mock("../../ebay/useEbayCredits", () => ({
  useEbayCredits: () => ({
    credits: { creditsRemaining: 10, unlimited: mocks.unlimitedEbay },
  }),
}));

vi.mock("firebase/firestore", () => ({
  doc: vi.fn(),
  getDoc: vi.fn(),
}));

vi.mock("../../firebase", () => ({ db: {} }));

vi.mock("../loginmodal/Loginmodal", () => ({
  default: () => null,
}));

vi.mock("../embeddedCardSearchDialog/EmbeddedCardSearchDialog", () => ({
  EmbeddedCardSearchDialog: ({ isOpen }: { isOpen: boolean }) =>
    isOpen ? (
      <div role="dialog" aria-modal="true" aria-label="Search cards" />
    ) : null,
}));

function renderHeader(initialEntry = "/") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Header />
    </MemoryRouter>,
  );
}

describe("Header", () => {
  test("ignores the search shortcut over another modal and toggles its own search", () => {
    renderHeader();
    const modal = document.createElement("div");
    modal.setAttribute("aria-modal", "true");
    document.body.append(modal);
    try {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
      expect(screen.queryByRole("dialog", { name: "Search cards" })).toBeNull();
    } finally {
      modal.remove();
    }
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(
      screen.getByRole("dialog", { name: "Search cards" }),
    ).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(screen.queryByRole("dialog", { name: "Search cards" })).toBeNull();
  });

  beforeEach(() => {
    stubViewportMatchMedia({ compact: true });
    mocks.auth.user = null;
    mocks.unlimitedEbay = false;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("provides the full navigation from the compact menu", () => {
    renderHeader();

    const toggle = screen.getByRole("button", { name: "Open navigation" });
    fireEvent.click(toggle);

    const navigation = screen.getByRole("navigation", { name: "Mobile" });
    expect(navigation).toBeVisible();
    expect(
      within(navigation).getByRole("link", { name: "Home" }),
    ).toBeVisible();
    expect(
      within(navigation).getByRole("link", { name: "Explore" }),
    ).toBeVisible();
    expect(
      within(navigation).getByRole("link", { name: "Explore sets" }),
    ).toBeVisible();
    expect(
      within(navigation).getByRole("link", { name: "Grading" }),
    ).toHaveAttribute("href", "/grading-calculator");
    expect(
      within(navigation).getByRole("link", { name: "Portfolio" }),
    ).toBeVisible();
    const labels = within(navigation)
      .getAllByRole("link")
      .map((link) => link.textContent);
    expect(labels.indexOf("Grading")).toBeLessThan(labels.indexOf("Portfolio"));
    expect(
      within(navigation).getByRole("link", { name: "Sign up" }),
    ).toBeVisible();
    expect(
      within(navigation).getByRole("button", { name: "Log in" }),
    ).toBeVisible();
  });

  test("closes the compact menu with Escape", () => {
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    fireEvent.keyDown(window, { key: "Escape" });

    expect(
      screen.queryByRole("navigation", { name: "Mobile" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("closes the compact menu when the viewport expands", () => {
    const viewport = stubViewportMatchMedia({ compact: true });
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeVisible();

    act(() => viewport.set({ compact: false }));

    expect(
      screen.queryByRole("navigation", { name: "Mobile" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("moves focus into the compact menu and restores it on Escape", () => {
    renderHeader();

    const toggle = screen.getByRole("button", { name: "Open navigation" });
    fireEvent.click(toggle);

    expect(
      within(screen.getByRole("navigation", { name: "Mobile" })).getByRole(
        "link",
        { name: "Home" },
      ),
    ).toHaveFocus();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveFocus();
  });

  test("keeps Tab inside the compact menu", () => {
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const toggle = screen.getByRole("button", { name: "Close navigation" });
    const login = within(
      screen.getByRole("navigation", { name: "Mobile" }),
    ).getByRole("button", { name: "Log in" });
    login.focus();
    fireEvent.keyDown(window, { key: "Tab" });
    expect(toggle).toHaveFocus();

    fireEvent.keyDown(window, { key: "Tab", shiftKey: true });
    expect(login).toHaveFocus();
  });

  test("closes the compact menu when the dismiss overlay is clicked", () => {
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss menu" }));

    expect(
      screen.queryByRole("navigation", { name: "Mobile" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  test.each(["/explore", "/card/demo", "/sealed", "/sealed/product-1"])(
    "keeps Explore active on %s",
    (initialEntry) => {
      renderHeader(initialEntry);

      expect(
        screen.getAllByRole("link", { name: "Explore" })[0],
      ).toHaveAttribute("aria-current", "page");
    },
  );
});

test("shows unlimited eBay access in the signed-in credit display", () => {
  mocks.auth.user = { uid: "user-1" };
  mocks.unlimitedEbay = true;
  renderHeader();
  expect(
    screen.getByRole("link", { name: /Unlimited Market credits/ }),
  ).toBeVisible();
});

test("shows only Market credits while card AI analysis is disabled", () => {
  mocks.auth.user = { uid: "user-1" };
  mocks.unlimitedEbay = false;
  renderHeader();
  const balance = screen.getByRole("link", {
    name: /10 Market credits remaining/,
  });
  expect(balance).toHaveAttribute("href", "/profile");
  expect(balance).toHaveTextContent("10 Market credits");
  expect(balance).not.toHaveTextContent("AI");
  expect(balance.querySelector(".header__credits-separator")).toBeNull();
});
