import type { ReactNode } from "react";
import "./ProductCard.scss";

type ProductCardProps = {
  as?: "article" | "div";
  children: ReactNode;
  overlay?: ReactNode;
  className?: string;
  saved?: boolean;
  surfaceClassName?: string;
};

export function ProductCard({
  as: Root = "div",
  children,
  overlay,
  className,
  saved = false,
  surfaceClassName,
}: ProductCardProps) {
  return (
    <Root
      className={["product-card", saved && "product-card--saved", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className={["product-card__surface", surfaceClassName]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>
      {overlay}
    </Root>
  );
}
