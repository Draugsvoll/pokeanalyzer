import { ensurePokeTraceReady, pokeTraceDb } from "../db/pokeTraceDb.js";

export type PokemonProductExport = {
  json: string;
};

export function closePokemonProductExportDatabase(): void {
  pokeTraceDb.close();
}

function optionalText(value: unknown): string | null {
  return value == null ? null : String(value);
}

export async function createPokemonProductExport(): Promise<PokemonProductExport> {
  await ensurePokeTraceReady();
  const result = await pokeTraceDb.execute(`
    WITH all_products AS (
      SELECT
        json_extract(raw_json, '$.name') AS name,
        json_extract(raw_json, '$.cardNumber') AS cardNumber,
        id,
        COALESCE(json_extract(raw_json, '$.set.name'), set_name) AS setName,
        json_extract(raw_json, '$.variant') AS variant,
        json_extract(raw_json, '$.rarity') AS rarity,
        json_extract(raw_json, '$.productType') AS productType,
        COALESCE(json_extract(raw_json, '$.productFamily'), 'card') AS productFamily,
        image_url AS imageUrl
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
        COALESCE(json_extract(raw_json, '$.productFamily'), product_family) AS productFamily,
        image_url AS imageUrl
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

  const products = result.rows.map((row) => {
    const id = optionalText(row.id);

    return {
      name: optionalText(row.name),
      cardNumber:
        row.productType === "sealed" || row.cardNumber == null
          ? null
          : String(row.cardNumber),
      id,
      setName: optionalText(row.setName),
      variant: optionalText(row.variant),
      rarity:
        row.productType === "sealed" || row.rarity == null
          ? null
          : String(row.rarity),
      imageUrl: optionalText(row.imageUrl),
      ...(row.productType === "sealed"
        ? {
            productType: String(row.productType),
            productFamily: optionalText(row.productFamily),
          }
        : {}),
    };
  });

  return {
    json: `${JSON.stringify(products, null, 2)}\n`,
  };
}
