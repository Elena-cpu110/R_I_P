"use client";

import { useEffect, useState } from "react";
import { getPublicTemplates } from "@/lib/api/templates";
import { Template } from "@/types";
import { TemplateCard } from "@/components/templates/TemplateCard";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getPublicTemplates()
      .then(setTemplates)
      .catch(() => setError("Не удалось загрузить шаблоны"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = templates.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase())),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Каталог шаблонов
        </h1>
        <p className="mt-2 text-gray-600">
          Готовые промпт-шаблоны от сообщества
        </p>
      </header>

      <div className="mb-8">
        <label htmlFor="search" className="sr-only">
          Поиск шаблонов
        </label>
        <input
          id="search"
          type="search"
          placeholder="Поиск по названию, описанию или тегам..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Поиск шаблонов"
        />
      </div>

      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 animate-pulse rounded-xl bg-gray-100" />
          ))}
        </div>
      )}

      {error && (
        <p className="text-red-600" role="alert">{error}</p>
      )}

      {!loading && !error && filtered.length === 0 && (
        <p className="text-gray-500">Шаблоны не найдены</p>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {filtered.map((template) => (
            <div key={template.id} role="listitem">
              <TemplateCard template={template} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
