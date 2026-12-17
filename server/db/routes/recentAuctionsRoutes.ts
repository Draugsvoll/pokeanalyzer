import { readFile, stat } from "node:fs/promises";
import { Router } from "express";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { logError } from "../../security/logging.js";
import {
  parseRecentAuctionsResponse,
  parseStoredRecentAuctionsPayload,
} from "../../scripts/recentAuctionsGeneration.js";

const router = Router();
const temporaryDatabaseDirectory = fileURLToPath(
  new URL("../../tmp-db/", import.meta.url),
);
const recentAuctionsFilePath = join(
  temporaryDatabaseDirectory,
  "auctions.json",
);

router.get("/", async (_req, res) => {
  try {
    const [responseText, fileInfo] = await Promise.all([
      readFile(recentAuctionsFilePath, "utf8"),
      stat(recentAuctionsFilePath),
    ]);
    const parsed: unknown = JSON.parse(responseText);
    const recentAuctions = Array.isArray(parsed)
      ? parseRecentAuctionsResponse(responseText, fileInfo.mtime.toISOString())
      : parseStoredRecentAuctionsPayload(parsed);
    res.setHeader("Cache-Control", "no-store");
    res.json({ recentAuctions });
  } catch (error) {
    logError("Failed to fetch recent auctions", error);
    res.status(500).json({ error: "Failed to fetch recent auctions" });
  }
});

export default router;
