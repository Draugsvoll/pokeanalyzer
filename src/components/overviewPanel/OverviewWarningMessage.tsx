import type { ReactNode } from "react";
import { Badge } from "../ui/Badge";

export function OverviewWarningMessage({ children }: { children: ReactNode }) {
  return (
    <Badge
      accent="yellow"
      size="sm"
      style={{
        background: "transparent",
        fontWeight: "var(--font-weight-regular)",
        justifyContent: "flex-start",
        minWidth: 0,
        textAlign: "left",
        whiteSpace: "normal",
      }}
    >
      <span className="app-overview-warning-message__text">{children}</span>
    </Badge>
  );
}
