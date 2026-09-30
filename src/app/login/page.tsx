import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Вход",
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-md items-center px-4 py-12">
      <div className="w-full">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Вход в аккаунт</h1>
          <p className="mt-2 text-sm text-gray-600">
            Нет аккаунта?{" "}
            <Link
              href="/register"
              className="font-medium text-indigo-600 hover:text-indigo-700"
            >
              Зарегистрируйтесь
            </Link>
          </p>
        </header>
        <LoginForm />
      </div>
    </div>
  );
}
