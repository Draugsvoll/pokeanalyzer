import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import "./FeatureBar.scss";

export type FeatureBarItem = {
  id: string;
  title: string;
  icon: ReactNode;
  style?: CSSProperties;
  loading?: boolean;
  disabled?: boolean;
  description?: ReactNode;
  onMouseDown?: MouseEventHandler<HTMLButtonElement>;
};

export function FeatureBar({
  activeFeature,
  ariaLabel,
  children,
  features,
  onFeatureSelect,
  sectionLabel,
}: {
  activeFeature: string;
  ariaLabel: string;
  children: ReactNode;
  features: FeatureBarItem[];
  onFeatureSelect: (featureId: string) => void;
  sectionLabel: string;
}) {
  return (
    <section aria-label={sectionLabel} className="feature-bar-section">
      <div aria-hidden="true" className="feature-bar-section__divider" />
      <div className="feature-bar__layout">
        <div aria-label={ariaLabel} className="feature-bar" role="group">
          {features.map((feature) => (
            <button
              key={feature.id}
              aria-busy={feature.loading}
              aria-pressed={activeFeature === feature.id}
              className={[
                "feature-button",
                activeFeature === feature.id ? "is-active" : "",
                feature.loading ? "is-loading" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              disabled={feature.disabled}
              onClick={() => onFeatureSelect(feature.id)}
              onMouseDown={feature.onMouseDown}
              style={feature.style}
              type="button"
            >
              <span aria-hidden="true" className="feature-button__icon">
                {feature.loading ? (
                  <span className="feature-button__spinner" />
                ) : (
                  feature.icon
                )}
              </span>
              <span className="feature-button__text">
                <span className="feature-button__title">{feature.title}</span>
                {feature.description && (
                  <span className="feature-button__description">
                    {feature.description}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}

export function FeatureBarPanel({
  active,
  animate = true,
  ariaLive,
  children,
  className,
}: {
  active: boolean;
  animate?: boolean;
  ariaLive?: "polite" | "assertive" | "off";
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-live={ariaLive}
      className={[
        "feature-bar__panel",
        animate ? "feature-bar__panel--animated" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      hidden={!active}
    >
      {children}
    </div>
  );
}
