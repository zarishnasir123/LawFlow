import { describe, it, expect, beforeEach, vi } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "../../test/msw/server";
import { api } from "../../test/msw/handlers";

vi.mock("./navigation", () => ({ hardRedirect: vi.fn() }));

import { hardRedirect } from "./navigation";
import { apiClient } from "./axios";
import {
  saveStoredAuthUser,
  setInMemoryAccessToken,
  getInMemoryAccessToken,
  getStoredAuthUser,
  clearStoredAuth,
  type StoredAuthUser,
} from "../../modules/auth/utils/authStorage";

const ADMIN: StoredAuthUser = { id: "a1", email: "admin@lawflow.pk", role: "admin" };

beforeEach(() => {
  clearStoredAuth();
  localStorage.clear();
  sessionStorage.clear();
  setInMemoryAccessToken(null);
  vi.mocked(hardRedirect).mockClear();
});

describe("admin apiClient interceptor", () => {
  it("attaches the Bearer token", async () => {
    setInMemoryAccessToken("admin-tok");
    let seen: string | null = null;
    server.use(
      http.get(api("/ping"), ({ request }) => {
        seen = request.headers.get("Authorization");
        return HttpResponse.json({ ok: true });
      })
    );
    await apiClient.get("/ping");
    expect(seen).toBe("Bearer admin-tok");
  });

  it("refreshes on a 401 then retries with the new token", async () => {
    saveStoredAuthUser(ADMIN, false, "old");
    let calls = 0;
    let retryAuth: string | null = null;
    server.use(
      http.get(api("/admin/stuff"), ({ request }) => {
        calls += 1;
        if (calls === 1) return new HttpResponse(null, { status: 401 });
        retryAuth = request.headers.get("Authorization");
        return HttpResponse.json({ ok: true });
      }),
      http.post(api("/auth/refresh"), () => HttpResponse.json({ accessToken: "fresh" }))
    );

    const res = await apiClient.get("/admin/stuff");
    expect(res.status).toBe(200);
    expect(retryAuth).toBe("Bearer fresh");
    expect(getInMemoryAccessToken()).toBe("fresh");
  });

  it("clears auth and redirects to /login when refresh fails", async () => {
    saveStoredAuthUser(ADMIN, false, "old");
    server.use(
      http.get(api("/admin/stuff"), () => new HttpResponse(null, { status: 401 })),
      http.post(api("/auth/refresh"), () => new HttpResponse(null, { status: 401 }))
    );

    await expect(apiClient.get("/admin/stuff")).rejects.toBeTruthy();
    expect(vi.mocked(hardRedirect)).toHaveBeenCalledWith("/login");
    expect(getStoredAuthUser()).toBeNull();
  });

  it("passes non-401 errors through", async () => {
    saveStoredAuthUser(ADMIN, false, "old");
    let refreshCalls = 0;
    server.use(
      http.get(api("/admin/stuff"), () => new HttpResponse(null, { status: 500 })),
      http.post(api("/auth/refresh"), () => {
        refreshCalls += 1;
        return HttpResponse.json({ accessToken: "x" });
      })
    );
    await expect(apiClient.get("/admin/stuff")).rejects.toMatchObject({
      response: { status: 500 },
    });
    expect(refreshCalls).toBe(0);
  });
});
