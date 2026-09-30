import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() }),
}));

vi.mock("@/lib/auth/context", () => ({
  useAuth: () => ({
    isAuthenticated: false,
    user: null,
    logout: vi.fn(),
  }),
}));

describe("Header", () => {
  it("renders logo and navigation links", async () => {
    const { Header } = await import("@/components/layout/Header");
    render(<Header />);

    expect(screen.getByRole("link", { name: /PromptLab/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Главная" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Техники" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Шаблоны" })).toBeInTheDocument();
  });

  it("shows login and register for unauthenticated users", async () => {
    const { Header } = await import("@/components/layout/Header");
    render(<Header />);

    expect(screen.getByRole("link", { name: "Войти" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Регистрация" })).toBeInTheDocument();
  });

  it("has navigation landmark", async () => {
    const { Header } = await import("@/components/layout/Header");
    render(<Header />);
    expect(screen.getByRole("navigation", { name: "Основная навигация" })).toBeInTheDocument();
  });
});

describe("Header authenticated", () => {
  it("shows user name and logout", async () => {
    vi.doMock("@/lib/auth/context", () => ({
      useAuth: () => ({
        isAuthenticated: true,
        user: { id: "1", name: "Test User", email: "t@t.com" },
        logout: vi.fn(),
      }),
    }));

    vi.resetModules();
    const { Header } = await import("@/components/layout/Header");
    render(<Header />);

    expect(screen.getByText("Test User")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Выйти" })).toBeInTheDocument();
  });
});
