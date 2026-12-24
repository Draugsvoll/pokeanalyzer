import { readFile } from "node:fs/promises";
import { Router } from "express";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { isCollectorPicksPayload } from "../../../src/utils/collectorPicksPayload.js";
import { logError } from "../../security/logging.js";

const router = Router();
const temporaryDatabaseDirectory = fileURLToPath(
  new URL("../../tmp-db/", import.meta.url),
);
const collectorPicksFilePath = join(
  temporaryDatabaseDirectory,
  "collector_picks.json",
);

router.get("/", async (_req, res) => {
  try {
    const responseText = await readFile(collectorPicksFilePath, "utf8");
    const collectorPicks: unknown = JSON.parse(responseText);
    if (!isCollectorPicksPayload(collectorPicks)) {
      throw new Error("collector_picks.json has an invalid payload");
    }

    res.setHeader("Cache-Control", "no-store");
    res.json({ collectorPicks });
  } catch (error) {
    logError("Failed to fetch collector picks", error);
    res.status(500).json({ error: "Failed to fetch collector picks" });
  }
});

export default router;
