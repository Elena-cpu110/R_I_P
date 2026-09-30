"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { User } from "@/types";
import {
  clearAuth,
  getCurrentUser,
  getStoredToken,
  getStoredUser,
  login as apiLogin,
  register as apiRegister,
  saveAuth,
} from "@/lib/api/auth";
import { LoginFormData, RegisterFormData } from "@/lib/validation/schemas";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: LoginFormData) => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const token = getStoredToken();
      const storedUser = getStoredUser();

      if (token && storedUser) {
        try {
          const currentUser = await getCurrentUser();
          setUser(currentUser);
        } catch {
          clearAuth();
          setUser(null);
        }
      }
      setIsLoading(false);
    };

    init();
  }, []);

  const login = useCallback(async (data: LoginFormData) => {
    const response = await apiLogin(data);
    saveAuth(response.token, response.user);
    setUser(response.user);
  }, []);

  const register = useCallback(async (data: RegisterFormData) => {
    const response = await apiRegister(data);
    saveAuth(response.token, response.user);
    setUser(response.user);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
