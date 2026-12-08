import { Component, useEffect, type ReactNode } from "react";
import { logClientError } from "../../utils/logClientError";
import "./SetPortfolioOverview.scss";

type PortfolioOverviewStatus = "guest" | "loading" | "unavailable" | "ready";

type SetPortfolioOverviewProps = {
  portfolioTitle: "My portfolio" | "Demo portfolio";
  status: PortfolioOverviewStatus;
  singlesCount: number | null;
  setsCount: number | null;
  mappingAvailable: boolean;
  onlyPortfolioSets: boolean;
  onOnlyPortfolioSetsChange: (checked: boolean) => void;
};

type ErrorBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

function formatPortfolioStats(singlesCount: number, setsCount: number | null) {
  const setCountLabel =
    setsCount == null ? "—" : setsCount.toLocaleString("en-US");
  return `${singlesCount.toLocaleString("en-US")} cards · ${setCountLabel} sets`;
}

class SetPortfolioOverviewErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error) {
    logClientError("Failed to render Set Explorer portfolio overview", error);
  }

  override render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function PortfolioOverviewFailure({ onFailure }: { onFailure: () => void }) {
  useEffect(() => onFailure(), [onFailure]);
  return null;
}

function SetPortfolioOverviewContent({
  portfolioTitle,
  status,
  singlesCount,
  setsCount,
  mappingAvailable,
  onlyPortfolioSets,
  onOnlyPortfolioSetsChange,
}: SetPortfolioOverviewProps) {
  const stats =
    status === "guest"
      ? "Sign in to view your portfolio"
      : status === "loading"
        ? "Loading portfolio…"
        : status === "ready" && mappingAvailable && singlesCount != null
          ? formatPortfolioStats(singlesCount, setsCount)
          : null;

  if (stats == null) return null;

  return (
    <div
      aria-label={portfolioTitle}
      className="set-portfolio-overview"
      role="group"
    >
      <div className="set-portfolio-overview__summary">
        <span className="set-portfolio-overview__title">{portfolioTitle}</span>
        <span
          className={
            status === "loading"
              ? "set-portfolio-overview__stats set-portfolio-overview__stats--loading"
              : "set-portfolio-overview__stats"
          }
        >
          {stats}
        </span>
      </div>
      {status === "ready" && mappingAvailable && singlesCount != null ? (
        <label className="app-checkbox-label set-portfolio-overview__filter">
          <input
            checked={onlyPortfolioSets}
            className="app-checkbox"
            onChange={(event) =>
              onOnlyPortfolioSetsChange(event.target.checked)
            }
            type="checkbox"
          />
          <span>My sets</span>
        </label>
      ) : null}
    </div>
  );
}

export function SetPortfolioOverview({
  portfolioTitle,
  status,
  singlesCount,
  setsCount,
  mappingAvailable,
  onlyPortfolioSets,
  onOnlyPortfolioSetsChange,
  onFailure,
}: SetPortfolioOverviewProps & {
  onFailure: () => void;
}) {
  const fallback = <PortfolioOverviewFailure onFailure={onFailure} />;

  return (
    <SetPortfolioOverviewErrorBoundary fallback={fallback}>
      <SetPortfolioOverviewContent
        mappingAvailable={mappingAvailable}
        onOnlyPortfolioSetsChange={onOnlyPortfolioSetsChange}
        onlyPortfolioSets={onlyPortfolioSets}
        portfolioTitle={portfolioTitle}
        setsCount={setsCount}
        singlesCount={singlesCount}
        status={status}
      />
    </SetPortfolioOverviewErrorBoundary>
  );
}
