import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/layout/Footer";

describe("Footer", () => {
  it("renders copyright text", () => {
    render(<Footer />);
    expect(screen.getByText(/2026 PromptLab/)).toBeInTheDocument();
  });

  it("has contentinfo role", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("has skip to content link", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "К содержимому" })).toHaveAttribute("href", "#main-content");
  });
});
