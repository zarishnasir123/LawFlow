import clsx from "clsx";
import ParallaxBackdrop from "./ParallaxBackdrop";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { HOW_IT_WORKS, MARKETING_BACKDROPS } from "../data/content";
import { useRevealOnScroll } from "../../../shared/hooks/useRevealOnScroll";

export default function HowItWorks() {
  // The rail is its own observer so it starts drawing as the list arrives,
  // independently of each step's own reveal.
  const { ref: railRef, isVisible: isRailVisible } =
    useRevealOnScroll<HTMLDivElement>({ threshold: 0.05 });

  return (
    <Section
      id="how-it-works"
      variant="paper"
      className="relative isolate overflow-hidden"
    >
      {/* This section is tall, so the backdrop is a flat texture rather than a
          scene — `cover` would crop and zoom a 16:9 photograph beyond use here.
          Feathered top and bottom so it never crowds the body copy. */}
      <ParallaxBackdrop
        {...MARKETING_BACKDROPS.howItWorks}
        className="[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
      />

      <SectionHeading
        id="how-it-works"
        eyebrow={HOW_IT_WORKS.eyebrow}
        heading={HOW_IT_WORKS.heading}
        lede={HOW_IT_WORKS.lede}
      />

      <div ref={railRef} className="relative mt-14 sm:mt-16">
        {/* The flow: a static hairline with the brand line drawing down over it. */}
        <span
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-6 w-px bg-brand-100 sm:left-[30px]"
        />
        <span
          aria-hidden="true"
          className={clsx(
            "flow-line absolute top-6 bottom-6 left-6 w-px bg-gradient-to-b from-brand-500 via-brand-700 to-brand-900 sm:left-[30px]",
            isRailVisible && "flow-line-in",
          )}
        />

        <ol className="space-y-10 sm:space-y-12">
          {HOW_IT_WORKS.steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title}>
                <Reveal variant="left" delay={index * 110}>
                  <div className="group flex gap-5 sm:gap-7">
                    <span className="animate-node-pulse relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-brand-100 bg-white shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-transform duration-300 group-hover:scale-105 sm:h-[3.75rem] sm:w-[3.75rem]">
                      <Icon
                        className="h-5 w-5 text-brand-900 transition-transform duration-300 group-hover:scale-110 sm:h-6 sm:w-6"
                        aria-hidden="true"
                      />
                      <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-brand-900 text-[10px] font-bold text-white">
                        {index + 1}
                      </span>
                    </span>

                    <div className="min-w-0 flex-1 pt-1 sm:pt-2">
                      <h3 className="font-display text-lg font-semibold text-brand-900 transition-colors duration-300 group-hover:text-brand-600 sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
