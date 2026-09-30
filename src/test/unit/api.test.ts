import { describe, it, expect, vi, beforeEach } from "vitest";
import { ApiClientError } from "@/lib/api/client";

describe("ApiClientError", () => {
  it("creates error with message and status", () => {
    const error = new ApiClientError("Not found", 404);
    expect(error.message).toBe("Not found");
    expect(error.status).toBe(404);
    expect(error.name).toBe("ApiClientError");
  });

  it("is instance of Error", () => {
    const error = new ApiClientError("Server error", 500);
    expect(error).toBeInstanceOf(Error);
  });
});

describe("api client integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("handles network errors properly", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network failed")));

    const { api } = await import("@/lib/api/client");
    
    try {
      await api.get("/test");
      expect.fail("Should have thrown");
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
    }
  });

  it("handles 401 unauthorized errors", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ message: "Unauthorized" }),
    }));

    const { api, ApiClientError } = await import("@/lib/api/client");
    
    try {
      await api.get("/protected");
      expect.fail("Should have thrown");
    } catch (error) {
      expect(error).toBeInstanceOf(ApiClientError);
      if (error instanceof ApiClientError) {
        expect(error.status).toBe(401);
      }
    }
  });

  it("handles POST requests correctly", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ id: "123", name: "Test" }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const { api } = await import("@/lib/api/client");
    const result = await api.post("/users", { name: "Test" });

    expect(result).toEqual({ id: "123", name: "Test" });
    expect(fetchMock.mock.calls[0][1].method).toBe("POST");
    expect(fetchMock.mock.calls[0][1].body).toBe(JSON.stringify({ name: "Test" }));
  });

  it("handles DELETE requests correctly", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 204,
      json: () => Promise.resolve(null),
    });
    vi.stubGlobal("fetch", fetchMock);

    const { api } = await import("@/lib/api/client");
    await api.delete("/resource/1");

    expect(fetchMock.mock.calls[0][1].method).toBe("DELETE");
  });

  it("handles PUT requests correctly", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ id: "1", updated: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const { api } = await import("@/lib/api/client");
    const result = await api.put("/resource/1", { updated: true });

    expect(result).toEqual({ id: "1", updated: true });
    expect(fetchMock.mock.calls[0][1].method).toBe("PUT");
  });
});
