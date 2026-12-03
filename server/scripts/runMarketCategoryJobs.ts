import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const tsxCli = fileURLToPath(
  new URL("../../node_modules/tsx/dist/cli.mjs", import.meta.url),
);
const jobs = [
  "./server/scripts/generateMarketCategories.ts",
  "./server/scripts/generateSealedMostSoldCategory.ts",
  "./server/scripts/generateGradingOpportunityList.ts",
];
let failed = false;

for (const job of jobs) {
  const result = spawnSync(process.execPath, [tsxCli, job], {
    stdio: "inherit",
  });
  if (result.error) {
    console.error(`Failed to run ${job}:`, result.error);
    failed = true;
  } else if (result.status !== 0) {
    failed = true;
  }
}

if (failed) process.exitCode = 1;
