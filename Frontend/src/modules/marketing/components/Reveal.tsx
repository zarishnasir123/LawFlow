import clsx from "clsx";
import type { ReactNode } from "react";
import { useRevealOnScroll } from "../../../shared/hooks/useRevealOnScroll";

type RevealVariant = "up" | "left" | "right" | "scale" | "blur";

interface RevealProps {
  children: ReactNode;
  /** Direction the element travels from. Defaults to a rise. */
  variant?: RevealVariant;
  /** Stagger in milliseconds, for items revealing as a group. */
  delay?: number;
  className?: string;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: "reveal-up",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
  blur: "reveal-blur",
};

export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className,
}: RevealProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={clsx(
        "reveal",
        VARIANT_CLASS[variant],
        isVisible && "reveal-in",
        className,
      )}
      // Stagger is per-instance, so it cannot be expressed as a static class.
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
