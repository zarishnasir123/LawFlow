import type { ReactNode } from "react";
import { CARD_SURFACE, CARD_STATIC_HOVER } from "./cardStyles";

type CardProps = {
  children: ReactNode;
  className?: string;
  /** Set false for cards that should not react to the cursor at all. */
  hoverable?: boolean;
};

export default function Card({ children, className, hoverable = true }: CardProps) {
  return (
    <div
      className={[
        CARD_SURFACE,
        "p-5",
        hoverable ? CARD_STATIC_HOVER : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
