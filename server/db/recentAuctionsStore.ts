import type { Client } from "@libsql/client";
import type {
  RecentAuctionsPayload,
  RecentAuctionsResponse,
} from "../../src/types/news.js";
import { parseStoredRecentAuctionsPayload } from "../scripts/recentAuctionsGeneration.js";
import { db, dbAll, dbExecute } from "./db.js";
import { findMissingColumns } from "./schemaValidationPolicy.js";

type RecentAuctionsRow = {
  [key: string]: unknown;
  payload_json: unknown;
};

type TableInfoRow = {
  [key: string]: unknown;
  name: unknown;
};

const REQUIRED_RECENT_AUCTIONS_COLUMNS = [
  "id",
  "payload_json",
  "generated_at",
  "updated_at",
] as const;

export const RECENT_AUCTIONS_UPSERT_SQL = `
  INSERT INTO recent_auctions_content (
    id,
    payload_json,
    generated_at,
    updated_at
  )
  VALUES (1, ?, ?, CURRENT_TIMESTAMP)
  ON CONFLICT(id) DO UPDATE SET
    payload_json = excluded.payload_json,
    generated_at = excluded.generated_at,
    updated_at = CURRENT_TIMESTAMP
`;

export async function assertRecentAuctionsSchemaCompatible(
  database: Pick<Client, "execute"> = db,
): Promise<void> {
  const result = await database.execute(
    'PRAGMA table_info("recent_auctions_content")',
  );
  const rows = result.rows as unknown as TableInfoRow[];
  if (rows.length === 0) {
    throw new Error(
      "Database schema is incompatible: recent_auctions_content table is missing. Run npm run db:init before generating recent auctions.",
    );
  }

  const missingColumns = findMissingColumns(
    rows.map((row) => String(row.name)),
    REQUIRED_RECENT_AUCTIONS_COLUMNS,
  );
  if (missingColumns.length > 0) {
    throw new Error(
      `Database schema is incompatible: recent_auctions_content is missing ${missingColumns.join(", ")}. Run npm run db:init or migrate the existing table.`,
    );
  }
}

export async function saveRecentAuctions(
  payload: RecentAuctionsPayload,
): Promise<void> {
  await dbExecute(RECENT_AUCTIONS_UPSERT_SQL, [
    JSON.stringify(payload),
    payload.generatedAt || null,
  ]);
}

export function parseStoredRecentAuctionsRows(
  rows: RecentAuctionsRow[],
): RecentAuctionsResponse {
  if (rows.length === 0) return { recentAuctions: null };
  if (rows.length > 1) {
    throw new Error("Duplicate stored recent auction reports");
  }

  const payload = rows[0]?.payload_json;
  if (typeof payload !== "string") {
    throw new Error("Stored recent auctions payload must be JSON text");
  }

  try {
    return {
      recentAuctions: parseStoredRecentAuctionsPayload(JSON.parse(payload)),
    };
  } catch {
    return { recentAuctions: null };
  }
}

export async function getRecentAuctions(): Promise<RecentAuctionsResponse> {
  const rows = await dbAll<RecentAuctionsRow>(`
    SELECT payload_json
    FROM recent_auctions_content
    WHERE id = 1
  `);
  return parseStoredRecentAuctionsRows(rows);
}
