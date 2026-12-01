import type { ReactNode } from "react";
import { Pencil } from "lucide-react";
import { Badge } from "../ui/Badge";
import "./PortfolioItemCard.scss";

type PortfolioItemCardProps = {
  busy?: boolean;
  children: ReactNode;
  className?: string;
  itemName: string;
  onEditPurchasePrice?: () => void;
  quantity: number;
};

export function PortfolioItemCard({
  busy = false,
  children,
  className,
  itemName,
  onEditPurchasePrice,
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

      {onEditPurchasePrice && (
        <div className="portfolio-item-card__edit-purchase-anchor">
          <button
            aria-label={`Edit purchase for ${itemName}`}
            className="portfolio-item-card__edit-purchase-trigger"
            disabled={busy}
            onClick={(event) => {
              event.stopPropagation();
              onEditPurchasePrice();
            }}
            onPointerDown={(event) => event.stopPropagation()}
            type="button"
          >
            <Pencil aria-hidden="true" />
            Edit purchase
          </button>
        </div>
      )}
    </div>
  );
}
