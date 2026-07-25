import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { TRUST } from "../data/content";
import { CARD, CARD_HOVER, ICON_TILE } from "../utils/styles";

export default function TrustSection() {
  return (
    <Section id="trust" variant="paper">
      <SectionHeading
        id="trust"
        eyebrow={TRUST.eyebrow}
        heading={TRUST.heading}
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.items.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal
              key={item.title}
              variant="scale"
              delay={index * 90}
              className="h-full"
            >
              <article className={`${CARD} ${CARD_HOVER} group h-full`}>
                <span
                  className={`${ICON_TILE} transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-900 group-hover:text-white`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-brand-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.body}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
