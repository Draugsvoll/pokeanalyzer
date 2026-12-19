import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import path from "node:path";
import { promisify } from "node:util";
import test from "node:test";
import {
  pokeTraceDailyRefreshExitCode,
  runPokeTraceDailyRefreshes,
} from "./pokeTraceDailyRefreshRunner.js";

const execFileAsync = promisify(execFile);

test("combined daily refresh always runs sealed after singles fails", async () => {
  const jobs: string[] = [];
  const statuses = await runPokeTraceDailyRefreshes(async (job) => {
    jobs.push(job);
    return job === "singles" ? 1 : 0;
  });

  assert.deepEqual(jobs, ["singles", "sealed"]);
  assert.deepEqual(statuses, { singles: 1, sealed: 0 });
  assert.equal(pokeTraceDailyRefreshExitCode(statuses), 1);
  assert.equal(pokeTraceDailyRefreshExitCode({ singles: 0, sealed: 0 }), 0);
});

test("combined daily refresh pinpoints configuration failures for each job", async () => {
  await assert.rejects(
    execFileAsync(
      process.execPath,
      [
        "--import",
        "tsx",
        path.resolve("server/scripts/runPokeTraceDailyRefreshes.ts"),
      ],
      {
        cwd: process.cwd(),
        env: { ...process.env, POKETRACE_API_KEY: "" },
      },
    ),
    (error: unknown) => {
      const failure = error as {
        code?: number;
        stdout?: string;
      };
      assert.equal(failure.code, 1);
      assert.match(failure.stdout ?? "", /POKETRACE DAILY REFRESH — FAILED/);
      assert.match(failure.stdout ?? "", /Singles refresh: FAILED/);
      assert.match(
        failure.stdout ?? "",
        /Failed at: Validate refresh configuration/,
      );
      assert.match(
        failure.stdout ?? "",
        /Error: Error: Set POKETRACE_API_KEY before refreshing cards/,
      );
      assert.match(failure.stdout ?? "", /Sealed refresh: FAILED/);
      assert.match(
        failure.stdout ?? "",
        /Error: Error: Set POKETRACE_API_KEY before refreshing sealed products/,
      );
      return true;
    },
  );
});
