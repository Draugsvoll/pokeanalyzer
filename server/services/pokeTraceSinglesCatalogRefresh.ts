import type { Client } from "@libsql/client";
import type { PokeTracePage } from "./pokeTraceApi.js";
import {
  cardAndDailyPriceUpserts,
  dailyMarketSnapshotUpserts,
  dailyTcgMarketPriceUpserts,
  expiredDailyPricesDelete,
  expiredMarketSnapshotsDelete,
} from "./pokeTraceStore.js";

type PokeTraceSinglesRefreshDatabase = Pick<Client, "execute" | "batch">;

export type PokeTraceSinglesCatalogRefreshProgress = {
  pages: number;
  returned: number;
  processed: number;
  refreshed: number;
  skippedSameDay: number;
  snapshots: number;
  marketSnapshots: number;
  withoutMarketPrice: number;
  removed: number;
};

export type PokeTraceSinglesCatalogRefreshResult =
  PokeTraceSinglesCatalogRefreshProgress & {
    complete: boolean;
  };

export type RefreshPokeTraceSinglesCatalogOptions = {
  database: PokeTraceSinglesRefreshDatabase;
  fetchPage: (cursor: string | null) => Promise<PokeTracePage>;
  recordedAt: string;
  limit: number;
  retentionDays: number;
  marketSnapshotRetentionDays: number;
  assertHeld: () => void;
  onStage?: (stage: string) => void;
  onProgress?: (progress: PokeTraceSinglesCatalogRefreshProgress) => void;
};

function snapshotCounts(cards: PokeTracePage["data"], recordedAt: string) {
  return {
    snapshots: cards.filter(
      (card) => dailyTcgMarketPriceUpserts(card, recordedAt).length > 0,
    ).length,
    marketSnapshots: cards.filter(
      (card) => dailyMarketSnapshotUpserts(card, recordedAt).length > 0,
    ).length,
  };
}

async function removeProductsMissingFromCompleteCrawl(
  database: PokeTraceSinglesRefreshDatabase,
  seenIds: Set<string>,
  assertHeld: () => void,
  onBatchDeleted: (count: number) => void,
) {
  const stored = await database.execute("SELECT id FROM poketrace_cards");
  const obsoleteIds = stored.rows
    .map((row) => String(row.id))
    .filter((id) => !seenIds.has(id));

  for (let offset = 0; offset < obsoleteIds.length; offset += 200) {
    assertHeld();
    const batchIds = obsoleteIds.slice(offset, offset + 200);
    const placeholders = batchIds.map(() => "?").join(", ");
    await database.batch(
      [
        {
          sql: `DELETE FROM poketrace_tcg_market_prices WHERE card_id IN (${placeholders})`,
          args: batchIds,
        },
        {
          sql: `DELETE FROM poketrace_market_snapshots WHERE card_id IN (${placeholders})`,
          args: batchIds,
        },
        {
          sql: `DELETE FROM poketrace_graded_price_history WHERE card_id IN (${placeholders})`,
          args: batchIds,
        },
        {
          sql: `DELETE FROM poketrace_cards WHERE id IN (${placeholders})`,
          args: batchIds,
        },
      ],
      "write",
    );
    onBatchDeleted(batchIds.length);
  }
}

export async function refreshPokeTraceSinglesCatalog({
  database,
  fetchPage,
  recordedAt,
  limit,
  retentionDays,
  marketSnapshotRetentionDays,
  assertHeld,
  onStage,
  onProgress,
}: RefreshPokeTraceSinglesCatalogOptions): Promise<PokeTraceSinglesCatalogRefreshResult> {
  const stats: PokeTraceSinglesCatalogRefreshProgress = {
    pages: 0,
    returned: 0,
    processed: 0,
    refreshed: 0,
    skippedSameDay: 0,
    snapshots: 0,
    marketSnapshots: 0,
    withoutMarketPrice: 0,
    removed: 0,
  };
  const refreshedToday = new Set<string>();
  onStage?.("Read saved singles for same-day refresh checks");
  const refreshedRows = await database.execute(
    "SELECT id, price_refreshed_at FROM poketrace_cards",
  );
  for (const row of refreshedRows.rows) {
    if (
      typeof row.price_refreshed_at === "string" &&
      row.price_refreshed_at.slice(0, 10) === recordedAt
    ) {
      refreshedToday.add(String(row.id));
    }
  }

  const seenIds = new Set<string>();
  const seenCursors = new Set<string>();
  let cursor: string | null = null;
  let complete = false;

  for (;;) {
    onStage?.("Fetch a provider singles page");
    const page = await fetchPage(cursor);
    assertHeld();
    stats.pages += 1;
    stats.returned += page.data.length;

    const remaining = limit - stats.processed;
    const cards = page.data.slice(0, remaining);
    for (const card of cards) seenIds.add(card.id);
    stats.processed += cards.length;

    const cardsToSave = cards.filter((card) => !refreshedToday.has(card.id));
    stats.skippedSameDay += cards.length - cardsToSave.length;
    if (cardsToSave.length > 0) {
      const refreshedAt = new Date().toISOString();
      onStage?.("Write provider singles and daily price snapshots");
      await database.batch(
        cardsToSave.flatMap((card) =>
          cardAndDailyPriceUpserts(card, recordedAt, refreshedAt),
        ),
        "write",
      );
      const counts = snapshotCounts(cardsToSave, recordedAt);
      stats.refreshed += cardsToSave.length;
      stats.snapshots += counts.snapshots;
      stats.marketSnapshots += counts.marketSnapshots;
      stats.withoutMarketPrice += cardsToSave.length - counts.snapshots;
      for (const card of cardsToSave) refreshedToday.add(card.id);
    }
    assertHeld();
    onProgress?.({ ...stats });

    const pageFullyProcessed = cards.length === page.data.length;
    if (!page.pagination.hasMore && pageFullyProcessed) {
      complete = true;
      break;
    }
    if (stats.processed >= limit) break;
    if (!page.pagination.hasMore) {
      throw new Error(
        "PokeTrace singles crawl stopped before all page items were saved",
      );
    }

    const nextCursor = page.pagination.nextCursor;
    if (!nextCursor || seenCursors.has(nextCursor) || nextCursor === cursor) {
      throw new Error("PokeTrace repeated or omitted a pagination cursor");
    }
    seenCursors.add(nextCursor);
    cursor = nextCursor;
  }

  if (stats.processed === 0) {
    throw new Error("PokeTrace singles refresh returned no products");
  }

  if (complete) {
    assertHeld();
    onStage?.("Remove obsolete singles and related price histories");
    await removeProductsMissingFromCompleteCrawl(
      database,
      seenIds,
      assertHeld,
      (deletedCount) => {
        stats.removed += deletedCount;
        onProgress?.({ ...stats });
      },
    );
    assertHeld();
    onStage?.("Remove expired singles price history");
    await database.batch(
      [
        expiredDailyPricesDelete(recordedAt, retentionDays),
        expiredMarketSnapshotsDelete(recordedAt, marketSnapshotRetentionDays),
      ],
      "write",
    );
    assertHeld();
  }

  return { ...stats, complete };
}
