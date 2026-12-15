import { useMemo } from "react";
import { ExternalLink } from "lucide-react";
import type {
  RecentAuction,
  RecentAuctionsPayload,
} from "../../../../types/news";
import { getAuctionConditionBadgeAccent } from "../../../../utils/auctionConditionBadge";
import { Badge } from "../../../ui/Badge";
import type { SelectDropdownOption } from "../../../selectDropdown/SelectDropdown";
import "../NewsCards.scss";
import "./RecentAuctions.scss";

type AuctionSegment = "high-end" | "regular";
export type RecentAuctionsView = "singles" | "sealed";
export type RecentAuctionsSortOrder =
  | "price-desc"
  | "price-asc"
  | "date-desc"
  | "date-asc";
type RecentAuctionsSortOption = SelectDropdownOption<RecentAuctionsSortOrder>;

type AuctionCategory = {
  format: "ungraded" | "graded" | "sealed";
  era: "modern" | "vintage";
};

type AuctionCardEntry = {
  auction: RecentAuction;
  category: AuctionCategory;
};

const AUCTION_CATEGORIES: AuctionCategory[] = [
  { format: "ungraded", era: "modern" },
  { format: "graded", era: "modern" },
  { format: "sealed", era: "modern" },
  { format: "ungraded", era: "vintage" },
  { format: "graded", era: "vintage" },
  { format: "sealed", era: "vintage" },
];
const AUCTION_SEGMENTS: AuctionSegment[] = ["high-end", "regular"];

export const RECENT_AUCTIONS_SORT_OPTIONS: RecentAuctionsSortOption[] = [
  { value: "price-desc", label: "Price: high–low" },
  { value: "price-asc", label: "Price: low–high" },
  { value: "date-desc", label: "Newest" },
  { value: "date-asc", label: "Oldest" },
];

function auctionPrice(auction: RecentAuction): number | null {
  return auction.price != null && Number.isFinite(auction.price)
    ? auction.price
    : null;
}

function auctionSaleTime(auction: RecentAuction): number | null {
  const saleDate = auction.metadata.saleDate?.trim();
  if (!saleDate) return null;
  const time = Date.parse(saleDate);
  return Number.isFinite(time) ? time : null;
}

function compareSortValue(
  first: number | null,
  second: number | null,
  direction: "asc" | "desc",
): number {
  if (first === null) return second === null ? 0 : 1;
  if (second === null) return -1;
  return direction === "asc" ? first - second : second - first;
}

function collectAuctions(
  payload: RecentAuctionsPayload,
  view: RecentAuctionsView,
): AuctionCardEntry[] {
  return AUCTION_CATEGORIES.filter(
    (category) =>
      (view === "sealed"
        ? category.format === "sealed"
        : category.format !== "sealed"),
  ).flatMap((category) =>
    AUCTION_SEGMENTS.flatMap((segment) =>
      payload[segment][category.format][category.era].map((auction) => ({
        auction,
        category,
      })),
    ),
  );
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

function formatBidCount(count: number | null): string | null {
  if (count == null || !Number.isFinite(count) || count <= 0) return null;
  return count === 1 ? "1 bid" : `${count} bids`;
}

function getSaleFacts(auction: RecentAuction): string[] {
  const saleDate = auction.metadata.saleDate;
  const parsedSaleDate = saleDate ? new Date(saleDate) : null;
  const formattedSaleDate =
    parsedSaleDate && !Number.isNaN(parsedSaleDate.getTime())
      ? new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        }).format(parsedSaleDate)
      : saleDate;

  return [
    formattedSaleDate,
    auction.metadata.marketplace,
    formatBidCount(auction.metadata.bidCount),
    auction.metadata.country,
    auction.metadata.saleType === "fixed_price" ? "Fixed Price" : null,
  ].filter((value): value is string => Boolean(value?.trim()));
}

