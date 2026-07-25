import { Link } from "@tanstack/react-router";
import clsx from "clsx";
import BrandMark from "./BrandMark";
import { FOOTER } from "../data/content";
import { FOCUS_RING } from "../utils/styles";
import { scrollToSection } from "../utils/scrollToSection";

export default function MarketingFooter() {
  return (
    <footer className="border-t border-brand-100 bg-paper">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <BrandMark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-600">
              {FOOTER.tagline}
            </p>
          </div>

          {FOOTER.columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs font-semibold tracking-[0.14em] text-gray-500 uppercase">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => scrollToSection(event, link.href)}
                      className={clsx(
                        "text-sm text-gray-600 transition hover:text-brand-900",
                        FOCUS_RING,
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-gray-500 uppercase">
              Account
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  to="/login"
                  className={clsx(
                    "text-sm text-gray-600 transition hover:text-brand-900",
                    FOCUS_RING,
                  )}
                >
                  Log in
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className={clsx(
                    "text-sm text-gray-600 transition hover:text-brand-900",
                    FOCUS_RING,
                  )}
                >
                  Create an account
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${FOOTER.contactEmail}`}
                  className={clsx(
                    "text-sm text-gray-600 transition hover:text-brand-900",
                    FOCUS_RING,
                  )}
                >
                  {FOOTER.contactLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-brand-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-gray-500">
            {FOOTER.note}
          </p>
          <p className="text-xs text-gray-500">
            {FOOTER.copyright} ·{" "}
            <a
              href={`mailto:${FOOTER.contactEmail}`}
              className={clsx(
                "transition hover:text-brand-900",
                FOCUS_RING,
              )}
            >
              {FOOTER.contactEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
