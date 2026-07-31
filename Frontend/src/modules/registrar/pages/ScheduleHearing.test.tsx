import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";
import { screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import ScheduleHearing from "./ScheduleHearing";
import { renderRoute } from "../../../test/renderWithProviders";
import { server } from "../../../test/msw/server";
import { api } from "../../../test/msw/handlers";

const CASE_ID = "case-1";
const COURTROOM_ID = "cr-1";

// A weekday the auto-scheduler proposes (Mon 3 Aug 2026) and a Saturday.
const PROPOSED_WEEKDAY = "2026-08-03";
const A_SATURDAY = "2026-08-08";

function seedProposalAndCourtrooms(proposalOverrides = {}) {
  server.use(
    http.get(api(`/hearings/cases/${CASE_ID}/propose`), () =>
      HttpResponse.json({
        proposal: {
          needsManualScheduling: false,
          caseId: CASE_ID,
          caseTitle: "Khan vs Ahmed",
          courtroomId: COURTROOM_ID,
          courtroomName: "Court Room 1",
          hearingNumber: 1,
          hearingType: "First Appearance / Summons",
          hearingDate: PROPOSED_WEEKDAY,
          startTime: "09:00",
          endTime: "10:00",
          status: "proposed",
          ...proposalOverrides,
        },
      })
    ),
    http.get(api("/hearings/courtrooms"), () =>
      HttpResponse.json({
        courtrooms: [{ id: COURTROOM_ID, name: "Court Room 1", isActive: true }],
      })
    )
  );
}

function open() {
  return renderRoute(ScheduleHearing, {
    path: "/schedule-hearing/$caseId",
    params: { caseId: CASE_ID },
  });
}

const dateInput = () => document.querySelector('input[type="date"]') as HTMLInputElement;
const confirmBtn = () => screen.getByRole("button", { name: /Confirm & Schedule Hearing/i });

describe("ScheduleHearing", () => {
  it("pre-fills the form from the auto-scheduler proposal", async () => {
    seedProposalAndCourtrooms();
    open();
    await waitFor(() => expect(dateInput().value).toBe(PROPOSED_WEEKDAY));
  });

  it("warns when a weekend date is selected", async () => {
    seedProposalAndCourtrooms();
    open();
    await waitFor(() => expect(dateInput().value).toBe(PROPOSED_WEEKDAY));

    // The proposed weekday shows no warning...
    expect(screen.queryByText(/weekend/i)).toBeNull();

    // ...but picking a Saturday does.
    fireEvent.change(dateInput(), { target: { value: A_SATURDAY } });
    expect(await screen.findByText(/Selected date is a weekend/i)).toBeInTheDocument();
  });

  it("confirms the hearing with the chosen slot", async () => {
    seedProposalAndCourtrooms();
    let body: Record<string, unknown> | null = null;
    server.use(
      http.post(api(`/hearings/cases/${CASE_ID}/confirm`), async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({ hearing: { id: "h1", status: "scheduled" } });
      })
    );

    const user = userEvent.setup();
    open();
    await waitFor(() => expect(dateInput().value).toBe(PROPOSED_WEEKDAY));
    await user.click(confirmBtn());

    await waitFor(() => expect(body).not.toBeNull());
    expect(body).toMatchObject({
      date: PROPOSED_WEEKDAY,
      startTime: "09:00",
      courtroomId: COURTROOM_ID,
      hearingType: "First Appearance / Summons",
    });
    // Success view replaces the form.
    expect(await screen.findByText(/Hearing Scheduled/i)).toBeInTheDocument();
  });

  it("surfaces a double-booking error from the backend", async () => {
    seedProposalAndCourtrooms();
    server.use(
      http.post(api(`/hearings/cases/${CASE_ID}/confirm`), () =>
        HttpResponse.json({ message: "That courtroom slot is already booked." }, { status: 409 })
      )
    );
    const user = userEvent.setup();
    open();
    await waitFor(() => expect(dateInput().value).toBe(PROPOSED_WEEKDAY));
    await user.click(confirmBtn());

    expect(
      await screen.findByText("That courtroom slot is already booked.")
    ).toBeInTheDocument();
  });
});
