import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import Search from "./Search";

vi.mock("../../components/databaseSearch/DatabaseSearch", () => ({
  DatabaseSearch: ({
    initialProductType,
  }: {
    initialProductType?: "singles" | "sealed";
  }) => <div>Shared {initialProductType ?? "singles"} search</div>,
}));

vi.mock("../../components/mostSoldGrid/MostSoldGrid", () => ({
  MostSoldGrid: ({ title }: { title: string }) => <section>{title}</section>,
}));

vi.mock("../../components/sealedMostSoldGrid/SealedMostSoldGrid", () => ({
  SealedMostSoldGrid: ({ title }: { title?: string }) => (
    <section>{title ?? "TCG high volume this week"}</section>
  ),
}));

vi.mock(
  "../../components/gradingOpportunitiesGrid/GradingOpportunitiesGrid",
  () => ({
    GradingOpportunitiesGrid: ({ title }: { title: string }) => (
      <section>{title}</section>
    ),
  }),
);

vi.mock("../../components/priceGapGrid/PriceGapGrid", () => ({
  PriceGapGrid: ({ title }: { title: string }) => <section>{title}</section>,
}));

vi.mock("../../components/marketMoversGrid/MarketMoversGrid", () => ({
  MarketMoversGrid: ({ title }: { title: string }) => (
    <section>{title}</section>
  ),
}));

test("uses the shared search experience without replacing market sections", () => {
  render(
    <MemoryRouter>
      <Search />
    </MemoryRouter>,
  );

  expect(screen.getByText("Shared singles search")).toBeInTheDocument();
  expect(screen.getByText("TCG high volume this week")).toBeInTheDocument();
  expect(screen.getByText("Ebay high volume this week")).toBeInTheDocument();
  expect(screen.getByText("Grading opportunities")).toBeInTheDocument();
  expect(
    screen.getByText("Price gap - TCG and Cardmarket"),
  ).toBeInTheDocument();
  expect(screen.getByText("TCG Gainers")).toBeInTheDocument();
});

test("keeps market sections visible when initialized in sealed mode", () => {
  render(
    <MemoryRouter>
      <Search initialProductType="sealed" />
    </MemoryRouter>,
  );

  expect(screen.getByText("Shared sealed search")).toBeInTheDocument();
  expect(screen.getByText("TCG high volume this week")).toBeInTheDocument();
  expect(screen.getByText("Ebay high volume this week")).toBeInTheDocument();
  expect(screen.queryByText("Grading opportunities")).not.toBeInTheDocument();
  expect(
    screen.queryByText("Price gap - TCG and Cardmarket"),
  ).not.toBeInTheDocument();
  expect(screen.getByText("TCG Losers")).toBeInTheDocument();
  expect(screen.getByText("TCG Gainers")).toBeInTheDocument();
});
