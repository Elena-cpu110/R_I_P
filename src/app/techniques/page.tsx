"use client";

import { useEffect, useState } from "react";
import { getTechniques } from "@/lib/api/techniques";
import { Technique } from "@/types";
import Link from "next/link";

const difficultyLabels = {
  beginner: "Начальный",
  intermediate: "Средний",
  advanced: "Продвинутый",
};

const difficultyColors = {
  beginner: "bg-green-50 text-green-700",
  intermediate: "bg-yellow-50 text-yellow-700",
  advanced: "bg-red-50 text-red-700",
};

export default function TechniquesPage() {
  const [techniques, setTechniques] = useState<Technique[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTechniques()
      .then(setTechniques)
      .catch(() => setError("Не удалось загрузить техники"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12" role="status" aria-label="Загрузка">
        <div className="grid gap-6 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 animate-pulse rounded-xl bg-gray-100" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <p className="text-red-600" role="alert">{error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Техники промпт-инжениринга
        </h1>
        <p className="mt-2 text-gray-600">
          Изучите современные подходы к созданию эффективных промптов
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2" role="list">
        {techniques.map((technique) => (
          <article
            key={technique.id}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            role="listitem"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                {technique.title}
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  difficultyColors[technique.difficulty]
                }`}
              >
                {difficultyLabels[technique.difficulty]}
              </span>
            </div>
            <p className="text-sm text-gray-600">{technique.description}</p>
            <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-gray-50 p-4 font-mono text-xs text-gray-700">
              {technique.content}
            </pre>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/dashboard/templates/new"
          className="text-indigo-600 hover:text-indigo-700 font-medium"
        >
          Применить техники — создать шаблон →
        </Link>
      </div>
    </div>
  );
}
