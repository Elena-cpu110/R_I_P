import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { Template } from "@/types";

const mockTemplate: Template = {
  id: "1",
  title: "Test Template",
  description: "Test description for the template",
  content: "## Test content",
  category: "reasoning",
  tags: ["test", "prompt"],
  isPublic: true,
  authorId: "1",
  authorName: "Test Author",
  createdAt: "2026-01-15T10:00:00.000Z",
  updatedAt: "2026-01-15T10:00:00.000Z",
};

describe("TemplateCard", () => {
  it("renders template title and description", () => {
    render(<TemplateCard template={mockTemplate} />);
    expect(screen.getByText("Test Template")).toBeInTheDocument();
    expect(screen.getByText("Test description for the template")).toBeInTheDocument();
  });

  it("renders tags", () => {
    render(<TemplateCard template={mockTemplate} />);
    expect(screen.getByText("test")).toBeInTheDocument();
    expect(screen.getByText("prompt")).toBeInTheDocument();
  });

  it("renders author name", () => {
    render(<TemplateCard template={mockTemplate} />);
    expect(screen.getByText("Test Author")).toBeInTheDocument();
  });

  it("links to template detail page", () => {
    render(<TemplateCard template={mockTemplate} />);
    const link = screen.getByRole("link", { name: "Test Template" });
    expect(link).toHaveAttribute("href", "/templates/1");
  });
});
