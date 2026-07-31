import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import ChangePasswordModal from "./ChangePasswordModal";
import { renderWithProviders } from "../../../../test/renderWithProviders";
import { server } from "../../../../test/msw/server";
import { api } from "../../../../test/msw/handlers";

function meAs(authProvider: "local" | "google") {
  server.use(
    http.get(api("/auth/me"), () =>
      HttpResponse.json({
        user: { id: "c1", email: "user@gmail.com", role: "client", authProvider },
      })
    )
  );
}

const current = () => screen.getByPlaceholderText("Enter your current password");
const next = () => screen.getByPlaceholderText("Enter new password");
const confirm = () => screen.getByPlaceholderText("Confirm new password");
const submitBtn = () => screen.getByRole("button", { name: "Change Password" });

function open() {
  return renderWithProviders(<ChangePasswordModal isOpen onClose={vi.fn()} />);
}

describe("ChangePasswordModal (client)", () => {
  it("shows the password form for a local-password user", async () => {
    meAs("local");
    open();
    expect(await screen.findByPlaceholderText("Enter your current password")).toBeInTheDocument();
    expect(next()).toBeInTheDocument();
    expect(confirm()).toBeInTheDocument();
  });

  it("shows the Google-managed notice and NO form for a Google user", async () => {
    meAs("google");
    open();
    expect(await screen.findByText(/managed by your Google account/i)).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("Enter new password")).toBeNull();
    expect(screen.getByText(/Open Google Account Security/i)).toBeInTheDocument();
  });

  it("rejects a mismatched confirmation", async () => {
    meAs("local");
    const user = userEvent.setup();
    open();
    await screen.findByPlaceholderText("Enter your current password");
    await user.type(current(), "OldPass1!");
    await user.type(next(), "NewPass1!");
    await user.type(confirm(), "Different1!");
    await user.click(submitBtn());
    expect(await screen.findByText("New passwords do not match")).toBeInTheDocument();
  });

  it("enforces the password strength rule", async () => {
    meAs("local");
    const user = userEvent.setup();
    open();
    await screen.findByPlaceholderText("Enter your current password");
    await user.type(current(), "OldPass1!");
    await user.type(next(), "weakpass");
    await user.type(confirm(), "weakpass");
    await user.click(submitBtn());
    expect(
      await screen.findByText(/at least 8 characters and include one number/i)
    ).toBeInTheDocument();
  });

  it("refuses a new password identical to the current one", async () => {
    meAs("local");
    const user = userEvent.setup();
    open();
    await screen.findByPlaceholderText("Enter your current password");
    await user.type(current(), "SamePass1!");
    await user.type(next(), "SamePass1!");
    await user.type(confirm(), "SamePass1!");
    await user.click(submitBtn());
    expect(
      await screen.findByText(/must be different from your current password/i)
    ).toBeInTheDocument();
  });

  it("submits a valid change and closes the modal", async () => {
    meAs("local");
    let body: Record<string, unknown> | null = null;
    server.use(
      http.post(api("/auth/change-password"), async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({ message: "Password updated" });
      })
    );
    const onClose = vi.fn();
    const user = userEvent.setup();
    renderWithProviders(<ChangePasswordModal isOpen onClose={onClose} />);
    await screen.findByPlaceholderText("Enter your current password");

    await user.type(current(), "OldPass1!");
    await user.type(next(), "NewPass1!");
    await user.type(confirm(), "NewPass1!");
    await user.click(submitBtn());

    await waitFor(() => expect(body).not.toBeNull());
    expect(body).toMatchObject({
      currentPassword: "OldPass1!",
      newPassword: "NewPass1!",
      confirmPassword: "NewPass1!",
    });
    await waitFor(() => expect(onClose).toHaveBeenCalled());
  });
});
