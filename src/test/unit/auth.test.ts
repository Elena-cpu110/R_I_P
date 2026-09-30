import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  saveAuth,
  clearAuth,
  getStoredUser,
  getStoredToken,
} from "@/lib/api/auth";
import { User } from "@/types";

const mockUser: User = {
  id: "1",
  email: "test@example.com",
  name: "Test User",
};

describe("auth storage utilities", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("saveAuth stores token and user", () => {
    saveAuth("token-123", mockUser);
    expect(localStorage.getItem("token")).toBe("token-123");
    expect(JSON.parse(localStorage.getItem("user")!)).toEqual(mockUser);
  });

  it("clearAuth removes stored data", () => {
    saveAuth("token-123", mockUser);
    clearAuth();
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
  });

  it("getStoredUser returns parsed user", () => {
    saveAuth("token", mockUser);
    expect(getStoredUser()).toEqual(mockUser);
  });

  it("getStoredUser returns null when empty", () => {
    expect(getStoredUser()).toBeNull();
  });

  it("getStoredToken returns token", () => {
    saveAuth("my-token", mockUser);
    expect(getStoredToken()).toBe("my-token");
  });

  it("getStoredToken returns null when empty", () => {
    expect(getStoredToken()).toBeNull();
  });
});

describe("auth API", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("login calls API and returns response", async () => {
    const mockResponse = { user: mockUser, token: "token-1" };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    }));

    const { login } = await import("@/lib/api/auth");
    const result = await login({ email: "test@example.com", password: "123456" });
    expect(result).toEqual(mockResponse);
  });

  it("register calls API without confirmPassword", async () => {
    const mockResponse = { user: mockUser, token: "token-1" };
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });
    vi.stubGlobal("fetch", fetchMock);

    const { register } = await import("@/lib/api/auth");
    await register({
      name: "Test",
      email: "test@example.com",
      password: "123456",
      confirmPassword: "123456",
    });

    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.confirmPassword).toBeUndefined();
  });
});
