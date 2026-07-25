import clsx from "clsx";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  /** Must match the parent Section's id so aria-labelledby resolves. */
  id: string;
  eyebrow: string;
  heading: string;
  lede?: string;
  align?: "left" | "center";
  onBrand?: boolean;
}

export default function SectionHeading({
  id,
  eyebrow,
  heading,
  lede,
  align = "center",
  onBrand = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={clsx(
        align === "center" && "mx-auto max-w-3xl text-center",
        align === "left" && "max-w-3xl",
      )}
    >
      <p
        className={clsx(
          "flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase",
          align === "center" && "justify-center",
          onBrand ? "text-seal-300" : "text-seal-700",
        )}
      >
        <span
          aria-hidden="true"
          className={clsx(
            "h-px w-6",
            onBrand ? "bg-seal-300/60" : "bg-seal-500/50",
          )}
        />
        {eyebrow}
      </p>

      <h2
        id={`${id}-heading`}
        className={clsx(
          "font-display mt-4 text-3xl leading-[1.15] font-semibold text-balance sm:text-4xl lg:text-[2.75rem]",
          onBrand ? "text-white" : "text-brand-900",
        )}
      >
        {heading}
      </h2>

      {lede && (
        <p
          className={clsx(
            "mt-4 text-base leading-relaxed text-pretty sm:text-lg",
            onBrand ? "text-brand-100" : "text-gray-600",
          )}
        >
          {lede}
        </p>
      )}
    </Reveal>
  );
}
