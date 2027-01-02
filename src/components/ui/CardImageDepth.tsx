import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import "./CardImageDepth.scss";

type CardImageDepthProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
  if (event.pointerType === "touch") return;

  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  if (bounds.width === 0 || bounds.height === 0) return;

  const pointerX = Math.max(
    -1,
    Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1),
  );
  const pointerY = Math.max(
    -1,
    Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1),
  );

  card.style.setProperty("--card-image-depth-tilt-x", `${-pointerY * 4}deg`);
  card.style.setProperty("--card-image-depth-tilt-y", `${pointerX * 5}deg`);
  card.style.setProperty("--card-image-depth-glare-x", `${(pointerX + 1) * 50}%`);
  card.style.setProperty("--card-image-depth-glare-y", `${(pointerY + 1) * 50}%`);
}

function resetPointer(event: ReactPointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  card.style.removeProperty("--card-image-depth-tilt-x");
  card.style.removeProperty("--card-image-depth-tilt-y");
  card.style.removeProperty("--card-image-depth-glare-x");
  card.style.removeProperty("--card-image-depth-glare-y");
}

export function CardImageDepth({
  children,
  className = "",
  style,
}: CardImageDepthProps) {
  return (
    <div
      className={`card-image-depth ${className}`.trim()}
      onPointerLeave={resetPointer}
      onPointerMove={handlePointerMove}
      style={style}
    >
      {children}
    </div>
  );
}
