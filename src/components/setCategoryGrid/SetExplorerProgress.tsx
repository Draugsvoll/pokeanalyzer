import { Component, useEffect, type ReactNode } from "react";
import { logClientError } from "../../utils/logClientError";
import "./SetExplorerProgress.scss";

type PortfolioStatus = "guest" | "loading" | "unavailable" | "ready";

type SetExplorerProgressProps = {
  portfolioTitle: "My progress" | "Demo progress";
  status: PortfolioStatus;
  ownedCards: number;
  totalCards: number;
  onFailure: () => void;
};

type ErrorBoundaryProps = { children: ReactNode; fallback: ReactNode };
type ErrorBoundaryState = { hasError: boolean };

class SetExplorerProgressErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error) {
    logClientError("Failed to render Set Explorer progress", error);
  }

  override render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function ProgressFailure({ onFailure }: { onFailure: () => void }) {
  useEffect(() => onFailure(), [onFailure]);
  return null;
}

function SetExplorerProgressContent({
  portfolioTitle,
  status,
  ownedCards,
  totalCards,
}: Omit<SetExplorerProgressProps, "onFailure">) {
  if (status === "unavailable") return null;

  const isLoading = status === "loading";
  const ready = status === "ready";
  const progress =
    totalCards > 0 ? Math.min((ownedCards / totalCards) * 100, 100) : 0;
  const fill = Math.max(progress, progress > 0 ? 2 : 0);
  const displayedProgress =
    progress < 1 && ownedCards > 0 ? 1 : Math.round(progress);
  const percentLabel = `${displayedProgress}%`;
  const stats = isLoading
    ? "Loading portfolio…"
    : status === "guest"
      ? "Sign in to view progress"
      : `Collected: ${ownedCards.toLocaleString("en-US")}/${totalCards.toLocaleString("en-US")}`;

  return (
    <div
      aria-label={portfolioTitle}
      className="set-explorer-progress"
      role="group"
    >
      <span className="set-explorer-progress__title">{portfolioTitle}</span>
      {ready ? (
        <div className="set-explorer-progress__details">
          <span className="set-explorer-progress__count">{stats}</span>
          <div
            aria-label={`${percentLabel} complete`}
            className="set-explorer-progress__bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={displayedProgress}
          >
            <span
              aria-hidden="true"
              className="set-explorer-progress__fill"
              style={{ width: `${fill}%` }}
            />
          </div>
          <span className="set-explorer-progress__percent">{percentLabel}</span>
        </div>
      ) : (
        <span className="set-explorer-progress__loading">{stats}</span>
      )}
    </div>
  );
}

export function SetExplorerProgress(props: SetExplorerProgressProps) {
  const fallback = <ProgressFailure onFailure={props.onFailure} />;

  return (
    <SetExplorerProgressErrorBoundary fallback={fallback}>
      <SetExplorerProgressContent {...props} />
    </SetExplorerProgressErrorBoundary>
  );
}
