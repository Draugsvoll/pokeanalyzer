export const POKETRACE_DAILY_JOB_SUMMARY_MESSAGE = "pokeTraceDailyJobSummary";

export type PokeTraceDailyJob = "singles" | "sealed";
export type PokeTraceDailyJobResult = "SUCCESS" | "PARTIAL SUCCESS" | "FAILED";

export type PokeTraceDailyJobSummary = {
  job: PokeTraceDailyJob;
  result: PokeTraceDailyJobResult;
  failedAt: string | null;
  error: string | null;
  details: string[];
};

type PokeTraceDailyJobSummaryMessage = {
  type: typeof POKETRACE_DAILY_JOB_SUMMARY_MESSAGE;
  summary: PokeTraceDailyJobSummary;
};

export function isPokeTraceDailyJobSummaryMessage(
  value: unknown,
): value is PokeTraceDailyJobSummaryMessage {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const message = value as Partial<PokeTraceDailyJobSummaryMessage>;
  const summary = message.summary;
  return (
    message.type === POKETRACE_DAILY_JOB_SUMMARY_MESSAGE &&
    !!summary &&
    typeof summary === "object" &&
    (summary.job === "singles" || summary.job === "sealed") &&
    ["SUCCESS", "PARTIAL SUCCESS", "FAILED"].includes(summary.result) &&
    (summary.failedAt === null || typeof summary.failedAt === "string") &&
    (summary.error === null || typeof summary.error === "string") &&
    Array.isArray(summary.details) &&
    summary.details.every((detail) => typeof detail === "string")
  );
}

export async function sendPokeTraceDailyJobSummary(
  summary: PokeTraceDailyJobSummary,
) {
  const send = process.send;
  if (typeof send !== "function") return;

  const message: PokeTraceDailyJobSummaryMessage = {
    type: POKETRACE_DAILY_JOB_SUMMARY_MESSAGE,
    summary,
  };
  await new Promise<void>((resolve, reject) => {
    send.call(process, message, (error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}
