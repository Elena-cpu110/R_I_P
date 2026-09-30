import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input } from "@/components/ui/Input";

describe("Input", () => {
  it("renders label and input", () => {
    render(<Input label="Email" name="email" />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("shows error message", () => {
    render(<Input label="Email" name="email" error="Invalid email" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid email");
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
  });

  it("shows hint when no error", () => {
    render(<Input label="Password" name="password" hint="Min 6 chars" />);
    expect(screen.getByText("Min 6 chars")).toBeInTheDocument();
  });

  it("marks required fields", () => {
    render(<Input label="Name" name="name" required />);
    expect(screen.getByLabelText(/Name/)).toBeRequired();
  });

  it("associates error with aria-describedby", () => {
    render(<Input label="Email" name="email" id="email-input" error="Required" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-describedby", "email-input-error");
  });
});
