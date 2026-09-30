import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider, useAuth } from "@/lib/auth/context";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/login",
}));

vi.mock("@/lib/api/auth", () => ({
  login: vi.fn(),
  register: vi.fn(),
  getCurrentUser: vi.fn(),
  getStoredToken: vi.fn(() => null),
  getStoredUser: vi.fn(() => null),
  saveAuth: vi.fn(),
  clearAuth: vi.fn(),
}));

function TestConsumer() {
  const { user, isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div>Loading...</div>;
  return (
    <div>
      <span data-testid="auth">{isAuthenticated ? "yes" : "no"}</span>
      <span data-testid="name">{user?.name || "none"}</span>
    </div>
  );
}

describe("AuthProvider", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("provides unauthenticated state by default", async () => {
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("auth")).toHaveTextContent("no");
    });
  });

  it("throws when useAuth is used outside provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<TestConsumer />)).toThrow(
      "useAuth must be used within AuthProvider",
    );
    spy.mockRestore();
  });
});

describe("LoginForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders login form fields", async () => {
    const { LoginForm } = await import("@/components/auth/LoginForm");
    render(
      <AuthProvider>
        <LoginForm />
      </AuthProvider>,
    );

    expect(screen.getByRole("textbox", { name: /Email/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/^Пароль/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти" })).toBeInTheDocument();
  });

  it("shows validation errors", async () => {
    const user = userEvent.setup();
    const { LoginForm } = await import("@/components/auth/LoginForm");
    render(
      <AuthProvider>
        <LoginForm />
      </AuthProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(await screen.findByText("Email обязателен")).toBeInTheDocument();
  });
});

describe("RegisterForm", () => {
  it("renders registration form fields", async () => {
    const { RegisterForm } = await import("@/components/auth/RegisterForm");
    render(
      <AuthProvider>
        <RegisterForm />
      </AuthProvider>,
    );

    expect(screen.getByRole("textbox", { name: /^Имя/ })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /Email/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/^Пароль/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Подтверждение пароля/)).toBeInTheDocument();
  });
});

describe("ProtectedRoute", () => {
  it("shows loading spinner initially", async () => {
    const { ProtectedRoute } = await import("@/components/auth/ProtectedRoute");
    render(
      <AuthProvider>
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      </AuthProvider>,
    );

    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});
