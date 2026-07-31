import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { CommissionRateCard } from "./Finances";
import { renderWithProviders } from "../../../test/renderWithProviders";
import { server } from "../../../test/msw/server";
import { api } from "../../../test/msw/handlers";

function seedRate(commissionRate = 10) {
  server.use(
    http.get(api("/admin/commission-rate"), () =>
      HttpResponse.json({ commissionRate, updatedAt: "2026-01-01T00:00:00.000Z" })
    )
  );
}

const rateInput = () => screen.getByRole("spinbutton") as HTMLInputElement;
const saveBtn = () => screen.getByRole("button", { name: "Save" });

describe("CommissionRateCard", () => {
  it("shows the current rate from the backend", async () => {
    seedRate(10);
    renderWithProviders(<CommissionRateCard />);
    await waitFor(() => expect(rateInput().value).toBe("10"));
  });

  it("saves a valid new rate", async () => {
    seedRate(10);
    let body: Record<string, unknown> | null = null;
    server.use(
      http.put(api("/admin/commission-rate"), async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({ commissionRate: 12.5, updatedAt: "2026-02-01T00:00:00.000Z" });
      })
    );

    const user = userEvent.setup();
    renderWithProviders(<CommissionRateCard />);
    await waitFor(() => expect(rateInput().value).toBe("10"));
    await user.clear(rateInput());
    await user.type(rateInput(), "12.5");
    await user.click(saveBtn());

    await waitFor(() => expect(body).not.toBeNull());
    expect(body).toEqual({ commissionRate: 12.5 });
  });

  it("accepts the 0 and 100 boundaries", async () => {
    seedRate(10);
    const user = userEvent.setup();
    renderWithProviders(<CommissionRateCard />);
    await waitFor(() => expect(rateInput().value).toBe("10"));

    await user.clear(rateInput());
    await user.type(rateInput(), "0");
    expect(screen.queryByText(/between 0 and 100/i)).toBeNull();
    expect(saveBtn()).toBeEnabled();

    await user.clear(rateInput());
    await user.type(rateInput(), "100");
    expect(screen.queryByText(/between 0 and 100/i)).toBeNull();
    expect(saveBtn()).toBeEnabled();
  });

  it("rejects rates outside 0–100 and disables Save", async () => {
    seedRate(10);
    const user = userEvent.setup();
    renderWithProviders(<CommissionRateCard />);
    await waitFor(() => expect(rateInput().value).toBe("10"));

    await user.clear(rateInput());
    await user.type(rateInput(), "101");
    expect(await screen.findByText(/between 0 and 100/i)).toBeInTheDocument();
    expect(saveBtn()).toBeDisabled();

    await user.clear(rateInput());
    await user.type(rateInput(), "-5");
    expect(screen.getByText(/between 0 and 100/i)).toBeInTheDocument();
    expect(saveBtn()).toBeDisabled();
  });

  it("keeps Save disabled when the rate is unchanged", async () => {
    seedRate(10);
    renderWithProviders(<CommissionRateCard />);
    await waitFor(() => expect(rateInput().value).toBe("10"));
    expect(saveBtn()).toBeDisabled();
  });
});
