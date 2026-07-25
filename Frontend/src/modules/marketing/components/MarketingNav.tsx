import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import BrandMark from "./BrandMark";
import { NAV_LINKS } from "../data/content";
import { BUTTON_PRIMARY, FOCUS_RING } from "../utils/styles";
import { scrollToSection } from "../utils/scrollToSection";

export default function MarketingNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-colors duration-300",
        isScrolled
          ? "border-b border-brand-100 bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent bg-paper/70 backdrop-blur-sm",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link to="/" aria-label="LawFlow home" className={FOCUS_RING}>
          <BrandMark />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => scrollToSection(event, link.href)}
                className={clsx(
                  "text-sm font-medium text-gray-600 transition hover:text-brand-900",
                  FOCUS_RING,
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className={clsx(
              "px-3 py-2 text-sm font-semibold text-brand-900 transition hover:text-brand-700",
              FOCUS_RING,
            )}
          >
            Log in
          </Link>
          <Link to="/register" className={clsx(BUTTON_PRIMARY, "px-5 py-2.5")}>
            Get started
          </Link>
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="marketing-mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className={clsx(
            "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-brand-200 text-brand-900 transition hover:bg-brand-50 md:hidden",
            FOCUS_RING,
          )}
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {isMenuOpen && (
        <div
          id="marketing-mobile-menu"
          className="border-t border-brand-100 bg-paper md:hidden"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      setIsMenuOpen(false);
                      scrollToSection(event, link.href);
                    }}
                    className={clsx(
                      "block py-3 text-base font-medium text-gray-700 transition hover:text-brand-900",
                      FOCUS_RING,
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-col gap-3 border-t border-brand-100 pt-4">
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className={clsx(
                  "rounded-xl border border-brand-200 px-5 py-3 text-center text-sm font-semibold text-brand-900 transition hover:bg-brand-50",
                  FOCUS_RING,
                )}
              >
                Log in
              </Link>
              <Link
                to="/register"
                onClick={() => setIsMenuOpen(false)}
                className={BUTTON_PRIMARY}
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
