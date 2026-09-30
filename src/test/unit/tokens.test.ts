import { describe, it, expect } from "vitest";
import { tokenize } from "@/lib/syntax/tokens";

describe("tokenize", () => {
  it("tokenizes headings", () => {
    const tokens = tokenize("## Heading");
    expect(tokens.some((t) => t.type === "heading" && t.value === "## Heading")).toBe(true);
  });

  it("tokenizes variables", () => {
    const tokens = tokenize("Hello {{name}}");
    expect(tokens.some((t) => t.type === "variable" && t.value === "{{name}}")).toBe(true);
  });

  it("tokenizes XML tags", () => {
    const tokens = tokenize("<output>text</output>");
    expect(tokens.filter((t) => t.type === "xml-tag")).toHaveLength(2);
  });

  it("tokenizes arrows", () => {
    const tokens = tokenize("Step 1 → Step 2");
    expect(tokens.some((t) => t.type === "arrow")).toBe(true);
  });

  it("tokenizes separators", () => {
    const tokens = tokenize("Part 1 — Part 2");
    expect(tokens.some((t) => t.type === "separator")).toBe(true);
  });

  it("tokenizes CAPS accents", () => {
    const tokens = tokenize("This is IMPORTANT");
    expect(tokens.some((t) => t.type === "caps" && t.value === "IMPORTANT")).toBe(true);
  });

  it("tokenizes MetaGlyphs", () => {
    const tokens = tokenize("∈ ∩ ∪");
    expect(tokens.filter((t) => t.type === "metaglyph")).toHaveLength(3);
  });

  it("tokenizes inline code", () => {
    const tokens = tokenize("Use `code` here");
    expect(tokens.some((t) => t.type === "inline-code")).toBe(true);
  });

  it("tokenizes JSON", () => {
    const tokens = tokenize('"key": "value"');
    expect(tokens.some((t) => t.type === "json")).toBe(true);
  });

  it("tokenizes decorators", () => {
    const tokens = tokenize("+++Format");
    expect(tokens.some((t) => t.type === "decorator")).toBe(true);
  });

  it("returns empty array for empty string", () => {
    expect(tokenize("")).toEqual([]);
  });

  it("handles complex prompt text", () => {
    const text = `## Задача\n→ Анализ {{input}}\n<output>result</output>\nCAPS: ВАЖНО\n"key": "value"\n+++JSON`;
    const tokens = tokenize(text);
    const types = new Set(tokens.map((t) => t.type));
    expect(types.has("heading")).toBe(true);
    expect(types.has("arrow")).toBe(true);
    expect(types.has("variable")).toBe(true);
    expect(types.has("xml-tag")).toBe(true);
    expect(types.has("json")).toBe(true);
    expect(types.has("decorator")).toBe(true);
  });
});
