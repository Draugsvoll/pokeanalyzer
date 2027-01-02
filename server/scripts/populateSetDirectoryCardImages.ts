import "dotenv/config";
import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import * as ts from "typescript";
import {
  getSetDirectoryMetadata,
  isValidCollectorGuide,
} from "../../src/components/setCategoryGrid/setDirectoryMetadata";
import {
  assertExplicitPokeTraceDatabaseTarget,
  pokeTraceDb,
} from "../db/pokeTraceDb.js";

type JsonObjectNode = ts.ObjectLiteralExpression;
type CardEntry = {
  card: JsonObjectNode;
  name: string;
  number: string;
  setName: string;
};
type SnapshotEntry = {
  snapshot: JsonObjectNode;
  setName: string;
};

const metadataPath = path.resolve(
  "src/components/setCategoryGrid/setDirectoryMetadata.ts",
);
const dryRun = process.argv.includes("--dry-run");

function propertyName(property: ts.ObjectLiteralElementLike) {
  if (!("name" in property) || !property.name) return null;
  if (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)) {
    return property.name.text;
  }
  return null;
}

function getProperty(node: JsonObjectNode, name: string) {
  return node.properties.find(
    (property) =>
      ts.isPropertyAssignment(property) && propertyName(property) === name,
  ) as ts.PropertyAssignment | undefined;
}

function stringValue(node: JsonObjectNode, name: string) {
  const property = getProperty(node, name);
  return property && ts.isStringLiteralLike(property.initializer)
    ? property.initializer.text
    : null;
}

function firstWord(value: string) {
  return value.trim().split(/\s+/u, 1)[0] ?? "";
}

function firstNumberPart(value: string) {
  return value.split(/[(:]/u, 1)[0]?.trim() ?? "";
}

function getMetadataMap(sourceFile: ts.SourceFile) {
  for (const statement of sourceFile.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === "SET_DIRECTORY_METADATA_BY_NAME" &&
        declaration.initializer &&
        ts.isObjectLiteralExpression(declaration.initializer)
      ) {
        return declaration.initializer;
      }
    }
  }
  throw new Error("Could not find SET_DIRECTORY_METADATA_BY_NAME object");
}

function getCardEntries(sourceFile: ts.SourceFile) {
  const metadataMap = getMetadataMap(sourceFile);
  const entries: CardEntry[] = [];
  const snapshots: SnapshotEntry[] = [];
  let validGuides = 0;
  let skippedExistingImages = 0;
  let skippedExistingFeaturedImages = 0;

  for (const setProperty of metadataMap.properties) {
    if (
      !ts.isPropertyAssignment(setProperty) ||
      !ts.isObjectLiteralExpression(setProperty.initializer)
    ) {
      continue;
    }
    const setName = propertyName(setProperty);
    if (!setName) continue;

    const guideProperty = getProperty(
      setProperty.initializer,
      "collector_guide",
    );
    if (
      !guideProperty ||
      !ts.isObjectLiteralExpression(guideProperty.initializer) ||
      !isValidCollectorGuide(getSetDirectoryMetadata(setName)?.collector_guide)
    ) {
      continue;
    }
    validGuides += 1;

    const snapshotProperty = getProperty(
      guideProperty.initializer,
      "set_snapshot",
    );
    if (
      snapshotProperty &&
      ts.isObjectLiteralExpression(snapshotProperty.initializer)
    ) {
      if (getProperty(snapshotProperty.initializer, "featured_images")) {
        skippedExistingFeaturedImages += 1;
      } else {
        snapshots.push({
          snapshot: snapshotProperty.initializer,
          setName,
        });
      }
    }

    for (const arrayName of ["key_chase_cards", "hidden_gems"] as const) {
      const cardsProperty = getProperty(guideProperty.initializer, arrayName);
      if (
        !cardsProperty ||
        !ts.isArrayLiteralExpression(cardsProperty.initializer)
      ) {
        continue;
      }
      for (const element of cardsProperty.initializer.elements) {
        if (!ts.isObjectLiteralExpression(element)) continue;
        if (getProperty(element, "image_url")) {
          skippedExistingImages += 1;
          continue;
        }
        entries.push({
          card: element,
          name: firstWord(stringValue(element, "name") ?? ""),
          number: firstNumberPart(stringValue(element, "number") ?? ""),
          setName,
        });
      }
    }
  }

  return {
    entries,
    snapshots,
    validGuides,
    skippedExistingImages,
    skippedExistingFeaturedImages,
  };
}

function escapeLike(value: string) {
  return `%${value.replace(/[\\%_]/gu, "\\$&")}%`;
}

