import { describe, it, expect, beforeEach, vi } from "vitest";
import { Template } from "@/types";

const mockTemplates: Template[] = [
  {
    id: "1",
    title: "Template 1",
    description: "Description 1",
    content: "Content 1 with enough chars here",
    category: "reasoning",
    tags: ["test"],
    isPublic: true,
    authorId: "1",
    authorName: "Author",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "2",
    title: "Template 2",
    description: "Description 2",
    content: "Content 2 with enough chars here",
    category: "other",
    tags: [],
    isPublic: false,
    authorId: "2",
    authorName: "Other",
    createdAt: "2026-01-02T00:00:00.000Z",
    updatedAt: "2026-01-02T00:00:00.000Z",
  },
];

describe("templates API", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.setItem("user", JSON.stringify({ id: "1", name: "Author", email: "a@b.c" }));
  });

  it("getTemplates fetches all templates", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockTemplates),
    }));

    const { getTemplates } = await import("@/lib/api/templates");
    const result = await getTemplates();
    expect(result).toHaveLength(2);
  });

  it("getPublicTemplates filters public only", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockTemplates),
    }));

    const { getPublicTemplates } = await import("@/lib/api/templates");
    const result = await getPublicTemplates();
    expect(result).toHaveLength(1);
    expect(result[0].isPublic).toBe(true);
  });

  it("getUserTemplates filters by authorId", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockTemplates),
    }));

    const { getUserTemplates } = await import("@/lib/api/templates");
    const result = await getUserTemplates("1");
    expect(result).toHaveLength(1);
    expect(result[0].authorId).toBe("1");
  });

  it("createTemplate sends correct payload", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockTemplates[0]),
    });
    vi.stubGlobal("fetch", fetchMock);

    const { createTemplate } = await import("@/lib/api/templates");
    await createTemplate({
      title: "New",
      description: "New template description here",
      content: "Prompt content with enough characters",
      category: "reasoning",
      tags: "a, b",
      isPublic: true,
    });

    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.tags).toEqual(["a", "b"]);
    expect(body.authorId).toBe("1");
  });

  it("deleteTemplate sends DELETE request", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 204 });
    vi.stubGlobal("fetch", fetchMock);

    const { deleteTemplate } = await import("@/lib/api/templates");
    await deleteTemplate("1");
    expect(fetchMock.mock.calls[0][1].method).toBe("DELETE");
  });

  it("updateTemplate sends PATCH request with correct data", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockTemplates[0]),
    });
    vi.stubGlobal("fetch", fetchMock);

    const { updateTemplate } = await import("@/lib/api/templates");
    await updateTemplate("1", {
      title: "Updated",
      description: "Updated description text here",
      content: "Updated content with enough chars",
      category: "generation",
      tags: "updated, tag",
      isPublic: false,
    });

    expect(fetchMock.mock.calls[0][1].method).toBe("PATCH");
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.title).toBe("Updated");
    expect(body.isPublic).toBe(false);
    expect(body.authorId).toBeUndefined();
  });

  it("getTemplate returns a specific template", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockTemplates[0]),
    }));

    const { getTemplate } = await import("@/lib/api/templates");
    const result = await getTemplate("1");
    expect(result.id).toBe("1");
    expect(result.title).toBe("Template 1");
  });
});

describe("techniques API", () => {
  it("getTechniques fetches techniques", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([{ id: "1", title: "CoT" }]),
    }));

    const { getTechniques } = await import("@/lib/api/techniques");
    const result = await getTechniques();
    expect(result).toHaveLength(1);
  });
});

describe("api client", () => {
  it("throws ApiClientError on failed request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: () => Promise.resolve({ message: "Not found" }),
    }));

    const { api, ApiClientError } = await import("@/lib/api/client");
    await expect(api.get("/missing")).rejects.toThrow(ApiClientError);
  });

  it("includes auth header when token exists", async () => {
    localStorage.setItem("token", "test-token");
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({}),
    });
    vi.stubGlobal("fetch", fetchMock);

    const { api } = await import("@/lib/api/client");
    await api.get("/test");

    const headers = fetchMock.mock.calls[0][1].headers;
    expect(headers.Authorization).toBe("Bearer test-token");
  });
});
