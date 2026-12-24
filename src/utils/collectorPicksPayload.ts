import type {
  CollectorPick,
  CollectorPickRisk,
  CollectorPickSource,
  CollectorPicksPayload,
  CollectorPicksResponse,
} from "../types/collectorPicks";

type UnknownRecord = Record<string, unknown>;

const REQUIRED_COLLECTOR_PICK_FIELDS = [
  "card_in_database",
  "pokemon_name",
  "set_name",
  "card_number",
  "opportunity_title",
  "opportunity_score",
  "market_value",
  "target_buy_range",
  "synopsis",
  "opportunity_score_explanation",
  "sources",
] as const;

const REQUIRED_CARD_FIELDS = ["card_id", "card_image_url"] as const;
const REQUIRED_TARGET_RANGE_FIELDS = [
  "range_low",
  "range_high",
  "explanation",
] as const;
const REQUIRED_RISK_FIELDS = ["risk_score", "risk_summary"] as const;
const REQUIRED_SOURCE_FIELDS = ["title", "url"] as const;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasFields(
  value: unknown,
  fields: readonly string[],
): value is UnknownRecord {
  return (
    isRecord(value) &&
    fields.every((field) => Object.prototype.hasOwnProperty.call(value, field))
  );
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isOptionalNonEmptyString(
  value: UnknownRecord,
  field: string,
): boolean {
  return (
    !Object.prototype.hasOwnProperty.call(value, field) ||
    isNonEmptyString(value[field])
  );
}

function isHttpUrl(value: unknown): value is string {
  if (!isNonEmptyString(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isFinitePositiveNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function isScore(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= 100
  );
}

function isStringList(
  value: unknown,
  minimumLength: number,
): value is string[] {
  return (
    Array.isArray(value) &&
    value.length >= minimumLength &&
    value.every(isNonEmptyString)
  );
}

function isCollectorPickSource(value: unknown): value is CollectorPickSource {
  return (
    hasFields(value, REQUIRED_SOURCE_FIELDS) &&
    isNonEmptyString(value.title) &&
    isHttpUrl(value.url)
  );
}

function isCollectorPickRisk(value: unknown): value is CollectorPickRisk {
  return (
    hasFields(value, REQUIRED_RISK_FIELDS) &&
    isScore(value.risk_score) &&
    (isNonEmptyString(value.risk_summary) ||
      isStringList(value.risk_summary, 1))
  );
}

function isCollectorPick(value: unknown): value is CollectorPick {
  if (!hasFields(value, REQUIRED_COLLECTOR_PICK_FIELDS)) return false;
  if (!hasFields(value.card_in_database, REQUIRED_CARD_FIELDS)) return false;
  if (
    !isNonEmptyString(value.card_in_database.card_id) ||
    !isHttpUrl(value.card_in_database.card_image_url) ||
    !isNonEmptyString(value.pokemon_name) ||
    !isNonEmptyString(value.set_name) ||
    !isNonEmptyString(value.card_number) ||
    !isNonEmptyString(value.opportunity_title) ||
    !isScore(value.opportunity_score) ||
    !isFinitePositiveNumber(value.market_value) ||
    !isNonEmptyString(value.synopsis) ||
    !isStringList(value.opportunity_score_explanation, 2) ||
    !Array.isArray(value.sources) ||
    value.sources.length === 0 ||
    !value.sources.every(isCollectorPickSource) ||
    !isOptionalNonEmptyString(value, "rarity") ||
    !isOptionalNonEmptyString(value, "variant") ||
    !isOptionalNonEmptyString(value, "opportunity_badge")
  ) {
    return false;
  }

  if (
    Object.prototype.hasOwnProperty.call(value, "risk") &&
    !isCollectorPickRisk(value.risk)
  ) {
    return false;
  }

  if (!hasFields(value.target_buy_range, REQUIRED_TARGET_RANGE_FIELDS)) {
    return false;
  }

  return (
    isFinitePositiveNumber(value.target_buy_range.range_low) &&
    isFinitePositiveNumber(value.target_buy_range.range_high) &&
    value.target_buy_range.range_low <= value.target_buy_range.range_high &&
    isNonEmptyString(value.target_buy_range.explanation)
  );
}

export function isCollectorPicksResponse(
  value: unknown,
): value is CollectorPicksResponse {
  return (
    hasFields(value, ["vintage", "modern", "skipped"]) &&
    Array.isArray(value.vintage) &&
    Array.isArray(value.modern) &&
    value.vintage.length + value.modern.length > 0 &&
    value.vintage.every(isCollectorPick) &&
    value.modern.every(isCollectorPick) &&
    typeof value.skipped === "number" &&
    Number.isInteger(value.skipped) &&
    value.skipped >= 0
  );
}

export function parseCollectorPicksResponse(
  value: unknown,
  generatedAt: string,
): CollectorPicksPayload {
  if (
    !Number.isFinite(Date.parse(generatedAt)) ||
    !isCollectorPicksResponse(value)
  ) {
    throw new Error(
      "Collector picks response has missing or invalid fields or timestamp",
    );
  }

  return {
    generatedAt,
    vintage: value.vintage,
    modern: value.modern,
    skipped: value.skipped,
  };
}

export function isCollectorPicksPayload(
  value: unknown,
): value is CollectorPicksPayload {
  if (!isRecord(value)) return false;
  const generatedAt = value.generatedAt;
  return (
    typeof generatedAt === "string" &&
    Number.isFinite(Date.parse(generatedAt)) &&
    isCollectorPicksResponse(value)
  );
}
