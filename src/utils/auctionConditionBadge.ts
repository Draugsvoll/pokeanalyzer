import type { RarityBadgeAccent } from "./pokemonRarity";

function parseAuctionGrade(condition?: string | null): number | null {
  if (!condition) return null;

  const matches = condition.match(/\d+(?:\.\d+)?/g);
  if (!matches) return null;

  for (let index = matches.length - 1; index >= 0; index -= 1) {
    const grade = Number(matches[index]);
    if (Number.isFinite(grade) && grade >= 1 && grade <= 10) return grade;
  }

  return null;
}

export function getAuctionConditionBadgeAccent(
  condition?: string | null,
): RarityBadgeAccent {
  const grade = parseAuctionGrade(condition);
  if (grade === null) return "blue";

  const bucket = Math.min(10, Math.floor(grade));
  if (bucket >= 10) return "pink";
  if (bucket === 9) return "orange";
  if (bucket === 8) return "yellow";
  return "teal";
}
