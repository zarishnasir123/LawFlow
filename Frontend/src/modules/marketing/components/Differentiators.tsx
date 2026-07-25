import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { DIFFERENTIATORS } from "../data/content";
import { CARD, CARD_HOVER, ICON_TILE } from "../utils/styles";

export default function Differentiators() {
  return (
    <Section id="difference" variant="paper">
      <SectionHeading
        id="difference"
        eyebrow={DIFFERENTIATORS.eyebrow}
        heading={DIFFERENTIATORS.heading}
        lede={DIFFERENTIATORS.lede}
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {DIFFERENTIATORS.items.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal
              key={item.title}
              variant={index % 2 === 0 ? "left" : "right"}
              delay={(index % 2) * 90}
              className="h-full"
            >
              <article className={`${CARD} ${CARD_HOVER} group h-full p-7 sm:p-8`}>
                <span
                  className={`${ICON_TILE} transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-900 group-hover:text-white`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <h3 className="font-display mt-5 text-xl font-semibold text-brand-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {item.body}
                </p>

                <p className="mt-5 flex items-center gap-2 border-t border-brand-100 pt-4 text-xs font-semibold text-seal-700">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-seal-500"
                  />
                  {item.highlight}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
