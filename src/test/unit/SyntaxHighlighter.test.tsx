import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { SyntaxHighlighter } from "@/components/editor/SyntaxHighlighter";

describe("SyntaxHighlighter", () => {
  it("renders highlighted text", () => {
    render(<SyntaxHighlighter text="## Heading" />);
    const pre = document.querySelector(".syntax-highlight");
    expect(pre).toBeInTheDocument();
    expect(pre?.innerHTML).toContain("syntax-heading");
  });

  it("renders variables with correct class", () => {
    render(<SyntaxHighlighter text="Hello {{name}}" />);
    const pre = document.querySelector(".syntax-highlight");
    expect(pre?.innerHTML).toContain("syntax-variable");
    expect(pre?.innerHTML).toContain("{{name}}");
  });

  it("handles empty text", () => {
    render(<SyntaxHighlighter text="" />);
    const pre = document.querySelector(".syntax-highlight");
    expect(pre?.innerHTML).toBe("&nbsp;");
  });

  it("is hidden from screen readers", () => {
    render(<SyntaxHighlighter text="test" />);
    expect(document.querySelector(".syntax-highlight")).toHaveAttribute("aria-hidden", "true");
  });
});
