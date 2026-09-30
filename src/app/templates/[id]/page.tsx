"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { getTemplate } from "@/lib/api/templates";
import { Template } from "@/types";
import { Button } from "@/components/ui/Button";

const SyntaxHighlighter = dynamic(
  () =>
    import("@/components/editor/SyntaxHighlighter").then(
      (mod) => mod.SyntaxHighlighter,
    ),
  { ssr: false },
);

export default function TemplateDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTemplate(id)
      .then(setTemplate)
      .catch(() => setError("Шаблон не найден"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12" role="status">
        <div className="h-8 w-64 animate-pulse rounded bg-gray-100 mb-4" />
        <div className="h-48 animate-pulse rounded-xl bg-gray-100" />
      </div>
    );
  }

  if (error || !template) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <p className="text-red-600" role="alert">{error}</p>
        <Button href="/templates" variant="secondary" className="mt-4">
          Назад к каталогу
        </Button>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Хлебные крошки" className="mb-6">
        <ol className="flex gap-2 text-sm text-gray-500">
          <li>
            <Link href="/templates" className="hover:text-indigo-600">
              Шаблоны
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-gray-900">
            {template.title}
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{template.title}</h1>
        <p className="mt-2 text-gray-600">{template.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <span>Автор: {template.authorName}</span>
          <span aria-hidden="true">•</span>
          <time dateTime={template.createdAt}>
            {new Date(template.createdAt).toLocaleDateString("ru-RU")}
          </time>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {template.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <section aria-labelledby="prompt-content-heading">
        <h2 id="prompt-content-heading" className="sr-only">
          Содержимое промпта
        </h2>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <SyntaxHighlighter text={template.content} />
        </div>
      </section>
    </article>
  );
}
