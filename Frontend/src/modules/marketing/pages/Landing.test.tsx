import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Landing from "./Landing";
import { renderWithProviders } from "../../../test/renderWithProviders";
import { CASE_TYPES, FAQ, FOOTER, HERO } from "../data/content";

// RouterProvider mounts asynchronously, so nothing is in the DOM on the first
// synchronous tick. Await the h1 once, then query the rest synchronously.
async function renderLanding() {
  renderWithProviders(<Landing />);
  await screen.findByRole("heading", { level: 1 });
}

describe("Landing", () => {
  it("leads with a single h1 carrying the hero headline", async () => {
    await renderLanding();

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(HERO.headline);
    expect(headings[0]).toHaveTextContent(HERO.headlineAccent);
  });

  it("explains the scope boundary instead of hiding it", async () => {
    await renderLanding();

    expect(screen.getByText("What LawFlow does not do")).toBeInTheDocument();
    expect(screen.getByText(/does not hold hearings online/i)).toBeInTheDocument();
  });

  it("routes both primary calls to action into the auth flow", async () => {
    await renderLanding();

    const links = screen.getAllByRole("link");
    const registerLinks = links.filter(
      (link) => link.getAttribute("href") === "/register",
    );
    const loginLinks = links.filter(
      (link) => link.getAttribute("href") === "/login",
    );

    expect(registerLinks.length).toBeGreaterThan(0);
    expect(loginLinks.length).toBeGreaterThan(0);
  });

  it("lists all ten supported case types", async () => {
    await renderLanding();

    const section = document.getElementById("case-types");
    expect(section).not.toBeNull();

    for (const caseType of [...CASE_TYPES.civil, ...CASE_TYPES.family]) {
      expect(
        within(section as HTMLElement).getByText(caseType.name),
      ).toBeInTheDocument();
    }
  });

  it("renders every FAQ question as a toggle button", async () => {
    await renderLanding();

    for (const item of FAQ.items) {
      expect(screen.getByRole("button", { name: item.q })).toBeInTheDocument();
    }
  });

  it("opens one FAQ answer at a time", async () => {
    const user = userEvent.setup();
    await renderLanding();

    const first = screen.getByRole("button", { name: FAQ.items[0].q });
    const second = screen.getByRole("button", { name: FAQ.items[1].q });

    // The first panel starts open so the pattern is visible without a click.
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "false");

    await user.click(second);

    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");

    // Clicking the open one closes it again.
    await user.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });

  it("switches the role panel when another tab is selected", async () => {
    const user = userEvent.setup();
    await renderLanding();

    expect(screen.getByRole("tab", { name: "For clients" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      screen.getByRole("heading", { name: /know exactly where your case stands/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "For advocates" }));

    expect(screen.getByRole("tab", { name: "For advocates" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      screen.getByRole("heading", {
        name: /draft, sign and submit without leaving your desk/i,
      }),
    ).toBeInTheDocument();
  });

  it("opens the mobile menu with the correct aria wiring", async () => {
    const user = userEvent.setup();
    await renderLanding();

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", "marketing-mobile-menu");

    await user.click(toggle);

    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(document.getElementById("marketing-mobile-menu")).toBeInTheDocument();
  });

  it("no longer claims a government affiliation", async () => {
    await renderLanding();

    expect(screen.queryByText(/government of pakistan/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/not affiliated with, or endorsed by, any government/i),
    ).toBeInTheDocument();
  });

  it("clears a leftover section hash so a reload opens at the top", async () => {
    // Reproduces the reported bug: clicking "FAQ" left #faq in the URL, so every
    // later reload re-scrolled the visitor into the middle of the page.
    window.history.replaceState(null, "", "/#faq");
    expect(window.location.hash).toBe("#faq");

    await renderLanding();

    expect(window.location.hash).toBe("");
  });

  it("shows only LawFlow and the support address in the footer", async () => {
    await renderLanding();

    expect(screen.getByText(/© 2026 LawFlow/)).toBeInTheDocument();
    expect(screen.queryByText(/final year project/i)).not.toBeInTheDocument();

    const mailtoLinks = screen
      .getAllByRole("link")
      .filter(
        (link) =>
          link.getAttribute("href") === `mailto:${FOOTER.contactEmail}`,
      );
    expect(mailtoLinks.length).toBeGreaterThan(0);
  });
});
