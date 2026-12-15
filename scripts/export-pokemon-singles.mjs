import "dotenv/config";
import { createClient } from "@libsql/client";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const databaseUrl = process.env.POKETRACE_DATABASE_URL_V2?.trim();
if (!databaseUrl) {
  throw new Error("POKETRACE_DATABASE_URL_V2 is required to export products.");
}

const outputPath = path.resolve(
  process.argv[2] ?? "pokemon-singles-export.json",
);
const database = createClient({
  url: databaseUrl,
  authToken: process.env.POKETRACE_DATABASE_AUTH_TOKEN_V2 || undefined,
});

try {
  const result = await database.execute(`
    WITH all_products AS (
      SELECT
        json_extract(raw_json, '$.name') AS name,
        json_extract(raw_json, '$.cardNumber') AS cardNumber,
        id,
        COALESCE(json_extract(raw_json, '$.set.name'), set_name) AS setName,
        json_extract(raw_json, '$.variant') AS variant,
        json_extract(raw_json, '$.rarity') AS rarity,
        json_extract(raw_json, '$.productType') AS productType,
        COALESCE(json_extract(raw_json, '$.productFamily'), 'card') AS productFamily
      FROM poketrace_cards
      WHERE json_extract(raw_json, '$.game') = 'pokemon'
        AND json_extract(raw_json, '$.market') = 'US'
        AND json_extract(raw_json, '$.productType') = 'single'

      UNION ALL

      SELECT
        json_extract(raw_json, '$.name') AS name,
        json_extract(raw_json, '$.cardNumber') AS cardNumber,
        id,
        COALESCE(json_extract(raw_json, '$.set.name'), set_name) AS setName,
        json_extract(raw_json, '$.variant') AS variant,
        json_extract(raw_json, '$.rarity') AS rarity,
        json_extract(raw_json, '$.productType') AS productType,
        COALESCE(json_extract(raw_json, '$.productFamily'), product_family) AS productFamily
      FROM poketrace_sealed_products
      WHERE json_extract(raw_json, '$.game') = 'pokemon'
        AND json_extract(raw_json, '$.market') = 'US'
        AND json_extract(raw_json, '$.productType') = 'sealed'
    )
    SELECT *
    FROM all_products
    ORDER BY
      CASE productType WHEN 'single' THEN 0 ELSE 1 END,
      name COLLATE NOCASE,
      setName COLLATE NOCASE,
      cardNumber,
      variant,
      id
  `);

  const cards = result.rows.map((row) => ({
    name: row.name == null ? null : String(row.name),
    cardNumber:
      row.productType === "sealed" || row.cardNumber == null
        ? null
        : String(row.cardNumber),
    id: row.id == null ? null : String(row.id),
    setName: row.setName == null ? null : String(row.setName),
    variant: row.variant == null ? null : String(row.variant),
    rarity:
      row.productType === "sealed" || row.rarity == null
        ? null
        : String(row.rarity),
    ...(row.productType === "sealed"
      ? {
          productType: String(row.productType),
          productFamily:
            row.productFamily == null ? null : String(row.productFamily),
        }
      : {}),
  }));

  await writeFile(outputPath, `${JSON.stringify(cards, null, 2)}\n`, "utf8");

  const singlesCount = result.rows.filter(
    (product) => product.productType === "single",
  ).length;
  const sealedCount = result.rows.filter(
    (product) => product.productType === "sealed",
  ).length;
  const missingSetNames = cards.filter((card) => card.setName == null).length;
  console.log(
    `Exported ${cards.length} products (${singlesCount} singles, ${sealedCount} sealed) to ${outputPath}`,
  );
  if (missingSetNames > 0) {
    console.log(`${missingSetNames} cards have no set name in the database.`);
  }
} finally {
  database.close();
}
