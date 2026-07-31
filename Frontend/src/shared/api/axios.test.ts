import { describe, it, expect, beforeEach, vi } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "../../test/msw/server";
import { api } from "../../test/msw/handlers";

// The interceptor calls hardRedirect on a failed refresh — mock it so the
// "bounce to /login" is observable (jsdom can't perform a real navigation).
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

const USER: StoredAuthUser = { id: "u1", email: "a@b.com", role: "client" };

beforeEach(() => {
  clearStoredAuth();
  localStorage.clear();
  sessionStorage.clear();
  setInMemoryAccessToken(null);
  vi.mocked(hardRedirect).mockClear();
});

describe("apiClient request interceptor", () => {
  it("attaches the in-memory access token as a Bearer header", async () => {
    setInMemoryAccessToken("tok-1");
    let seen: string | null = null;
    server.use(
      http.get(api("/ping"), ({ request }) => {
        seen = request.headers.get("Authorization");
        return HttpResponse.json({ ok: true });
      })
    );

    await apiClient.get("/ping");
    expect(seen).toBe("Bearer tok-1");
  });

  it("sends no Authorization header when there is no token", async () => {
    let seen: string | null = "unset";
    server.use(
      http.get(api("/ping"), ({ request }) => {
        seen = request.headers.get("Authorization");
        return HttpResponse.json({ ok: true });
      })
    );
    await apiClient.get("/ping");
    expect(seen).toBeNull();
  });
});

describe("apiClient response interceptor — token refresh", () => {
  it("refreshes on a 401 then retries the request with the new token", async () => {
    saveStoredAuthUser(USER, false, "old-tok");

    let protectedCalls = 0;
    let retryAuth: string | null = null;
    server.use(
      http.get(api("/protected"), ({ request }) => {
        protectedCalls += 1;
        if (protectedCalls === 1) return new HttpResponse(null, { status: 401 });
        retryAuth = request.headers.get("Authorization");
        return HttpResponse.json({ data: "secret" });
      }),
      http.post(api("/auth/refresh"), () => HttpResponse.json({ accessToken: "new-tok" }))
    );

    const res = await apiClient.get("/protected");
    expect(res.status).toBe(200);
    expect(retryAuth).toBe("Bearer new-tok"); // retry carried the refreshed token
    expect(getInMemoryAccessToken()).toBe("new-tok");
  });

  it("refreshes only ONCE for several requests that 401 at the same time", async () => {
    saveStoredAuthUser(USER, false, "old-tok");

    let refreshCalls = 0;
    const first: Record<string, number> = {};
    const guard = (key: string) => {
      first[key] = (first[key] ?? 0) + 1;
      return first[key] === 1;
    };
    server.use(
      http.get(api("/a"), () =>
        guard("a") ? new HttpResponse(null, { status: 401 }) : HttpResponse.json({ ok: "a" })
      ),
      http.get(api("/b"), () =>
        guard("b") ? new HttpResponse(null, { status: 401 }) : HttpResponse.json({ ok: "b" })
      ),
      http.post(api("/auth/refresh"), () => {
        refreshCalls += 1;
        return HttpResponse.json({ accessToken: "new-tok" });
      })
    );

    const [ra, rb] = await Promise.all([apiClient.get("/a"), apiClient.get("/b")]);
    expect(ra.status).toBe(200);
    expect(rb.status).toBe(200);
    expect(refreshCalls).toBe(1); // the in-flight refresh was shared
  });

  it("clears auth and bounces to /login when the refresh itself fails", async () => {
    saveStoredAuthUser(USER, false, "old-tok");
    server.use(
      http.get(api("/protected"), () => new HttpResponse(null, { status: 401 })),
      http.post(api("/auth/refresh"), () => new HttpResponse(null, { status: 401 }))
    );

    await expect(apiClient.get("/protected")).rejects.toBeTruthy();
    expect(vi.mocked(hardRedirect)).toHaveBeenCalledWith("/login");
    expect(getStoredAuthUser()).toBeNull();
    expect(getInMemoryAccessToken()).toBeNull();
  });

  it("does NOT refresh when there is no stored user (nothing to refresh against)", async () => {
    // No saveStoredAuthUser — anonymous.
    let refreshCalls = 0;
    server.use(
      http.get(api("/protected"), () => new HttpResponse(null, { status: 401 })),
      http.post(api("/auth/refresh"), () => {
        refreshCalls += 1;
        return HttpResponse.json({ accessToken: "x" });
      })
    );

    await expect(apiClient.get("/protected")).rejects.toBeTruthy();
    expect(refreshCalls).toBe(0);
    expect(vi.mocked(hardRedirect)).not.toHaveBeenCalled();
  });

  it("does NOT refresh on auth paths like /auth/login", async () => {
    saveStoredAuthUser(USER, false, "old-tok");
    let refreshCalls = 0;
    server.use(
      http.post(api("/auth/login"), () => new HttpResponse(null, { status: 401 })),
      http.post(api("/auth/refresh"), () => {
        refreshCalls += 1;
        return HttpResponse.json({ accessToken: "x" });
      })
    );

    await expect(apiClient.post("/auth/login", {})).rejects.toBeTruthy();
    expect(refreshCalls).toBe(0);
  });

  it("does not loop: a retried request that 401s again is rejected after one refresh", async () => {
    saveStoredAuthUser(USER, false, "old-tok");
    let refreshCalls = 0;
    server.use(
      http.get(api("/protected"), () => new HttpResponse(null, { status: 401 })), // always 401
      http.post(api("/auth/refresh"), () => {
        refreshCalls += 1;
        return HttpResponse.json({ accessToken: "new-tok" });
      })
    );

    await expect(apiClient.get("/protected")).rejects.toBeTruthy();
    expect(refreshCalls).toBe(1); // exactly one refresh, no infinite loop
  });

  it("passes non-401 errors straight through", async () => {
    saveStoredAuthUser(USER, false, "old-tok");
    let refreshCalls = 0;
    server.use(
      http.get(api("/boom"), () => new HttpResponse(null, { status: 500 })),
      http.post(api("/auth/refresh"), () => {
        refreshCalls += 1;
        return HttpResponse.json({ accessToken: "x" });
      })
    );

    await expect(apiClient.get("/boom")).rejects.toMatchObject({
      response: { status: 500 },
    });
    expect(refreshCalls).toBe(0);
  });
});
