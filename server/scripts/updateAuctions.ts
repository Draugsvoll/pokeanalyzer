import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { RecentAuctionsPayload } from "../../src/types/news.js";
import {
  parseRecentAuctionsResponse,
  parseStoredRecentAuctionsPayload,
} from "./recentAuctionsGeneration.js";

type JsonRecord = Record<string, unknown>;

const temporaryDatabaseDirectory = fileURLToPath(
  new URL("../tmp-db/", import.meta.url),
);

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeUrl(value: unknown): { value: unknown; changed: boolean } {
  if (typeof value !== "string") return { value, changed: false };

  const trimmed = value.trim();
  const markdownLink = trimmed.match(/^\[[^\]]*\]\((https?:\/\/[^)]+)\)$/i);
  const sanitized = markdownLink?.[1]?.trim() ?? trimmed;

  return { value: sanitized, changed: sanitized !== value };
}

function sanitizeSalesUrls(sales: unknown[]): {
  sales: unknown[];
  sanitizedCount: number;
} {
  let sanitizedCount = 0;
  const sanitizedSales = sales.map((sale) => {
    if (!isRecord(sale) || typeof sale.url !== "string") return sale;

    const result = sanitizeUrl(sale.url);
    if (result.changed) sanitizedCount += 1;
    return { ...sale, url: result.value };
  });

  return { sales: sanitizedSales, sanitizedCount };
}

async function writePayloadAtomically(
  filePath: string,
  payload: RecentAuctionsPayload,
): Promise<void> {
  const temporaryPath = `${filePath}.${process.pid}.tmp`;
  try {
    await writeFile(temporaryPath, JSON.stringify(payload, null, 2) + "\n", {
      encoding: "utf8",
    });
    await rename(temporaryPath, filePath);
  } catch (error) {
    await rm(temporaryPath, { force: true }).catch(() => undefined);
    throw error;
  }
}

async function updateAuctions(): Promise<void> {
  const sourceFileName = "auctions.json";
  const sourcePath = join(temporaryDatabaseDirectory, sourceFileName);
  const sourceText = await readFile(sourcePath, "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(sourceText) as unknown;
  } catch (error) {
    throw new Error(`${sourceFileName} is not valid JSON`, { cause: error });
  }

  const generatedAt = new Date().toISOString();
  let payload: RecentAuctionsPayload;
  let sanitizedCount: number;

  if (Array.isArray(parsed)) {
    const sanitized = sanitizeSalesUrls(parsed);
    sanitizedCount = sanitized.sanitizedCount;
    payload = parseRecentAuctionsResponse(
      JSON.stringify(sanitized.sales),
      generatedAt,
    );
  } else if (isRecord(parsed) && Array.isArray(parsed.sales)) {
    const sanitized = sanitizeSalesUrls(parsed.sales);
    sanitizedCount = sanitized.sanitizedCount;
    payload = parseStoredRecentAuctionsPayload({
      ...parsed,
      generatedAt,
      sales: sanitized.sales,
    });
  } else {
    throw new Error(
      `${sourceFileName} must contain an auction array or a timestamped auction payload`,
    );
  }

  await writePayloadAtomically(sourcePath, payload);
  console.log(
    `SUCCESS: Updated ${sourceFileName}; ${payload.sales.length} sales validated, ${sanitizedCount} URL(s) sanitized; generatedAt ${payload.generatedAt}`,
  );
}

void updateAuctions().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`FAILURE: Could not update recent auctions: ${message}`);
  process.exitCode = 1;
});
