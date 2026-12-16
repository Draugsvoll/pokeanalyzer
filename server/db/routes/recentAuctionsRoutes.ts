import { Router } from "express";
import { logError } from "../../security/logging.js";
import { getRecentAuctions } from "../recentAuctionsStore.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const report = await getRecentAuctions();
    res.setHeader("Cache-Control", "no-store");
    res.json(report);
  } catch (error) {
    logError("Failed to fetch recent auctions", error);
    res.status(500).json({ error: "Failed to fetch recent auctions" });
  }
});

export default router;
