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

function meHandler(user: Record<string, unknown> = CLIENT) {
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

// Google sign-up clients arrive with NO CNIC. The Edit Profile page lets them
// add it exactly once (the counterpart to the locked case above).
const GOOGLE_CLIENT = {
  ...CLIENT,
  id: "g1",
  email: "google.user@gmail.com",
  cnic: null,
  phone: null,
  authProvider: "google",
};

const cnicInput = () => document.getElementById("client-cnic") as HTMLInputElement;

describe("ClientEditProfile — Google user adds a CNIC (one-time set)", () => {
  it("shows an EDITABLE CNIC field when the client has none yet", async () => {
    meHandler(GOOGLE_CLIENT);
    renderWithProviders(<ClientEditProfile />);
    await screen.findByDisplayValue("google.user@gmail.com");
    expect(cnicInput()).toBeInTheDocument();
    expect(cnicInput()).toBeEnabled();
  });

  it("sends a valid Gujranwala CNIC in the profile update", async () => {
    meHandler(GOOGLE_CLIENT);
    const captured = capturePatch();
    const user = userEvent.setup();
    renderWithProviders(<ClientEditProfile />);
    await screen.findByDisplayValue("google.user@gmail.com");

    await user.type(cnicInput(), "3410412345671");
    await user.click(saveBtn());

    await waitFor(() => expect(captured.body).not.toBeNull());
    expect(captured.body).toEqual({ cnic: "34104-1234567-1" });
  });

  it("blocks a non-Gujranwala CNIC before any request", async () => {
    meHandler(GOOGLE_CLIENT);
    let patchCalled = false;
    server.use(
      http.patch(api("/auth/me"), () => {
        patchCalled = true;
        return HttpResponse.json({ user: GOOGLE_CLIENT });
      })
    );
    const user = userEvent.setup();
    renderWithProviders(<ClientEditProfile />);
    await screen.findByDisplayValue("google.user@gmail.com");

    await user.type(cnicInput(), "3520212345671"); // valid format, wrong region
    await user.click(saveBtn());

    expect(await screen.findByText(/only to Gujranwala residents/i)).toBeInTheDocument();
    await new Promise((r) => setTimeout(r, 150));
    expect(patchCalled).toBe(false);
  });

  it("blocks an incomplete CNIC before any request", async () => {
    meHandler(GOOGLE_CLIENT);
    let patchCalled = false;
    server.use(
      http.patch(api("/auth/me"), () => {
        patchCalled = true;
        return HttpResponse.json({ user: GOOGLE_CLIENT });
      })
    );
    const user = userEvent.setup();
    renderWithProviders(<ClientEditProfile />);
    await screen.findByDisplayValue("google.user@gmail.com");

    await user.type(cnicInput(), "34104"); // only 5 digits
    await user.click(saveBtn());

    expect(await screen.findByText(/full CNIC in the format/i)).toBeInTheDocument();
    expect(patchCalled).toBe(false);
  });
});
