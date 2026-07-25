import clsx from "clsx";
import { useParallax } from "../../../shared/hooks/useParallax";

interface ParallaxBackdropProps {
  /** Path under /public, e.g. "/marketing/hero-backdrop.webp". */
  src: string;
  /** 0 = static, 0.2 = pronounced drift. */
  speed?: number;
  /** Image opacity. Kept low so text contrast never depends on the artwork. */
  opacity?: number;
  /** Extra classes for positioning, e.g. object position or gradient masks. */
  className?: string;
}

/**
 * A decorative image layer that drifts slower than the page scroll.
 *
 * Rendered as a CSS background rather than an <img> so a missing file degrades
 * to nothing at all — sections stay intact before the artwork is dropped in.
 * The layer is oversized (top/bottom -12%) so the drift never exposes an edge,
 * and always sits behind content in an overflow-hidden parent.
 */
export default function ParallaxBackdrop({
  src,
  speed = 0.12,
  opacity = 0.16,
  className,
}: ParallaxBackdropProps) {
  const ref = useParallax<HTMLDivElement>(speed);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        ref={ref}
        className={clsx("absolute -top-[12%] -bottom-[12%] left-0 w-full", className)}
        style={{
          backgroundImage: `url("${src}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity,
        }}
      />
    </div>
  );
}
