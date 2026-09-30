import { describe, it, expect } from "vitest";
import { loginSchema, registerSchema, templateSchema } from "@/lib/validation/schemas";

describe("loginSchema", () => {
  it("validates correct login data", () => {
    const result = loginSchema.safeParse({
      email: "test@example.com",
      password: "123456",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = loginSchema.safeParse({
      email: "invalid",
      password: "123456",
    });
    expect(result.success).toBe(false);
  });

  it("rejects short password", () => {
    const result = loginSchema.safeParse({
      email: "test@example.com",
      password: "123",
    });
    expect(result.success).toBe(false);
  });
});

describe("registerSchema", () => {
  it("validates correct registration data", () => {
    const result = registerSchema.safeParse({
      name: "Test User",
      email: "test@example.com",
      password: "123456",
      confirmPassword: "123456",
    });
    expect(result.success).toBe(true);
  });

  it("rejects mismatched passwords", () => {
    const result = registerSchema.safeParse({
      name: "Test User",
      email: "test@example.com",
      password: "123456",
      confirmPassword: "654321",
    });
    expect(result.success).toBe(false);
  });
});

describe("templateSchema", () => {
  it("validates correct template data", () => {
    const result = templateSchema.safeParse({
      title: "Test Template",
      description: "This is a test template description",
      content: "This is the prompt content with enough characters",
      category: "reasoning",
      tags: "test, prompt",
      isPublic: true,
    });
    expect(result.success).toBe(true);
  });

  it("rejects short title", () => {
    const result = templateSchema.safeParse({
      title: "AB",
      description: "This is a test template description",
      content: "This is the prompt content with enough characters",
      category: "reasoning",
      isPublic: true,
    });
    expect(result.success).toBe(false);
  });

  it("rejects short content", () => {
    const result = templateSchema.safeParse({
      title: "Test Template",
      description: "This is a test template description",
      content: "Short",
      category: "reasoning",
      isPublic: true,
    });
    expect(result.success).toBe(false);
  });
});
