import { ArrowRight, Ban, Building2, Gavel, UserRound } from "lucide-react";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { WHAT_IS } from "../data/content";
import { CARD, ICON_TILE } from "../utils/styles";

const JOURNEY = [
  { icon: UserRound, label: "Client", note: "hires & signs" },
  { icon: Gavel, label: "Advocate", note: "drafts & submits" },
  { icon: Building2, label: "Registrar", note: "accepts & schedules" },
  { icon: Gavel, label: "Courtroom", note: "hearing in person" },
];

export default function WhatIsLawFlow() {
  return (
    <Section id="what-is" variant="paper">
      <SectionHeading
        id="what-is"
        eyebrow={WHAT_IS.eyebrow}
        heading={WHAT_IS.heading}
        lede={WHAT_IS.lede}
      />

      {/* The path a case takes, and where LawFlow stops. */}
      <div className="mt-14">
        <ol className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {JOURNEY.map((stop, index) => {
            const Icon = stop.icon;
            const isCourtroom = index === JOURNEY.length - 1;
            return (
              <Reveal
                key={stop.label}
                variant="scale"
                delay={index * 120}
                className="relative"
              >
                <div
                  className={
                    isCourtroom
                      ? "h-full rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-5 text-center"
                      : "h-full rounded-2xl border border-brand-100 bg-white p-5 text-center shadow-[0_1px_3px_rgba(16,24,40,0.06)]"
                  }
                >
                  <span
                    className={
                      isCourtroom
                        ? "mx-auto grid h-11 w-11 place-items-center rounded-xl bg-white text-gray-500 ring-1 ring-gray-200"
                        : "mx-auto grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-900 ring-1 ring-brand-100"
                    }
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p
                    className={
                      isCourtroom
                        ? "mt-3 text-sm font-semibold text-gray-600"
                        : "mt-3 text-sm font-semibold text-brand-900"
                    }
                  >
                    {stop.label}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">{stop.note}</p>
                  {isCourtroom && (
                    <p className="mt-2 text-[11px] font-semibold tracking-wide text-gray-400 uppercase">
                      Outside LawFlow
                    </p>
                  )}
                </div>

                {index < JOURNEY.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute top-1/2 -right-2 hidden h-4 w-4 -translate-y-1/2 text-brand-300 lg:block"
                  />
                )}
              </Reveal>
            );
          })}
        </ol>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {WHAT_IS.points.map((point, index) => {
          const Icon = point.icon;
          return (
            <Reveal
              key={point.title}
              variant="up"
              delay={index * 110}
              className="h-full"
            >
              <div className={`${CARD} group h-full transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-200/40`}>
                <span
                  className={`${ICON_TILE} transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-900 group-hover:text-white`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-brand-900">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {point.body}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Stating the limit plainly — the scope boundary is deliberate. */}
      <Reveal variant="blur" delay={120} className="mt-12">
        <div className="rounded-2xl border border-seal-500/25 bg-seal-100/40 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-seal-700 ring-1 ring-seal-500/25">
              <Ban className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-semibold text-brand-900">
              {WHAT_IS.boundaryTitle}
            </h3>
          </div>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
            {WHAT_IS.boundaryPoints.map((point) => (
              <li key={point} className="flex gap-2.5 text-sm text-gray-700">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-seal-500"
                />
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-seal-500/20 pt-4 text-sm text-gray-600 italic">
            {WHAT_IS.boundaryNote}
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
