import "dotenv/config";
import { createClient } from "@libsql/client";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const databaseUrl = process.env.POKETRACE_DATABASE_URL_V2?.trim();
if (!databaseUrl) {
  throw new Error("POKETRACE_DATABASE_URL_V2 is required to export a card.");
}

const outputPath = path.resolve(
  process.argv[2] ?? "pokemon-single-sample.json",
);
const database = createClient({
  url: databaseUrl,
  authToken: process.env.POKETRACE_DATABASE_AUTH_TOKEN_V2 || undefined,
});

try {
  const result = await database.execute(`
    SELECT raw_json
    FROM poketrace_cards
    WHERE json_extract(raw_json, '$.game') = 'pokemon'
      AND json_extract(raw_json, '$.market') = 'US'
      AND json_extract(raw_json, '$.productType') = 'single'
    ORDER BY RANDOM()
    LIMIT 1
  `);

  const row = result.rows[0];
  if (!row || typeof row.raw_json !== "string") {
    throw new Error("No English Pokémon singles were found in the database.");
  }

  const card = JSON.parse(row.raw_json);
  await writeFile(outputPath, `${JSON.stringify(card, null, 2)}\n`, "utf8");
  console.log(
    `Exported ${card.name} (${card.set?.name ?? "unknown set"}) to ${outputPath}`,
  );
} finally {
  database.close();
}
