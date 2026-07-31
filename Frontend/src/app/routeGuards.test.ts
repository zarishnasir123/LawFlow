import { describe, it, expect, beforeEach } from "vitest";
import { requireAuth, redirectIfAuthenticated } from "./routeGuards";
import { saveStoredAuthUser, clearStoredAuth } from "../modules/auth/utils/authStorage";
import type { LoginRole } from "../modules/auth/types";

// The guards throw a TanStack `redirect(...)` object. Run the guard and hand
// back the thrown redirect's target (or null if it didn't throw).
function runGuard(guard: () => void): string | null {
  try {
    guard();
    return null;
  } catch (thrown) {
    // TanStack's redirect() stores the target under `.options.to`.
    return (thrown as { options?: { to?: string } }).options?.to ?? "THREW_NON_REDIRECT";
  }
}

function login(role: LoginRole) {
  saveStoredAuthUser({ id: "u1", email: "a@b.com", role }, false, "tok");
}

beforeEach(() => {
  clearStoredAuth();
  localStorage.clear();
  sessionStorage.clear();
});

describe("requireAuth", () => {
  it("redirects an anonymous visitor to /login", () => {
    expect(runGuard(requireAuth())).toBe("/login");
  });

  it("lets a logged-in user through when no roles are required", () => {
    login("client");
    expect(runGuard(requireAuth())).toBeNull();
  });

  it("lets an allowed role through", () => {
    login("lawyer");
    expect(runGuard(requireAuth(["lawyer"]))).toBeNull();
  });

  it("bounces a wrong role to its own dashboard, not the protected page", () => {
    login("client");
    // A client hitting a lawyer-only route lands on the client dashboard.
    expect(runGuard(requireAuth(["lawyer"]))).toBe("/client-dashboard");
  });

  it("sends each role to its own home on a role mismatch", () => {
    login("registrar");
    expect(runGuard(requireAuth(["lawyer"]))).toBe("/registrar-dashboard");
  });
});

describe("redirectIfAuthenticated", () => {
  it("does nothing for an anonymous visitor (they may see /login)", () => {
    expect(runGuard(redirectIfAuthenticated())).toBeNull();
  });

  it("sends a logged-in client away from the auth pages to their dashboard", () => {
    login("client");
    expect(runGuard(redirectIfAuthenticated())).toBe("/client-dashboard");
  });

  it("sends a logged-in lawyer to the lawyer dashboard", () => {
    login("lawyer");
    expect(runGuard(redirectIfAuthenticated())).toBe("/Lawyer-dashboard");
  });
});