function formatAuctionPrice(
  price: number | null,
  currency?: string | null,
): string {
  if (price === null || !Number.isFinite(price)) return "Price unavailable";
  const currencyCode = currency?.trim().toUpperCase();
  const numberFormatter = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  const formatNumber = () => numberFormatter.format(price);
  const formatCurrency = (code: string) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });

  if (!currencyCode) return formatCurrency("USD").format(price);
  if (!/^[A-Z]{3}$/.test(currencyCode)) return formatNumber();

  try {
    const formatter = formatCurrency(currencyCode);
    const currencyPart = formatter
      .formatToParts(price)
      .find((part) => part.type === "currency")?.value;
    if (
      !currencyPart ||
      currencyPart === "¤" ||
      currencyPart.trim().toUpperCase() === currencyCode
    ) {
      return formatNumber();
    }
    return formatter.format(price);
  } catch {
    return formatNumber();
  }
}

function AuctionCard({ auction }: { auction: RecentAuction }) {
  const imageUrl = auction.imageUrl ? safeHttpUrl(auction.imageUrl) : null;
  const sourceUrl = auction.url ? safeHttpUrl(auction.url) : null;
  const saleFacts = getSaleFacts(auction);
  const condition = auction.condition.trim();

  return (
    <article className="news-card recent-auctions__card">
      <div
        className="recent-auctions__image-stage"
        data-image-missing={!imageUrl || undefined}
      >
        {imageUrl ? (
          <img
            alt={
              auction.name
                ? `${auction.name} product image`
                : "Pokémon TCG product image"
            }
            className="recent-auctions__image"
            decoding="async"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.parentElement?.setAttribute(
                "data-image-failed",
                "true",
              );
            }}
            src={imageUrl}
          />
        ) : null}
        {condition ? (
          <span className="recent-auctions__condition">
            <Badge
              accent={getAuctionConditionBadgeAccent(condition)}
              size="sm"
              title={condition}
            >
              {condition}
            </Badge>
          </span>
        ) : null}
      </div>

      <div className="news-card__content recent-auctions__content">
        <header className="recent-auctions__heading">
          <h3>{auction.title || "Pokémon TCG item"}</h3>
        </header>

        <div className="recent-auctions__price-row">
          <span className="recent-auctions__price-label">Sold for</span>
          <strong className="recent-auctions__price">
            {formatAuctionPrice(
              auction.price,
              auction.metadata.currency,
            )}
          </strong>
        </div>

        {saleFacts.length > 0 && (
          <ul className="recent-auctions__facts">
            {saleFacts.map((fact, index) => (
              <li key={`${fact}-${index}`}>
                <Badge accent="neutral" size="sm">
                  {fact}
                </Badge>
              </li>
            ))}
          </ul>
        )}

        {auction.summary && (
          <p className="recent-auctions__summary">{auction.summary}</p>
        )}

        {sourceUrl && (
          <a
            className="app-link news-card__source recent-auctions__source"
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
    () => collectAuctions(payload, view),
    [payload, view],
  );
  const sortedEntries = useMemo(
    () =>
      [...entries].sort((first, second) => {
        const byDate = sort === "date-asc" || sort === "date-desc";
        return compareSortValue(
          byDate
            ? auctionSaleTime(first.auction)
            : auctionPrice(first.auction),
          byDate
            ? auctionSaleTime(second.auction)
            : auctionPrice(second.auction),
          sort.endsWith("-asc") ? "asc" : "desc",
        );
      }),
    [entries, sort],
  );

  return (
    <div className="news-collection recent-auctions">
      {sortedEntries.length > 0 ? (
        <div
          className="news-card-grid recent-auctions__grid ui-card-grid-enter"
          key={`${view}-${sort}`}
        >
          {sortedEntries.map(({ auction }, index) => (
            <div
              className="recent-auctions__card-motion"
              key={`${auction.id || auction.name}-${index}`}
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
