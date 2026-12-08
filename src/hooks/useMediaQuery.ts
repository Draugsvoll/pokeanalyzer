import { useEffect, useState } from "react";

export function useMediaQuery(
  query: string,
  onChange?: (matches: boolean) => void,
) {
  const [matches, setMatches] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(query).matches,
  );

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;

    const mediaQuery = window.matchMedia(query);
    const update = () => setMatches(mediaQuery.matches);
    const handleChange = () => {
      const nextMatches = mediaQuery.matches;
      setMatches(nextMatches);
      onChange?.(nextMatches);
    };
    update();
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [query, onChange]);

  return matches;
}
