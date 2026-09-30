import { describe, it, expect } from "vitest";
import { escapeHtml, highlightTokens } from "@/lib/syntax/highlighter";
import { tokenize } from "@/lib/syntax/tokens";

describe("escapeHtml", () => {
  it("escapes HTML special characters", () => {
    expect(escapeHtml("<script>")).toBe("&lt;script&gt;");
    expect(escapeHtml('"test"')).toBe("&quot;test&quot;");
    expect(escapeHtml("a & b")).toBe("a &amp; b");
  });
});

describe("highlightTokens", () => {
  it("wraps tokens in span elements with classes", () => {
    const tokens = tokenize("## Title");
    const html = highlightTokens(tokens);
    expect(html).toContain('class="syntax-heading"');
    expect(html).toContain("## Title");
  });

  it("escapes HTML in token values", () => {
    const tokens = tokenize("<tag>");
    const html = highlightTokens(tokens);
    expect(html).toContain("&lt;tag&gt;");
    expect(html).not.toContain("<tag>");
  });
});
