import "./LoadingState.scss";

type LoadingStateProps = {
  children?: string;
  className?: string;
};

export function LoadingState({ children, className }: LoadingStateProps) {
  return (
    <div
      className={["loading-state", className].filter(Boolean).join(" ")}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={children ?? "Loading"}
    >
      <span
        className="app-loading-spinner loading-state__spinner ui-render-fade"
        aria-hidden="true"
      />
      {children && <p className="loading-state__text">{children}</p>}
    </div>
  );
}
