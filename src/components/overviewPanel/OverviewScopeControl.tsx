import { useId, type ReactNode } from "react";
import {
  SegmentedRadioGroup,
  type SegmentedRadioOption,
} from "../ui/SegmentedRadioGroup";
import { OverviewWarningMessage } from "./OverviewWarningMessage";
import "./OverviewPanel.scss";

export function OverviewScopeControl<T extends string>({
  ariaLabel,
  disabled,
  onChange,
  options,
  value,
  missingPrices = 0,
  itemLabel = "item",
  action,
}: {
  ariaLabel: string;
  disabled?: boolean;
  onChange: (value: T) => void;
  options: readonly SegmentedRadioOption<T>[];
  value: T;
  missingPrices?: number;
  itemLabel?: string;
  action?: ReactNode;
}) {
  const name = useId();
  return (
    <div className="app-overview-scope">
      <SegmentedRadioGroup
        ariaLabel={ariaLabel}
        className="app-overview-scope__selector"
        disabled={disabled}
        name={name}
        onChange={onChange}
        options={options}
        size="small"
        value={value}
      />
      {action}
      {missingPrices > 0 && (
        <span className="app-overview-scope__warning">
          <OverviewWarningMessage>
            {missingPrices.toLocaleString("en-US")} {itemLabel}
            {missingPrices === 1 ? " has" : "s have"} no price
          </OverviewWarningMessage>
        </span>
      )}
    </div>
  );
}
