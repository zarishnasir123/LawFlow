// Full-page navigation, isolated here so it can be mocked in tests (jsdom does
// not implement window.location.assign as an observable navigation). The axios
// interceptor calls this to bounce a user to /login when a token refresh fails.
export function hardRedirect(path: string): void {
  if (typeof window !== "undefined") {
    window.location.assign(path);
  }
}
