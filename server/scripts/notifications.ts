import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const temporaryDatabaseDirectory = fileURLToPath(
  new URL("../tmp-db/", import.meta.url),
);
const MAX_FILE_AGE_MS = 6 * 24 * 60 * 60 * 1_000;

type FreshnessCheck = {
  fileName: string;
};

const freshnessChecks: FreshnessCheck[] = [
  { fileName: "collector_picks.json" },
  { fileName: "auctions.json" },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function isFresh(check: FreshnessCheck, now: number): Promise<boolean> {
  try {
    const responseText = await readFile(
      join(temporaryDatabaseDirectory, check.fileName),
      "utf8",
    );
    const value: unknown = JSON.parse(responseText);
    if (!isRecord(value) || typeof value.generatedAt !== "string") return false;

    const generatedAt = value.generatedAt;
    const generatedAtMs = Date.parse(generatedAt);

    return (
      Number.isFinite(generatedAtMs) && now - generatedAtMs <= MAX_FILE_AGE_MS
    );
  } catch {
    return false;
  }
}

async function checkNotifications(): Promise<void> {
  const now = Date.now();
  let failed = false;

  for (const check of freshnessChecks) {
    if (await isFresh(check, now)) continue;
    console.error(check.fileName);
    failed = true;
  }

  if (failed) {
    process.exitCode = 1;
    return;
  }

  console.log("All monitored files are fresh.");
}

void checkNotifications().catch(() => {
  process.exitCode = 1;
});
