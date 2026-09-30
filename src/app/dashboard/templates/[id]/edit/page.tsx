"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { TemplateForm } from "@/components/templates/TemplateForm";
import { useAuth } from "@/lib/auth/context";
import { getTemplate } from "@/lib/api/templates";
import { Template } from "@/types";
import { Button } from "@/components/ui/Button";

export default function EditTemplatePage() {
  const params = useParams();
  const id = params.id as string;
  const { user } = useAuth();
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    getTemplate(id)
      .then((data) => {
        if (data.authorId !== user.id) {
          setError("Нет доступа к этому шаблону");
          return;
        }
        setTemplate(data);
      })
      .catch(() => setError("Шаблон не найден"))
      .finally(() => setLoading(false));
  }, [id, user]);

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {loading && (
          <div role="status" aria-label="Загрузка">
            <div className="h-8 w-64 animate-pulse rounded bg-gray-100 mb-8" />
            <div className="h-96 animate-pulse rounded-xl bg-gray-100" />
          </div>
        )}

        {error && (
          <div>
            <p className="text-red-600" role="alert">{error}</p>
            <Button href="/dashboard" variant="secondary" className="mt-4">
              Назад
            </Button>
          </div>
        )}

        {!loading && !error && template && (
          <>
            <header className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">
                Редактирование шаблона
              </h1>
              <p className="mt-2 text-gray-600">{template.title}</p>
            </header>
            <TemplateForm template={template} mode="edit" />
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
