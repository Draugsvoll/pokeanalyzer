import "./GradingOpportunityFilter.scss";

export function GradingOpportunityFilter({
  checked,
  count,
  onChange,
}: {
  checked: boolean;
  count: number;
  onChange: (checked: boolean) => void;
}) {
  if (count === 0) return null;

  return (
    <label className="app-checkbox-label grading-opportunity-filter">
      <input
        type="checkbox"
        className="app-checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>
        {count.toLocaleString("en-US")} Grading{" "}
        {count === 1 ? "opportunity" : "opportunities"}
      </span>
    </label>
  );
}
