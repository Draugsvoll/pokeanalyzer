import "dotenv/config";
import {
  assertExplicitPokeTraceDatabaseTarget,
  ensurePokeTraceReady,
  pokeTraceDb,
} from "../db/pokeTraceDb.js";
import { runMarketCategoryGeneration } from "./marketCategoryGenerationJob.js";

try {
  assertExplicitPokeTraceDatabaseTarget();
  await ensurePokeTraceReady();
  const payload = await runMarketCategoryGeneration(pokeTraceDb);
  if (payload) {
    console.log(
      `Saved ${payload.categories.length} market category result(s) to the PokeTrace database`,
    );
    const insufficientHistory = payload.categories.filter(
      (category) => category.status === "insufficient_history",
    );
    if (insufficientHistory.length > 0) {
      console.error(
        `ERROR: ${insufficientHistory.length} market categor${insufficientHistory.length === 1 ? "y has" : "ies have"} insufficient history: ${insufficientHistory.map(({ id }) => id).join(", ")}`,
      );
      process.exitCode = 1;
    }
  } else {
    console.log(
      "PokeTrace maintenance job already running; market category generation skipped",
    );
  }
} finally {
  pokeTraceDb.close();
}
