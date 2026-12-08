import { Pencil } from "lucide-react";
import { formatPokeTraceMoney } from "../../../shared/pokeTraceCurrency";
import type { PortfolioPnl } from "../../types/portfolio";
import "./PortfolioPnlControl.scss";

function formatSignedMoney(value: number) {
  if (value > 0) return `+${formatPokeTraceMoney(value)}`;
  if (value < 0) return `−${formatPokeTraceMoney(Math.abs(value))}`;
  return formatPokeTraceMoney(0);
}

export function PortfolioPnlControl({
  busy = false,
  itemName,
  onEditPurchasePrice,
  portfolioPnl,
  showPnl = false,
}: {
  busy?: boolean;
  itemName: string;
  onEditPurchasePrice?: () => void;
  portfolioPnl?: PortfolioPnl;
  showPnl?: boolean;
}) {
  const amount = portfolioPnl?.amount ?? null;
  const purchasePrice = portfolioPnl?.purchasePrice ?? null;
  const quantity = portfolioPnl?.quantity ?? 1;
  const amountLabel = amount == null ? "—" : formatSignedMoney(amount);
  const purchasePriceLabel =
    purchasePrice == null ? "—" : formatPokeTraceMoney(purchasePrice);
  const tone =
    amount == null || amount === 0
      ? "neutral"
      : amount > 0
        ? "positive"
        : "negative";
  const hasPnl = portfolioPnl !== undefined;
  const className = [
    "portfolio-pnl-control",
    !hasPnl && "portfolio-pnl-control--edit-only",
    showPnl ? "ui-render-fade" : "portfolio-pnl-control--hover-only",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      key={showPnl ? "pnl-visible" : "pnl-hover-only"}
      className={className}
      data-tone={tone}
    >
      {onEditPurchasePrice && (
        <button
          aria-label={`Edit purchase for ${itemName}`}
          className="portfolio-pnl-control__edit"
          disabled={busy}
          onClick={(event) => {
            event.stopPropagation();
            onEditPurchasePrice();
          }}
          onPointerDown={(event) => event.stopPropagation()}
          title={`Edit purchase for ${itemName}`}
          type="button"
        >
          <Pencil aria-hidden="true" />
        </button>
      )}
      {portfolioPnl && (
        <div
          aria-label={`P&L ${amount == null ? "unavailable" : amountLabel}; Paid ${purchasePriceLabel}${quantity > 1 ? `; ${quantity} copies` : ""}`}
          className="portfolio-pnl-control__details"
          role="group"
          title={`Holding P&L${quantity > 1 ? ` for ${quantity} copies` : ""}: ${amountLabel}. Paid ${purchasePriceLabel}.`}
        >
          <span className="portfolio-pnl-control__heading">
            <span>P&amp;L</span>
            <strong>{amountLabel}</strong>
          </span>
          <span className="portfolio-pnl-control__cost">
            <span className="portfolio-pnl-control__cost-label">Paid</span>
            <span className="portfolio-pnl-control__cost-value">
              {purchasePriceLabel}
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
