import { Link } from "@tanstack/react-router";
import clsx from "clsx";
import { ArrowRight, Check, Scale } from "lucide-react";
import ParallaxBackdrop from "./ParallaxBackdrop";
import { HERO, MARKETING_BACKDROPS } from "../data/content";
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from "../utils/styles";
import { scrollToSection } from "../utils/scrollToSection";
import { useParallax } from "../../../shared/hooks/useParallax";

export default function Hero() {
  const sealRef = useParallax<SVGSVGElement>(0.08);

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-grain relative isolate overflow-hidden bg-paper"
    >
      <ParallaxBackdrop
        {...MARKETING_BACKDROPS.hero}
        className="[mask-image:linear-gradient(to_bottom,black,black_72%,transparent)]"
      />

      {/* Colour washes + seal watermark. Both drift; neither carries meaning. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-brand-200/30 blur-3xl" />
        <div className="animate-float-alt absolute -bottom-52 right-1/4 h-[28rem] w-[28rem] rounded-full bg-seal-300/20 blur-3xl" />
        <Scale
          ref={sealRef}
          className="absolute -top-24 left-1/2 hidden h-[42rem] w-[42rem] -translate-x-1/2 text-brand-900/[0.03] lg:block"
        />
      </div>

      <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-seal-500/30 bg-white/70 px-4 py-1.5 text-xs font-semibold text-brand-800 backdrop-blur-sm">
          <Scale className="h-3.5 w-3.5 text-seal-700" aria-hidden="true" />
          {HERO.eyebrow}
        </p>

        <h1
          id="hero-heading"
          className="font-display mt-7 text-4xl leading-[1.04] font-semibold text-balance text-brand-900 sm:text-6xl lg:text-7xl"
        >
          <span className="animate-rise inline-block [animation-delay:120ms]">
            {HERO.headline}
          </span>{" "}
          <span className="animate-rise inline-block text-brand-600 [animation-delay:260ms]">
            {HERO.headlineAccent}
          </span>
        </h1>

        <p className="animate-rise mx-auto mt-7 max-w-2xl text-base leading-relaxed text-pretty text-gray-600 [animation-delay:400ms] sm:text-lg">
          {HERO.lede}
        </p>

        <div className="animate-rise mt-10 flex flex-col items-center justify-center gap-3 [animation-delay:520ms] sm:flex-row">
          <Link to="/register" className={clsx(BUTTON_PRIMARY, "group w-full sm:w-auto")}>
            {HERO.primaryCta}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <a
            href="#how-it-works"
            onClick={(event) => scrollToSection(event, "#how-it-works")}
            className={clsx(BUTTON_SECONDARY, "w-full sm:w-auto")}
          >
            {HERO.secondaryCta}
          </a>
        </div>

        <ul className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {HERO.proofPoints.map((point, index) => (
            <li
              key={point}
              className="animate-rise flex items-center gap-2 text-sm text-gray-600"
              // Each tick lands after the buttons, one shortly after the next.
              style={{ animationDelay: `${640 + index * 90}ms` }}
            >
              <Check className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
