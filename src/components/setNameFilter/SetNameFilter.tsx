import { SelectDropdown } from "../selectDropdown/SelectDropdown";
import "./SetNameFilter.scss";

export function SetNameFilter({
  setNames,
  value,
  onChange,
}: {
  setNames: readonly (string | undefined)[];
  value: string;
  onChange: (value: string) => void;
}) {
  const counts = new Map<string, number>();
  for (const setName of setNames) {
    const name = setName?.trim();
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const names = [...counts.keys()].sort(
    (left, right) =>
      counts.get(left)! - counts.get(right)! ||
      left.localeCompare(right, "en-US"),
  );

  return (
    <SelectDropdown
      ariaLabel="Filter by set name"
      className="set-name-filter"
      options={[
        { label: "All sets", value: "" },
        ...names.map((name) => ({
          label: name,
          secondaryLabel: ` (${counts.get(name)!.toLocaleString("en-US")})`,
          value: name,
        })),
      ]}
      value={value}
      onChange={onChange}
    />
  );
}
