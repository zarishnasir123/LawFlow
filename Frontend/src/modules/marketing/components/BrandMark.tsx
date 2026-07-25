import clsx from "clsx";
import { Scale } from "lucide-react";

interface BrandMarkProps {
  /** Inverted treatment for use inside the deep green bands. */
  onBrand?: boolean;
  className?: string;
}

/** The scales tile + wordmark lockup, shared by the nav and the footer. */
export default function BrandMark({ onBrand = false, className }: BrandMarkProps) {
  return (
    <span className={clsx("flex items-center gap-2.5", className)}>
      <span
        className={clsx(
          "grid h-9 w-9 place-items-center rounded-lg",
          onBrand ? "bg-white/10 ring-1 ring-white/20" : "bg-brand-900",
        )}
      >
        <Scale aria-hidden="true" className="h-5 w-5 text-white" />
      </span>
      <span
        className={clsx(
          "font-display text-xl font-semibold tracking-tight",
          onBrand ? "text-white" : "text-brand-900",
        )}
      >
        LawFlow
      </span>
    </span>
  );
}
