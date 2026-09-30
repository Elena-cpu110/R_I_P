"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { TemplateForm } from "@/components/templates/TemplateForm";

export default function NewTemplatePage() {
  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Создание шаблона
          </h1>
          <p className="mt-2 text-gray-600">
            Создайте новый промпт-шаблон с помощью редактора
          </p>
        </header>
        <TemplateForm mode="create" />
      </div>
    </ProtectedRoute>
  );
}
