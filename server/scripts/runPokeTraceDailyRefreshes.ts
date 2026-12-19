import { spawn } from "node:child_process";
import path from "node:path";
import {
  pokeTraceDailyRefreshExitCode,
  runPokeTraceDailyRefreshes,
} from "./pokeTraceDailyRefreshRunner.js";
import {
  isPokeTraceDailyJobSummaryMessage,
  type PokeTraceDailyJob,
  type PokeTraceDailyJobSummary,
} from "./pokeTraceDailyJobSummary.js";

type ScriptRunResult = {
  exitCode: number;
  summary: PokeTraceDailyJobSummary | null;
  processError: string | null;
};

function runScript(script: string, job: PokeTraceDailyJob) {
  return new Promise<ScriptRunResult>((resolve) => {
    let summary: PokeTraceDailyJobSummary | null = null;
    let settled = false;
    const finish = (exitCode: number, processError: string | null = null) => {
      if (settled) return;
      settled = true;
      resolve({ exitCode, summary, processError });
    };
    const child = spawn(
      process.execPath,
      ["--import", "tsx", path.resolve(script)],
      {
        env: process.env,
        stdio: ["inherit", "inherit", "inherit", "ipc"],
        windowsHide: true,
      },
    );
    child.on("message", (message: unknown) => {
      if (
        isPokeTraceDailyJobSummaryMessage(message) &&
        message.summary.job === job
      ) {
        summary = message.summary;
      }
    });
    child.once("error", (error) => {
      finish(1, `Could not start ${script}: ${error.message}`);
    });
    child.once("close", (code, signal) => {
      if (signal) {
        finish(1, `${script} stopped by signal ${signal}`);
        return;
      }
      const exitCode = code ?? 1;
      if (!summary) {
        finish(
          exitCode,
          exitCode === 0
            ? `${script} exited without sending its status summary`
            : `${script} exited with code ${exitCode} before sending its status summary`,
        );
        return;
      }
      finish(exitCode);
    });
  });
}

const scripts = {
  singles: "server/scripts/refreshOldestPokeTraceCards-v2.ts",
  sealed: "server/scripts/refreshPokeTraceSealedProducts.ts",
} as const;
const jobSummaries = new Map<PokeTraceDailyJob, PokeTraceDailyJobSummary>();
const processErrors = new Map<PokeTraceDailyJob, string>();
const startedAt = Date.now();
const statuses = await runPokeTraceDailyRefreshes((job) =>
  runScript(scripts[job], job).then(({ exitCode, summary, processError }) => {
    if (summary) jobSummaries.set(job, summary);
    if (processError) processErrors.set(job, processError);
    return exitCode;
  }),
);

function statusFor(job: PokeTraceDailyJob) {
  const summary = jobSummaries.get(job);
  const exitCode = statuses[job];
  if (summary?.result === "FAILED") return "FAILED";
  if (summary?.result === "PARTIAL SUCCESS") return "PARTIAL SUCCESS";
  if (exitCode !== 0) return "FAILED";
  return summary ? "SUCCESS" : "SUCCESS (DETAILS MISSING)";
}

const singlesStatus = statusFor("singles");
const sealedStatus = statusFor("sealed");
const jobStatuses = [singlesStatus, sealedStatus];
const overallStatus = jobStatuses.includes("FAILED")
  ? "FAILED"
  : jobStatuses.includes("PARTIAL SUCCESS")
    ? "PARTIAL SUCCESS"
    : jobStatuses.includes("SUCCESS (DETAILS MISSING)")
      ? "SUCCESS (DETAILS MISSING)"
      : "SUCCESS";

function printJobSummary(job: PokeTraceDailyJob, label: string) {
  const summary = jobSummaries.get(job);
  const processError = processErrors.get(job);
  console.log(`${label}: ${statusFor(job)}`);
  if (!summary) {
    if (processError) {
      console.log(
        `  ${statuses[job] === 0 ? "Diagnostic" : "Failed at"}: ${statuses[job] === 0 ? "Status reporting" : "Process launch or shutdown"}`,
      );
      console.log(`  Error: ${processError}`);
    } else {
      console.log("  Details unavailable; review the job output above.");
    }
    return;
  }

  if (summary.failedAt) console.log(`  Failed at: ${summary.failedAt}`);
  if (summary.error) console.log(`  Error: ${summary.error}`);
  if (processError) console.log(`  Process error: ${processError}`);
  for (const detail of summary.details) console.log(`  - ${detail}`);
}

console.log("");
console.log("============================================");
console.log(`POKETRACE DAILY REFRESH — ${overallStatus}`);
console.log(`Completed: ${new Date().toLocaleString()}`);
console.log(`Duration: ${Math.round((Date.now() - startedAt) / 1000)}s`);
console.log("--------------------------------------------");
printJobSummary("singles", "Singles refresh");
printJobSummary("sealed", "Sealed refresh");
console.log("============================================");

process.exitCode =
  pokeTraceDailyRefreshExitCode(statuses) ||
  (jobStatuses.includes("FAILED") ? 1 : 0);
