import { handleUnauthorized } from "./session";

beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("token", "current-token");
    localStorage.setItem("user", "user");
});

test("clears the current session after an authenticated 401", () => {
    const redirect = jest.fn();
    handleUnauthorized(401, "Bearer current-token", redirect);
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
    expect(redirect).toHaveBeenCalledTimes(1);
});

test("does not clear the session for public errors, 403s, or stale requests", () => {
    const redirect = jest.fn();
    handleUnauthorized(401, undefined, redirect);
    handleUnauthorized(403, "Bearer current-token", redirect);
    handleUnauthorized(401, "Bearer old-token", redirect);
    expect(localStorage.getItem("token")).toBe("current-token");
    expect(redirect).not.toHaveBeenCalled();
});
