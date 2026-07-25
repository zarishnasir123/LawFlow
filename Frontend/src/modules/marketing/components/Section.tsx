import clsx from "clsx";
import type { ReactNode } from "react";

type SectionVariant = "paper" | "tint" | "brand";

interface SectionProps {
  id: string;
  /** paper = warm white, tint = soft green wash, brand = deep green accent band. */
  variant?: SectionVariant;
  children: ReactNode;
  className?: string;
  /** Drops the default vertical padding for sections that own their own rhythm. */
  bare?: boolean;
}

const VARIANT_CLASSES: Record<SectionVariant, string> = {
  paper: "bg-paper text-gray-900",
  tint: "bg-brand-50/60 text-gray-900",
  brand: "bg-brand-900 text-white",
};

/**
 * One full-bleed band plus the shared content container. Sections are labelled
 * by their own heading via `aria-labelledby="<id>-heading"`, which every
 * section component renders.
 */
export default function Section({
  id,
  variant = "paper",
  children,
  className,
  bare = false,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={clsx("scroll-mt-20", VARIANT_CLASSES[variant], className)}
    >
      <div
        className={clsx(
          "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
          !bare && "py-16 sm:py-20 lg:py-28",
        )}
      >
        {children}
      </div>
    </section>
  );
}
