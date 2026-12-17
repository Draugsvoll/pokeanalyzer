import { useMemo } from "react";
import { ExternalLink } from "lucide-react";
import type {
  RecentAuction,
  RecentAuctionsPayload,
} from "../../../../types/news";
import { Badge } from "../../../ui/Badge";
import type { RecentAuctionsSortOrder } from "./recentAuctionsSortOptions";
import "../NewsCards.scss";
import "./RecentAuctions.scss";

export type RecentAuctionsView = "singles" | "sealed";

function formatSaleDate(saleDate: string): string {
  const parsedDate = new Date(saleDate + "T00:00:00.000Z");
  if (Number.isNaN(parsedDate.getTime())) return saleDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

function formatBidCount(count: number): string {
  return count + (count === 1 ? " bid" : " bids");
}

function formatCardNumber(cardNumber: string): string {
  return cardNumber.startsWith("#") ? cardNumber : `#${cardNumber}`;
}

function getSaleFacts(auction: RecentAuction): string[] {
  return [
    formatSaleDate(auction.sale_date),
    auction.marketplace,
    auction.country,
    auction.bid_count == null ? null : formatBidCount(auction.bid_count),
    auction.sale_type === "fixed_price" ? "Fixed price" : null,
  ].filter((fact): fact is string => Boolean(fact?.trim()));
}

function formatAuctionPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

function safeHttpUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function AuctionCard({ auction }: { auction: RecentAuction }) {
  const sourceUrl = safeHttpUrl(auction.url);
  const cardNumber = auction.card_number?.trim();
  const productSubtype =
    auction.product_type === "sealed" &&
    auction.product_subtype !== null &&
    auction.product_subtype !== "other"
      ? auction.product_subtype
      : null;

  return (
    <article className="news-card recent-auctions__card">
      <div className="news-card__content recent-auctions__content">
        <header className="news-card__heading">
          <div className="recent-auctions__title-row">
            <h2>{auction.title}</h2>
          </div>
          <div className="recent-auctions__product-facts">
            <Badge
              accent={auction.product_era === "vintage" ? "yellow" : "blue"}
              size="sm"
              weight="strong"
            >
              {auction.product_era}
            </Badge>
            {auction.product_type === "single" ? (
              <span className="recent-auctions__product-detail">
                <span>{auction.set_name}</span>
                {cardNumber && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{formatCardNumber(cardNumber)}</span>
                  </>
                )}
              </span>
            ) : (
              <span className="recent-auctions__product-detail">
                <span>{auction.set_name}</span>
                {productSubtype && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{productSubtype}</span>
                  </>
                )}
              </span>
            )}
          </div>
        </header>

        <div className="recent-auctions__sale-price">
          <span>Sold for</span>
          <strong>{formatAuctionPrice(auction.price)}</strong>
        </div>

        <ul className="recent-auctions__facts">
          {getSaleFacts(auction).map((fact, index) => (
            <li key={fact + "-" + index}>
              <Badge accent="neutral" size="sm">
                {fact}
              </Badge>
            </li>
          ))}
        </ul>

        <div className="news-card__body">
          <p>{auction.summary}</p>
        </div>

        {sourceUrl && (
          <a
            className="app-link recent-auctions__source"
            href={sourceUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            View source
            <ExternalLink aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export function RecentAuctions({
  payload,
  sort,
  view,
}: {
  payload: RecentAuctionsPayload;
  sort: RecentAuctionsSortOrder;
  view: RecentAuctionsView;
}) {
  const entries = useMemo(
    () =>
      payload.sales.filter((auction) =>
        view === "sealed"
          ? auction.product_type === "sealed"
          : auction.product_type === "single",
      ),
    [payload, view],
  );
  const sortedEntries = useMemo(
    () =>
      [...entries].sort((first, second) => {
        const byDate = sort === "date-asc" || sort === "date-desc";
        const firstValue = byDate ? Date.parse(first.sale_date) : first.price;
        const secondValue = byDate
          ? Date.parse(second.sale_date)
          : second.price;
        return sort.endsWith("-asc")
          ? firstValue - secondValue
          : secondValue - firstValue;
      }),
    [entries, sort],
  );

  return (
    <div className="news-collection recent-auctions">
      {sortedEntries.length > 0 ? (
        <div
          className="news-card-grid recent-auctions__grid ui-card-grid-enter"
          key={view + "-" + sort}
        >
          {sortedEntries.map((auction, index) => (
            <div
              className="recent-auctions__card-motion"
              key={auction.url + "-" + index}
            >
              <AuctionCard auction={auction} />
            </div>
          ))}
        </div>
      ) : (
        <p className="recent-auctions__empty">
          No auction results are available for this selection yet.
        </p>
      )}
    </div>
  );
}
