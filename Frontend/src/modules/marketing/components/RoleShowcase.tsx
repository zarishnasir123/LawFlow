import { useState } from "react";
import { Link } from "@tanstack/react-router";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import RoleMock from "./RoleMock";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { ROLES } from "../data/content";
import { FOCUS_RING } from "../utils/styles";

export default function RoleShowcase() {
  const [activeId, setActiveId] = useState(ROLES.items[0].id);
  const active = ROLES.items.find((role) => role.id === activeId) ?? ROLES.items[0];

  return (
    <Section id="roles" variant="tint">
      <SectionHeading
        id="roles"
        eyebrow={ROLES.eyebrow}
        heading={ROLES.heading}
        lede={ROLES.lede}
      />

      <Reveal delay={80} className="mt-12">
        <div
          role="tablist"
          aria-label="Who LawFlow is for"
          className="scrollbar-hide mx-auto flex max-w-xl gap-1.5 overflow-x-auto rounded-2xl border border-brand-100 bg-white p-1.5"
        >
          {ROLES.items.map((role) => {
            const isActive = role.id === activeId;
            return (
              <button
                key={role.id}
                type="button"
                role="tab"
                id={`role-tab-${role.id}`}
                aria-selected={isActive}
                aria-controls={`role-panel-${role.id}`}
                onClick={() => setActiveId(role.id)}
                className={clsx(
                  "flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition",
                  FOCUS_RING,
                  isActive
                    ? "bg-brand-900 text-white shadow-sm"
                    : "text-gray-600 hover:bg-brand-50 hover:text-brand-900",
                )}
              >
                {role.tab}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div
        role="tabpanel"
        id={`role-panel-${active.id}`}
        aria-labelledby={`role-tab-${active.id}`}
        className="mt-12"
      >
        {/* Keyed so switching tabs replays the reveal instead of swapping flatly. */}
        <Reveal key={active.id}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="font-display text-2xl font-semibold text-brand-900 sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-3 text-base text-gray-600">{active.lede}</p>

              <ul className="mt-7 space-y-4">
                {active.bullets.map((bullet) => {
                  const Icon = bullet.icon;
                  return (
                    <li key={bullet.text} className="flex gap-3.5">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-brand-800 ring-1 ring-brand-100">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm leading-relaxed text-gray-700">
                        {bullet.text}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Registrars cannot self-register — their accounts are provisioned
                  by an administrator, so there is nothing to link them to. */}
              {active.id === "registrar" ? (
                <p className="mt-8 text-sm text-gray-500 italic">
                  Registrar accounts are created by an administrator, who emails
                  the credentials directly.
                </p>
              ) : (
                <Link
                  to="/register"
                  className={clsx(
                    "group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-900 transition hover:text-brand-700",
                    FOCUS_RING,
                  )}
                >
                  Get started as {active.id === "lawyer" ? "an advocate" : "a client"}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </div>

            <RoleMock role={active.id} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
