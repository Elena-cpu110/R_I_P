import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { TemplateForm } from "@/components/templates/TemplateForm";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    back: vi.fn(),
  }),
}));

vi.mock("next/dynamic", () => ({
  default: () => {
    return function MockComponent() {
      return <textarea data-testid="editor" />;
    };
  },
}));

vi.mock("@/lib/api/templates", () => ({
  createTemplate: vi.fn(),
  updateTemplate: vi.fn(),
}));

describe("TemplateForm", () => {
  it("renders create form in default mode", () => {
    const { container } = render(<TemplateForm />);
    const form = container.querySelector("form");
    expect(form).toBeInTheDocument();
  });

  it("renders with create aria-label by default", () => {
    const { container } = render(<TemplateForm />);
    const form = container.querySelector("form[aria-label]");
    expect(form).toHaveAttribute("aria-label", "Форма создания шаблона");
  });

  it("renders with edit aria-label when in edit mode", () => {
    const template = {
      id: "1",
      title: "Test",
      description: "Test desc",
      content: "content",
      category: "reasoning",
      tags: [],
      isPublic: true,
      authorId: "1",
      authorName: "Author",
      createdAt: "2026-01-01T00:00:00Z",
      updatedAt: "2026-01-01T00:00:00Z",
    };
    const { container } = render(<TemplateForm template={template} mode="edit" />);
    const form = container.querySelector("form[aria-label]");
    expect(form).toHaveAttribute("aria-label", "Форма редактирования шаблона");
  });

  it("has noValidate attribute on form", () => {
    const { container } = render(<TemplateForm />);
    const form = container.querySelector("form");
    expect(form).toHaveAttribute("noValidate");
  });

  it("renders category select element", () => {
    const { container } = render(<TemplateForm />);
    const select = container.querySelector("select");
    expect(select).toBeInTheDocument();
  });

  it("renders public checkbox", () => {
    const { container } = render(<TemplateForm />);
    const checkbox = container.querySelector("input[type='checkbox']");
    expect(checkbox).toBeInTheDocument();
  });
});
