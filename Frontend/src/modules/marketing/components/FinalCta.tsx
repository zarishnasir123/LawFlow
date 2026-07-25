import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import ParallaxBackdrop from "./ParallaxBackdrop";
import Reveal from "./Reveal";
import Section from "./Section";
import { FINAL_CTA, MARKETING_BACKDROPS } from "../data/content";
import { BUTTON_ON_BRAND } from "../utils/styles";

export default function FinalCta() {
  return (
    <Section
      id="get-started"
      variant="brand"
      className="relative isolate overflow-hidden"
    >
      <ParallaxBackdrop {...MARKETING_BACKDROPS.finalCta} />

      <Reveal variant="blur" className="mx-auto max-w-2xl text-center">
        <h2
          id="get-started-heading"
          className="font-display text-3xl leading-tight font-semibold text-balance text-white sm:text-4xl"
        >
          {FINAL_CTA.heading}
        </h2>
        <p className="mt-4 text-base text-brand-100 sm:text-lg">{FINAL_CTA.lede}</p>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
        {FINAL_CTA.doors.map((door, index) => {
          const Icon = door.icon;
          return (
            <Reveal
              key={door.title}
              variant={index === 0 ? "left" : "right"}
              delay={index * 100}
              className="h-full"
            >
              <div className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/[0.06] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <h3 className="font-display mt-5 text-xl font-semibold text-white">
                  {door.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-100">
                  {door.body}
                </p>

                <Link to="/register" className={`${BUTTON_ON_BRAND} group mt-6 w-full`}>
                  {door.cta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={220}>
        <p className="mt-10 text-center text-sm text-brand-200">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-white underline underline-offset-4 transition hover:text-seal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
          >
            Log in
          </Link>
        </p>
      </Reveal>
    </Section>
  );
}
