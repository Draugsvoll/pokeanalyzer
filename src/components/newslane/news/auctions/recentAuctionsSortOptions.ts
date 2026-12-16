import type { SelectDropdownOption } from "../../../selectDropdown/SelectDropdown";

export type RecentAuctionsSortOrder =
  "price-desc" | "price-asc" | "date-desc" | "date-asc";

export const RECENT_AUCTIONS_SORT_OPTIONS: SelectDropdownOption<RecentAuctionsSortOrder>[] =
  [
    { value: "price-desc", label: "Price: high–low" },
    { value: "price-asc", label: "Price: low–high" },
    { value: "date-desc", label: "Newest" },
    { value: "date-asc", label: "Oldest" },
  ];
