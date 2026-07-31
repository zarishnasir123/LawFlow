import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi } from "vitest";
import { screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import ManageHolidays from "./ManageHolidays";
import { renderWithProviders } from "../../../test/renderWithProviders";
import { server } from "../../../test/msw/server";
import { api } from "../../../test/msw/handlers";

function seedHolidays(holidays: Array<{ id: string; date: string; reason: string }> = []) {
  server.use(http.get(api("/hearings/holidays"), () => HttpResponse.json({ holidays })));
}

const dateInput = () => document.querySelector('input[type="date"]') as HTMLInputElement;
const reasonInput = () => screen.getByPlaceholderText(/Independence Day/i);
const addBtn = () => screen.getByRole("button", { name: /Register Holiday/i });

describe("ManageHolidays", () => {
  it("lists the existing holidays", async () => {
    seedHolidays([{ id: "h1", date: "2027-03-23", reason: "Pakistan Day" }]);
    renderWithProviders(<ManageHolidays />);
    expect(await screen.findByText("Pakistan Day")).toBeInTheDocument();
  });

  it("adds a holiday with the chosen date and reason", async () => {
    seedHolidays([]);
    let body: Record<string, unknown> | null = null;
    server.use(
      http.post(api("/hearings/holidays"), async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({ holiday: { id: "h9", date: "2027-08-14", reason: "Independence Day" } });
      })
    );

    const user = userEvent.setup();
    renderWithProviders(<ManageHolidays />);
    await waitFor(() => expect(addBtn()).toBeInTheDocument());

    fireEvent.change(dateInput(), { target: { value: "2027-08-14" } });
    await user.type(reasonInput(), "Independence Day");
    await user.click(addBtn());

    await waitFor(() => expect(body).not.toBeNull());
    expect(body).toEqual({ date: "2027-08-14", reason: "Independence Day" });
  });

  it("rejects a whitespace-only reason (passes native required, fails the app check)", async () => {
    // Both inputs are natively `required`, so the app's own message only shows
    // for a value that satisfies the browser but not the app — e.g. spaces.
    seedHolidays([]);
    let posted = false;
    server.use(
      http.post(api("/hearings/holidays"), () => {
        posted = true;
        return HttpResponse.json({ holiday: { id: "x", date: "", reason: "" } });
      })
    );
    const user = userEvent.setup();
    renderWithProviders(<ManageHolidays />);
    await waitFor(() => expect(addBtn()).toBeInTheDocument());

    fireEvent.change(dateInput(), { target: { value: "2027-08-14" } });
    await user.type(reasonInput(), "   ");
    await user.click(addBtn());

    expect(await screen.findByText(/select a date and enter a reason/i)).toBeInTheDocument();
    expect(posted).toBe(false);
  });

  it("deletes a holiday after the confirm prompt", async () => {
    // Delete is guarded by window.confirm — approve it for this test.
    vi.spyOn(window, "confirm").mockReturnValue(true);
    seedHolidays([{ id: "h1", date: "2027-03-23", reason: "Pakistan Day" }]);
    let deletedId: string | null = null;
    server.use(
      http.delete(api("/hearings/holidays/:id"), ({ params }) => {
        deletedId = params.id as string;
        return HttpResponse.json({ message: "deleted", id: params.id });
      })
    );

    const user = userEvent.setup();
    renderWithProviders(<ManageHolidays />);
    await screen.findByText("Pakistan Day");

    await user.click(screen.getByTitle("Delete Holiday"));
    await waitFor(() => expect(deletedId).toBe("h1"));
  });
});
