import { Heart, Scale } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ParallaxBackdrop from "./ParallaxBackdrop";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { CASE_TYPES, MARKETING_BACKDROPS } from "../data/content";
import { useParallax } from "../../../shared/hooks/useParallax";

interface CaseColumnProps {
  icon: LucideIcon;
  title: string;
  items: readonly { readonly name: string; readonly law: string }[];
  startDelay: number;
  variant: "left" | "right";
}

function CaseColumn({
  icon: Icon,
  title,
  items,
  startDelay,
  variant,
}: CaseColumnProps) {
  return (
    <div>
      <Reveal delay={startDelay} variant={variant}>
        <h3 className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] text-seal-300 uppercase">
          <Icon className="h-4 w-4" aria-hidden="true" />
          {title}
        </h3>
      </Reveal>

      <ul className="mt-5 space-y-2.5">
        {items.map((item, index) => (
          <Reveal
            key={item.name}
            variant={variant}
            delay={startDelay + (index + 1) * 80}
          >
            <li className="group rounded-xl border border-white/10 bg-white/[0.06] p-4 transition-all duration-300 hover:translate-x-1 hover:border-seal-300/40 hover:bg-white/10">
              <p className="text-sm font-semibold text-white transition-colors group-hover:text-seal-300">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-brand-200">{item.law}</p>
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export default function CaseTypes() {
  const sealRef = useParallax<SVGSVGElement>(0.14);

  return (
    <Section id="case-types" variant="brand" className="relative isolate overflow-hidden">
      <ParallaxBackdrop {...MARKETING_BACKDROPS.caseTypes} />

      {/* Seal watermark, the same device used in the hero. */}
      <Scale
        ref={sealRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 -z-10 hidden h-[36rem] w-[36rem] text-white/[0.03] lg:block"
      />

      <SectionHeading
        id="case-types"
        eyebrow={CASE_TYPES.eyebrow}
        heading={CASE_TYPES.heading}
        lede={CASE_TYPES.lede}
        onBrand
      />

      <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-8">
        <CaseColumn
          icon={Scale}
          title="Civil"
          items={CASE_TYPES.civil}
          startDelay={0}
          variant="left"
        />
        <CaseColumn
          icon={Heart}
          title="Family"
          items={CASE_TYPES.family}
          startDelay={60}
          variant="right"
        />
      </div>

      <Reveal delay={200}>
        <p className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-brand-200">
          {CASE_TYPES.footnote}
        </p>
      </Reveal>
    </Section>
  );
}