async function findImageUrl(entry: CardEntry) {
  if (!entry.name || !entry.number || !entry.setName) return null;

  const numericNumerator = entry.number.split("/", 1)[0]?.trim() ?? "";
  const numberPredicate = /^\d+$/u.test(numericNumerator)
    ? `(
        lower(trim(card_number)) = lower(?)
        OR (
          trim(
            CASE
              WHEN instr(card_number, '/') > 0
                THEN substr(card_number, 1, instr(card_number, '/') - 1)
              ELSE card_number
            END
          ) NOT GLOB '*[^0-9]*'
          AND CAST(
            CASE
              WHEN instr(card_number, '/') > 0
                THEN substr(card_number, 1, instr(card_number, '/') - 1)
              ELSE card_number
            END AS INTEGER
          ) = ?
        )
      )`
    : "lower(trim(card_number)) = lower(?)";
  const args = /^\d+$/u.test(numericNumerator)
    ? [
        escapeLike(entry.name),
        entry.setName,
        entry.number,
        Number(numericNumerator),
      ]
    : [escapeLike(entry.name), entry.setName, entry.number];

  const result = await pokeTraceDb.execute({
    sql: `
      SELECT image_url
      FROM poketrace_cards
      WHERE name LIKE ? ESCAPE '\\' COLLATE NOCASE
        AND set_name = ? COLLATE NOCASE
        AND ${numberPredicate}
      ORDER BY id
      LIMIT 1
    `,
    args,
  });
  const imageUrl = result.rows[0]?.image_url;
  return typeof imageUrl === "string" && imageUrl.trim()
    ? imageUrl.trim()
    : null;
}

async function findFeaturedImageUrls(setName: string) {
  const result = await pokeTraceDb.execute({
    sql: `
      SELECT name, card_number, image_url
      FROM poketrace_cards
      WHERE set_name = ? COLLATE NOCASE
        AND name IS NOT NULL
        AND trim(name) <> ''
        AND image_url IS NOT NULL
        AND trim(image_url) <> ''
        AND json_type(raw_json, '$.prices.NEAR_MINT.US.tcgplayer.avg') IN ('integer', 'real')
        AND CAST(
          json_extract(raw_json, '$.prices.NEAR_MINT.US.tcgplayer.avg') AS REAL
        ) > 0
      ORDER BY
        CAST(
          json_extract(raw_json, '$.prices.NEAR_MINT.US.tcgplayer.avg') AS REAL
        ) DESC,
        name COLLATE NOCASE,
        card_number COLLATE NOCASE,
        id
    `,
    args: [setName],
  });

  const seenNames = new Set<string>();
  const seenNumbers = new Set<string>();
  const imageUrls: string[] = [];

  for (const row of result.rows) {
    const name = typeof row.name === "string" ? row.name.trim() : "";
    const number =
      typeof row.card_number === "string" ? row.card_number.trim() : "";
    const imageUrl =
      typeof row.image_url === "string" ? row.image_url.trim() : "";
    if (!name || !imageUrl) continue;

    const normalizedName = name.toLocaleLowerCase("en-US");
    const normalizedNumber = number.toLocaleLowerCase("en-US");
    if (
      seenNames.has(normalizedName) ||
      (normalizedNumber && seenNumbers.has(normalizedNumber))
    ) {
      continue;
    }

    seenNames.add(normalizedName);
    if (normalizedNumber) seenNumbers.add(normalizedNumber);
    imageUrls.push(imageUrl);
    if (imageUrls.length === 3) break;
  }

  return imageUrls;
}

function editsForImageUrl(
  sourceFile: ts.SourceFile,
  card: JsonObjectNode,
  imageUrl: string | null,
) {
  const serialized = JSON.stringify(imageUrl);
  const existing = getProperty(card, "image_url");
  if (existing) {
    if (ts.isPropertyAssignment(existing)) {
      const initializer = existing.initializer;
      if (
        sourceFile.text.slice(
          initializer.getStart(sourceFile),
          initializer.end,
        ) === serialized
      ) {
        return [];
      }
      return [
        {
          start: initializer.getStart(sourceFile),
          end: initializer.end,
          text: serialized,
        },
      ];
    }
    return [
      {
        start: existing.getStart(sourceFile),
        end: existing.end,
        text: `image_url: ${serialized}`,
      },
    ];
  }

  const openBrace = card.getStart(sourceFile);
  const lineStart = sourceFile.text.lastIndexOf("\n", openBrace - 1) + 1;
  const objectIndent =
    sourceFile.text.slice(lineStart, openBrace).match(/^\s*/u)?.[0] ?? "";
  const insertion = `\n${objectIndent}  image_url: ${serialized},`;
  return [{ start: openBrace + 1, end: openBrace + 1, text: insertion }];
}

