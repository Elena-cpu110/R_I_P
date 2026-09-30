import Link from "next/link";
import { Template } from "@/types";

interface TemplateCardProps {
  template: Template;
}

const categoryLabels: Record<string, string> = {
  reasoning: "Рассуждение",
  classification: "Классификация",
  generation: "Генерация",
  persona: "Персона",
  other: "Другое",
};

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-gray-900">
          <Link
            href={`/templates/${template.id}`}
            className="hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            {template.title}
          </Link>
        </h3>
        <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
          {categoryLabels[template.category] || template.category}
        </span>
      </div>

      <p className="mb-4 text-sm text-gray-600 line-clamp-2">
        {template.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {template.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
          >
            {tag}
          </span>
        ))}
      </div>

      <footer className="flex items-center justify-between text-xs text-gray-500">
        <span>{template.authorName}</span>
        <time dateTime={template.createdAt}>
          {new Date(template.createdAt).toLocaleDateString("ru-RU")}
        </time>
      </footer>
    </article>
  );
}
