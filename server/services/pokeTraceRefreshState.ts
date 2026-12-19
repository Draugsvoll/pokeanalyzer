import type { Client } from "@libsql/client";

const refreshStateName = "singles-catalog";
export const POKETRACE_REFRESH_COOLDOWN_MS = 10 * 60 * 60 * 1000;

export type PokeTraceRefreshModeResult<SavedResult, DiscoveryResult> =
  | {
      mode: "saved";
      elapsedSinceLastRunMs: number;
      result: SavedResult;
    }
  | { mode: "discovery"; result: DiscoveryResult };

export async function lastPokeTraceRefreshRunAt(
  database: Pick<Client, "execute">,
) {
  const result = await database.execute({
    sql: "SELECT last_run_at FROM poketrace_daily_refresh_state WHERE name = ?",
    args: [refreshStateName],
  });
  const lastRunAt = result.rows[0]?.last_run_at;
  return typeof lastRunAt === "string" ? lastRunAt : null;
}

export async function recordPokeTraceRefreshRun(
  database: Pick<Client, "execute">,
  lastRunAt: string,
) {
  if (!Number.isFinite(Date.parse(lastRunAt))) {
    throw new Error("PokeTrace refresh run time must be a valid date");
  }
  await database.execute({
    sql: `
      INSERT INTO poketrace_daily_refresh_state (name, last_run_at)
      VALUES (?, ?)
      ON CONFLICT(name) DO UPDATE SET last_run_at = excluded.last_run_at
    `,
    args: [refreshStateName, lastRunAt],
  });
}

export function isWithinPokeTraceRefreshCooldown(
  lastRunAt: string | null,
  now = Date.now(),
) {
  if (lastRunAt === null) return false;
  const lastRunTime = Date.parse(lastRunAt);
  const elapsed = now - lastRunTime;
  return (
    Number.isFinite(lastRunTime) &&
    elapsed >= 0 &&
    elapsed < POKETRACE_REFRESH_COOLDOWN_MS
  );
}

export async function runPokeTraceRefreshWithCooldown<
  SavedResult,
  DiscoveryResult,
>(
  database: Pick<Client, "execute">,
  currentRunTime: number,
  refreshSavedProducts: (elapsedSinceLastRunMs: number) => Promise<SavedResult>,
  discoverProducts: () => Promise<DiscoveryResult>,
  shouldRecordSavedRun: (result: SavedResult) => boolean,
): Promise<PokeTraceRefreshModeResult<SavedResult, DiscoveryResult>> {
  const previousRunAt = await lastPokeTraceRefreshRunAt(database);
  const currentRunAt = new Date(currentRunTime).toISOString();
  const elapsedSinceLastRun = previousRunAt
    ? currentRunTime - Date.parse(previousRunAt)
    : NaN;

  if (isWithinPokeTraceRefreshCooldown(previousRunAt, currentRunTime)) {
    const result = await refreshSavedProducts(elapsedSinceLastRun);
    if (shouldRecordSavedRun(result)) {
      await recordPokeTraceRefreshRun(database, currentRunAt);
    }
    return {
      mode: "saved",
      elapsedSinceLastRunMs: elapsedSinceLastRun,
      result,
    };
  }

  // Record before discovery so failed crawls still start the cooldown.
  await recordPokeTraceRefreshRun(database, currentRunAt);
  return { mode: "discovery", result: await discoverProducts() };
}