function editsForFeaturedImages(
  sourceFile: ts.SourceFile,
  snapshot: JsonObjectNode,
  imageUrls: string[],
) {
  const existing = getProperty(snapshot, "featured_images");
  if (existing) return [];

  const openBrace = snapshot.getStart(sourceFile);
  const lineStart = sourceFile.text.lastIndexOf("\n", openBrace - 1) + 1;
  const objectIndent =
    sourceFile.text.slice(lineStart, openBrace).match(/^\s*/u)?.[0] ?? "";
  const propertyIndent = `${objectIndent}  `;
  const entryIndent = `${propertyIndent}  `;
  const imageIndent = `${entryIndent}  `;
  const items = imageUrls
    .map(
      (imageUrl) =>
        `${entryIndent}{\n${imageIndent}image_url: ${JSON.stringify(imageUrl)},\n${entryIndent}},`,
    )
    .join("\n");
  const contents = items ? `\n${items}\n${propertyIndent}` : "";
  const insertion = `\n${propertyIndent}featured_images: [${contents}],`;
  return [{ start: openBrace + 1, end: openBrace + 1, text: insertion }];
}

async function main() {
  assertExplicitPokeTraceDatabaseTarget();
  await pokeTraceDb.execute("SELECT 1");

  const sourceText = await readFile(metadataPath, "utf8");
  const sourceFile = ts.createSourceFile(
    metadataPath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  if (sourceFile.parseDiagnostics.length > 0) {
    throw new Error("setDirectoryMetadata.ts contains TypeScript parse errors");
  }

  const {
    entries,
    snapshots,
    validGuides,
    skippedExistingImages,
    skippedExistingFeaturedImages,
  } = getCardEntries(sourceFile);
  const imageCache = new Map<string, Promise<string | null>>();
  const edits: Array<{ start: number; end: number; text: string }> = [];
  let failedQueries = 0;
  let matchedImages = 0;
  let nullImages = 0;
  let featuredImageCount = 0;

  for (const [index, entry] of entries.entries()) {
    const cacheKey = JSON.stringify([entry.setName, entry.name, entry.number]);
    let imagePromise = imageCache.get(cacheKey);
    if (!imagePromise) {
      imagePromise = findImageUrl(entry).catch((error: unknown) => {
        failedQueries += 1;
        console.error(
          `Card lookup failed for ${entry.setName} / ${entry.name} / ${entry.number}: ${error instanceof Error ? error.message : String(error)}`,
        );
        return null;
      });
      imageCache.set(cacheKey, imagePromise);
    }

    const imageUrl = await imagePromise;
    if (imageUrl) matchedImages += 1;
    else nullImages += 1;
    if (!entry.name || !entry.number) failedQueries += 1;
    edits.push(...editsForImageUrl(sourceFile, entry.card, imageUrl));

    if ((index + 1) % 100 === 0 || index + 1 === entries.length) {
      console.log(`Looked up ${index + 1}/${entries.length} cards`);
    }
  }

  for (const [index, entry] of snapshots.entries()) {
    const imageUrls = await findFeaturedImageUrls(entry.setName);
    featuredImageCount += imageUrls.length;
    edits.push(
      ...editsForFeaturedImages(sourceFile, entry.snapshot, imageUrls),
    );

    if ((index + 1) % 25 === 0 || index + 1 === snapshots.length) {
      console.log(
        `Selected featured images for ${index + 1}/${snapshots.length} set snapshots`,
      );
    }
  }

  let updatedText = sourceText;
  for (const edit of edits.sort((left, right) => right.start - left.start)) {
    updatedText =
      updatedText.slice(0, edit.start) +
      edit.text +
      updatedText.slice(edit.end);
  }

  if (edits.length > 0 && !dryRun) {
    const temporaryPath = `${metadataPath}.${process.pid}.tmp`;
    await writeFile(temporaryPath, updatedText, "utf8");
    await rename(temporaryPath, metadataPath);
  }

  console.log(
    `${dryRun ? "Would update" : "Updated"} ${edits.length} metadata entries across ${validGuides} valid collector guides; skipped ${skippedExistingImages} cards that already have image_url and ${skippedExistingFeaturedImages} snapshots that already have featured_images; ${matchedImages} cards received an image URL and ${nullImages} received null; selected ${featuredImageCount} featured card images; ${failedQueries} card queries failed or lacked search data.`,
  );
}

try {
  await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  pokeTraceDb.close();
}
