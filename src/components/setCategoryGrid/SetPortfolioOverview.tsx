import { Component, useEffect, type ReactNode } from "react";
import { logClientError } from "../../utils/logClientError";
import "./SetPortfolioOverview.scss";

type PortfolioOverviewStatus = "guest" | "loading" | "unavailable" | "ready";

type SetPortfolioOverviewProps = {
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

function formatPortfolioStats(
  singlesCount: number | null,
  setsCount: number | null,
) {
  if (singlesCount == null) return "Portfolio unavailable";
  const setCountLabel =
    setsCount == null ? "—" : setsCount.toLocaleString("en-US");
  return `${singlesCount.toLocaleString("en-US")} singles · ${setCountLabel} sets`;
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

function PortfolioOverviewFailure({
  singlesCount,
  setsCount,
  onFailure,
}: {
  singlesCount: number | null;
  setsCount: number | null;
  onFailure: () => void;
}) {
  useEffect(() => onFailure(), [onFailure]);

  return (
    <div
      aria-label="My portfolio"
      className="set-portfolio-overview"
      role="group"
    >
      <div className="set-portfolio-overview__summary">
        <span className="set-portfolio-overview__title">My portfolio</span>
        <span className="set-portfolio-overview__stats">
          {formatPortfolioStats(singlesCount, setsCount)}
        </span>
      </div>
      <p className="set-portfolio-overview__message" role="status">
        Mapping singles to sets is unavailable right now.
      </p>
    </div>
  );
}

function SetPortfolioOverviewContent({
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
        : status === "unavailable" || singlesCount == null
          ? "Portfolio unavailable"
          : formatPortfolioStats(singlesCount, setsCount);
  const mappingIsUnavailable =
    status === "unavailable" || (status === "ready" && !mappingAvailable);

  return (
    <div
      aria-label="My portfolio"
      className="set-portfolio-overview"
      role="group"
    >
      <div className="set-portfolio-overview__summary">
        <span className="set-portfolio-overview__title">My portfolio</span>
        <span className="set-portfolio-overview__stats">{stats}</span>
      </div>
      {status === "ready" && mappingAvailable ? (
        <label className="set-portfolio-overview__filter">
          <input
            checked={onlyPortfolioSets}
            className="app-checkbox"
            onChange={(event) =>
              onOnlyPortfolioSetsChange(event.target.checked)
            }
            type="checkbox"
          />
          <span>Only my sets</span>
        </label>
      ) : mappingIsUnavailable ? (
        <p className="set-portfolio-overview__message" role="status">
          Mapping singles to sets is unavailable right now.
        </p>
      ) : null}
    </div>
  );
}

export function SetPortfolioOverview({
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
  const fallback = (
    <PortfolioOverviewFailure
      onFailure={onFailure}
      setsCount={setsCount}
      singlesCount={singlesCount}
    />
  );

  return (
    <SetPortfolioOverviewErrorBoundary fallback={fallback}>
      <SetPortfolioOverviewContent
        mappingAvailable={mappingAvailable}
        onOnlyPortfolioSetsChange={onOnlyPortfolioSetsChange}
        onlyPortfolioSets={onlyPortfolioSets}
        setsCount={setsCount}
        singlesCount={singlesCount}
        status={status}
      />
    </SetPortfolioOverviewErrorBoundary>
  );
}
