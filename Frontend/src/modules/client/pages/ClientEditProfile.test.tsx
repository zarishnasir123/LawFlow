import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import ClientEditProfile from "./ClientEditProfile";
import { renderWithProviders } from "../../../test/renderWithProviders";
import { server } from "../../../test/msw/server";
import { api } from "../../../test/msw/handlers";

// A complete client the profile page can seed its form from.
const CLIENT = {
  id: "c1",
  firstName: "Zarish",
  lastName: "Nasir",
  email: "zarish@gmail.com",
  phone: "+92-300-1234567",
  cnic: "34104-1234567-1",
  role: "client",
  address: "House 5, Main Road",
  city: "Gujranwala",
  tehsil: "Wazirabad",
  createdAt: "2026-01-01T00:00:00.000Z",
  avatarUrl: null,
  emailVerified: true,
  accountStatus: "active",
  authProvider: "local",
  mustChangePassword: false,
  firstLoginCompleted: true,
};

function meHandler(user = CLIENT) {
  server.use(http.get(api("/auth/me"), () => HttpResponse.json({ user })));
}

// Capture the PATCH body; return the merged user so the cache update succeeds.
function capturePatch() {
  const captured: { body: Record<string, unknown> | null } = { body: null };
  server.use(
    http.patch(api("/auth/me"), async ({ request }) => {
      captured.body = (await request.json()) as Record<string, unknown>;
      return HttpResponse.json({ user: { ...CLIENT, ...captured.body } });
    })
  );
  return captured;
}

const saveBtn = () => screen.getByRole("button", { name: "Save Changes" });

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe("ClientEditProfile — buildPatch (only changed fields are sent)", () => {
  it("seeds the form from the current user", async () => {
    meHandler();
    renderWithProviders(<ClientEditProfile />);
    expect(await screen.findByDisplayValue("Zarish")).toBeInTheDocument();
    expect(screen.getByDisplayValue("zarish@gmail.com")).toBeInTheDocument();
  });

  it("sends ONLY the field the user changed", async () => {
    meHandler();
    const captured = capturePatch();
    const user = userEvent.setup();
    renderWithProviders(<ClientEditProfile />);

    const firstName = await screen.findByDisplayValue("Zarish");
    await user.clear(firstName);
    await user.type(firstName, "Zara");
    await user.click(saveBtn());

    await waitFor(() => expect(captured.body).not.toBeNull());
    // The whole diff is just { firstName: "Zara" } — nothing else travels.
    expect(captured.body).toEqual({ firstName: "Zara" });
  });

  it("sends only the changed city when just the city is edited", async () => {
    meHandler();
    const captured = capturePatch();
    const user = userEvent.setup();
    renderWithProviders(<ClientEditProfile />);

    const city = await screen.findByDisplayValue("Gujranwala");
    await user.clear(city);
    await user.type(city, "Kamoke");
    await user.click(saveBtn());

    await waitFor(() => expect(captured.body).not.toBeNull());
    expect(captured.body).toEqual({ city: "Kamoke" });
  });

  it("does not call the backend at all when nothing changed", async () => {
    meHandler();
    let patchCalled = false;
    server.use(
      http.patch(api("/auth/me"), () => {
        patchCalled = true;
        return HttpResponse.json({ user: CLIENT });
      })
    );
    const user = userEvent.setup();
    renderWithProviders(<ClientEditProfile />);

    await screen.findByDisplayValue("Zarish");
    await user.click(saveBtn());

    await new Promise((r) => setTimeout(r, 200));
    expect(patchCalled).toBe(false);
  });

  it("locks the CNIC field for a client who already has one", async () => {
    meHandler();
    renderWithProviders(<ClientEditProfile />);
    const cnic = (await screen.findByDisplayValue("34104-1234567-1")) as HTMLInputElement;
    expect(cnic).toBeDisabled();
  });
});
