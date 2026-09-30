import { api } from "./client";
import { AuthResponse, User } from "@/types";
import { LoginFormData, RegisterFormData } from "@/lib/validation/schemas";

export async function login(data: LoginFormData): Promise<AuthResponse> {
  return api.post<AuthResponse>("/auth/login", data);
}

export async function register(
  data: RegisterFormData,
): Promise<AuthResponse> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { confirmPassword, ...payload } = data;
  return api.post<AuthResponse>("/auth/register", payload);
}

export async function getCurrentUser(): Promise<User> {
  return api.get<User>("/auth/me");
}

export function saveAuth(token: string, user: User): void {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

export function clearAuth(): void {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function getStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem("user");
  return stored ? JSON.parse(stored) : null;
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}
