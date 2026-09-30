import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PromptEditor } from "@/components/editor/PromptEditor";

describe("PromptEditor", () => {
  it("renders label and textarea", () => {
    const onChange = vi.fn();
    render(<PromptEditor value="" onChange={onChange} />);
    expect(screen.getByLabelText(/Содержимое промпта/)).toBeInTheDocument();
  });

  it("calls onChange when typing", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<PromptEditor value="" onChange={onChange} />);
    await user.type(screen.getByRole("textbox"), "Hello");
    expect(onChange).toHaveBeenCalled();
  });

  it("shows error message", () => {
    render(<PromptEditor value="" onChange={vi.fn()} error="Required field" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Required field");
  });

  it("displays current value", () => {
    render(<PromptEditor value="## Test" onChange={vi.fn()} />);
    expect(screen.getByRole("textbox")).toHaveValue("## Test");
  });

  it("shows syntax hint", () => {
    render(<PromptEditor value="" onChange={vi.fn()} />);
    expect(screen.getByText(/Поддерживается подсветка/)).toBeInTheDocument();
  });
});
