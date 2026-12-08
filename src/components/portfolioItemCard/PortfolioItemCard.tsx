import type { ReactNode } from "react";
import { Badge } from "../ui/Badge";
import "./PortfolioItemCard.scss";

type PortfolioItemCardProps = {
  children: ReactNode;
  className?: string;
  quantity: number;
};

export function PortfolioItemCard({
  children,
  className,
  quantity,
}: PortfolioItemCardProps) {
  return (
    <div
      className={["portfolio-item-card", className].filter(Boolean).join(" ")}
    >
      {quantity > 1 && (
        <div className="portfolio-item-card__quantity-anchor">
          <Badge
            aria-label={`${quantity} copies in collection`}
            size="sm"
            weight="strong"
          >
            ×{quantity}
          </Badge>
        </div>
      )}

      {children}
    </div>
  );
}
