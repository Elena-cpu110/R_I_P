"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/lib/auth/context";
import { getUserTemplates, deleteTemplate } from "@/lib/api/templates";
import { Template } from "@/types";
import { Button } from "@/components/ui/Button";
import { TemplateCard } from "@/components/templates/TemplateCard";

export default function DashboardPage() {
  const { user } = useAuth();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (!user) return;

    getUserTemplates(user.id)
      .then(setTemplates)
      .catch(() => setError("Не удалось загрузить шаблоны"))
      .finally(() => setLoading(false));
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить этот шаблон?")) return;
    setDeleteError("");
    try {
      await deleteTemplate(id);
      setTemplates((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setDeleteError("Не удалось удалить шаблон");
    }
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Личный кабинет</h1>
            <p className="mt-2 text-gray-600">
              Добро пожаловать, {user?.name}
            </p>
          </div>
          <Button href="/dashboard/templates/new">
            Создать шаблон
          </Button>
        </header>

        <section aria-labelledby="my-templates-heading">
          <h2 id="my-templates-heading" className="text-xl font-semibold text-gray-900 mb-6">
            Мои шаблоны
          </h2>

          {error && (
            <p className="mb-4 text-red-600" role="alert">{error}</p>
          )}

          {deleteError && (
            <p className="mb-4 text-red-600" role="alert">{deleteError}</p>
          )}

          {loading && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status">
              {[1, 2].map((i) => (
                <div key={i} className="h-48 animate-pulse rounded-xl bg-gray-100" />
              ))}
            </div>
          )}

          {!loading && !error && templates.length === 0 && (
            <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center">
              <p className="text-gray-500 mb-4">У вас пока нет шаблонов</p>
              <Button href="/dashboard/templates/new">
                Создать первый шаблон
              </Button>
            </div>
          )}

          {!loading && templates.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {templates.map((template) => (
                <div key={template.id} className="relative group">
                  <TemplateCard template={template} />
                  <div className="mt-2 flex gap-2">
                    <Link
                      href={`/dashboard/templates/${template.id}/edit`}
                      className="text-sm text-indigo-600 hover:text-indigo-700"
                    >
                      Редактировать
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(template.id)}
                      className="text-sm text-red-600 hover:text-red-700"
                      aria-label={`Удалить шаблон ${template.title}`}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </ProtectedRoute>
  );
}
