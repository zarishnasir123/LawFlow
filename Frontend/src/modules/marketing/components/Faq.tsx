import { useState } from "react";
import clsx from "clsx";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { FAQ } from "../data/content";

export default function Faq() {
  // Single-open accordion: exactly one light green panel at a time reads as
  // deliberate, where several open at once just looks like a patchwork.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" variant="tint">
      <SectionHeading id="faq" eyebrow={FAQ.eyebrow} heading={FAQ.heading} />

      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {FAQ.items.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;

          return (
            <Reveal key={item.q} delay={index * 60}>
              <div
                className={clsx(
                  "overflow-hidden rounded-2xl border transition-colors duration-300",
                  isOpen
                    ? "border-brand-300 bg-brand-100/80"
                    : "border-brand-100 bg-white hover:border-brand-200",
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900 focus-visible:ring-inset sm:px-6"
                  >
                    {item.q}
                    <Plus
                      aria-hidden="true"
                      className={clsx(
                        "h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300 motion-reduce:transition-none",
                        isOpen && "rotate-45",
                      )}
                    />
                  </button>
                </h3>

                {/* 0fr → 1fr animates to the content's natural height without
                    measuring it in JS, and degrades to an instant open under
                    reduced motion. */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={clsx(
                    "grid transition-all duration-500 ease-out motion-reduce:transition-none",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-gray-700 sm:px-6">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
