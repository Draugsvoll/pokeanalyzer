import { expect, test } from "vitest";
import { getAllSetDirectoryMetadata } from "./setDirectoryMetadata";

const VALID_METADATA_FIELDS = new Set([
  "cardCount",
  "collector_guide",
  "era",
  "releaseYear",
]);

test("set directory metadata has valid JSON structure and field types", () => {
  const setList = getAllSetDirectoryMetadata();

  expect(setList).toEqual(expect.any(Object));
  expect(Array.isArray(setList)).toBe(false);

  for (const metadata of Object.values(setList)) {
    expect(metadata).toEqual(expect.any(Object));
    expect(Array.isArray(metadata)).toBe(false);

    for (const field of Object.keys(metadata)) {
      expect(VALID_METADATA_FIELDS.has(field)).toBe(true);
    }
    if (metadata.cardCount !== undefined) {
      expect(metadata.cardCount).toBeTypeOf("number");
    }
    if (metadata.collector_guide !== undefined) {
      expect(metadata.collector_guide).not.toBeNull();
      expect(typeof metadata.collector_guide).toBe("object");
      expect(Array.isArray(metadata.collector_guide)).toBe(false);
    }
    if (metadata.era !== undefined) {
      expect(metadata.era).toBeTypeOf("string");
    }
    if (metadata.releaseYear !== undefined) {
      expect(metadata.releaseYear).toBeTypeOf("number");
    }
  }

  const serialized = JSON.stringify(setList);
  expect(serialized).toBeDefined();
  expect(JSON.parse(serialized!)).toStrictEqual(setList);
});
