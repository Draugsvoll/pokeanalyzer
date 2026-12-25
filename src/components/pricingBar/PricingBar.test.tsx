import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { expect, test, vi } from "vitest";
import type { User } from "firebase/auth";
import { MEMBERSHIP_PLANS } from "../../../shared/subscriptions/plans";
import { AuthContext } from "../../context/authContextValue";
import { PricingBar } from "./PricingBar";

function renderPricingBar(pricingBar: ReactElement, user: User | null = null) {
  return render(
    <AuthContext.Provider value={{ loading: false, logout: vi.fn(), user }}>
      {pricingBar}
    </AuthContext.Provider>,
  );
}

test("renders only the membership plan columns", () => {
  renderPricingBar(<PricingBar plans={MEMBERSHIP_PLANS} />);

  expect(
    screen.queryByRole("heading", { name: "Choose your membership" }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Free" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Basic" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Pro" })).toBeVisible();
  expect(
    screen.getAllByText(
      "Weekly market report, market brief and collector picks",
    ),
  ).toHaveLength(2);
  expect(screen.getByText("$5.99")).toBeVisible();
  expect(screen.getByText("$2.99")).toBeVisible();
  expect(screen.getByText("5 Market credits every month")).toBeVisible();
  expect(screen.getByText("400 Market credits every month")).toBeVisible();
  expect(
    screen.getByText("Explore card details and market prices at no cost."),
  ).toBeVisible();
  expect(
    screen.getByText("Track 10 cards in portfolio & watchlist"),
  ).toBeVisible();
  expect(document.querySelectorAll(".default-container-inner")).toHaveLength(3);
});

test("renders plan descriptions and features from the supplied configuration", () => {
  const configuredPlan = {
    ...MEMBERSHIP_PLANS[0],
    description: "Configured plan description",
    features: [{ label: "Configured plan feature" }],
  };

  renderPricingBar(<PricingBar plans={[configuredPlan]} />);

  expect(screen.getByText("Configured plan description")).toBeVisible();
  expect(screen.getByText("Configured plan feature")).toBeVisible();
  expect(
    screen.queryByText("Track 10 cards in portfolio & watchlist"),
  ).toBeNull();
});

test("renders full pricing cards when embedded and delegates plan actions", () => {
  const chooseBasic = vi.fn();

  renderPricingBar(
    <PricingBar
      currentPlanId="free"
      getPlanAction={(plan) => ({
        disabled: plan.id === "free",
        label: plan.id === "free" ? "Current plan" : `Choose ${plan.name}`,
        onClick: plan.id === "basic" ? chooseBasic : undefined,
      })}
      plans={MEMBERSHIP_PLANS}
    />,
    { uid: "user-1" } as User,
  );

  expect(
    screen.queryByRole("button", { name: "Current plan" }),
  ).not.toBeInTheDocument();
  const currentPlanCard = document.querySelector(".pricing-bar__plan--free");
  expect(currentPlanCard).toHaveClass("is-current");
  expect(
    currentPlanCard?.querySelector(".pricing-bar__current-indicator"),
  ).toHaveTextContent("Current plan");
  expect(document.querySelector(".pricing-bar__plan--pro")).not.toHaveClass(
    "is-current",
  );
  expect(screen.getByText("10 Market credits at signup")).toBeVisible();

  fireEvent.click(screen.getByRole("button", { name: "Choose Basic" }));
  expect(chooseBasic).toHaveBeenCalledOnce();
});

test("does not highlight a current plan while signed out", () => {
  renderPricingBar(
    <PricingBar currentPlanId="free" plans={MEMBERSHIP_PLANS} />,
  );

  expect(document.querySelector(".pricing-bar__plan.is-current")).toBeNull();
});
