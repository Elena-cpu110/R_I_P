import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Регистрация",
};

export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-md items-center px-4 py-12">
      <div className="w-full">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Регистрация</h1>
          <p className="mt-2 text-sm text-gray-600">
            Уже есть аккаунт?{" "}
            <Link
              href="/login"
              className="font-medium text-indigo-600 hover:text-indigo-700"
            >
              Войдите
            </Link>
          </p>
        </header>
        <RegisterForm />
      </div>
    </div>
  );
}
