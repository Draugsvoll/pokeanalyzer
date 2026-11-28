import { useMediaQuery } from "../../hooks/useMediaQuery";

export const DUAL_VIEW_BREAKPOINT = "(min-width: 1100px)";

export function useDualViewAvailable() {
  return useMediaQuery(DUAL_VIEW_BREAKPOINT);
}
