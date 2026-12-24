import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { CollectorPicksPayload } from "../../src/types/collectorPicks.js";
import { parseCollectorPicksResponse } from "../../src/utils/collectorPicksPayload.js";

type JsonRecord = Record<string, unknown>;

const sourceFileName = "collector_picks.json";
const sourcePath = fileURLToPath(
  new URL("../tmp-db/collector_picks.json", import.meta.url),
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

function sanitizeCollectorPickUrls(value: unknown): {
  response: unknown;
  sanitizedCount: number;
} {
  if (!isRecord(value)) return { response: value, sanitizedCount: 0 };

  let sanitizedCount = 0;
  const sanitizeUrlField = (record: JsonRecord, field: string): JsonRecord => {
    const result = sanitizeUrl(record[field]);
    if (!result.changed) return record;
    sanitizedCount += 1;
    return { ...record, [field]: result.value };
  };

  const sanitizeCollectorPicks = (items: unknown[]): unknown[] =>
    items.map((item) => {
      if (!isRecord(item)) return item;

      let sanitizedItem = item;
      if (isRecord(item.card_in_database)) {
        const card = sanitizeUrlField(item.card_in_database, "card_image_url");
        if (card !== item.card_in_database) {
          sanitizedItem = { ...sanitizedItem, card_in_database: card };
        }
      }

      const originalSources = item.sources;
      if (Array.isArray(originalSources)) {
        const sources = originalSources.map((source) =>
          isRecord(source) ? sanitizeUrlField(source, "url") : source,
        );
        if (
          sources.some((source, index) => source !== originalSources[index])
        ) {
          sanitizedItem = { ...sanitizedItem, sources };
        }
      }

      return sanitizedItem;
    });

  const response = { ...value };
  for (const section of ["vintage", "modern"] as const) {
    if (Array.isArray(value[section])) {
      response[section] = sanitizeCollectorPicks(value[section]);
    }
  }

  return { response, sanitizedCount };
}

async function writePayloadAtomically(
  filePath: string,
  payload: CollectorPicksPayload,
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

async function updateCollectorPicks(): Promise<void> {
  const sourceText = await readFile(sourcePath, "utf8");
  let response: unknown;
  try {
    response = JSON.parse(sourceText) as unknown;
  } catch (error) {
    throw new Error(`${sourceFileName} is not valid JSON`, { cause: error });
  }

  const sanitized = sanitizeCollectorPickUrls(response);
  const payload = parseCollectorPicksResponse(
    sanitized.response,
    new Date().toISOString(),
  );
  await writePayloadAtomically(sourcePath, payload);

  const pickCount = payload.vintage.length + payload.modern.length;
  console.log(
    `SUCCESS: Updated ${sourceFileName}; ${pickCount} picks validated (${payload.vintage.length} vintage, ${payload.modern.length} modern), ${payload.skipped} skipped, ${sanitized.sanitizedCount} URL(s) sanitized; generatedAt ${payload.generatedAt}`,
  );
}

void updateCollectorPicks().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`FAILURE: Could not update collector picks: ${message}`);
  process.exitCode = 1;
});
