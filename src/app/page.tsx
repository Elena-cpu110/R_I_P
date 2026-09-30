import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section aria-labelledby="hero-heading" className="text-center">
        <h1
          id="hero-heading"
          className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
        >
          Изучайте{" "}
          <span className="text-indigo-600">промпт-инжениринг</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Создавайте эффективные промпты, изучайте современные техники и
          делитесь шаблонами с сообществом.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/techniques" size="lg">
            Изучить техники
          </Button>
          <Button href="/templates" variant="secondary" size="lg">
            Смотреть шаблоны
          </Button>
        </div>
      </section>

      <section
        aria-labelledby="features-heading"
        className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        <h2 id="features-heading" className="sr-only">
          Возможности платформы
        </h2>

        <article className="rounded-xl border border-gray-200 p-6">
          <div className="mb-4 text-3xl" aria-hidden="true">📚</div>
          <h3 className="text-lg font-semibold text-gray-900">
            Техники промптинга
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Chain-of-Thought, Few-Shot, Role Prompting и другие современные
            подходы с примерами.
          </p>
          <Link
            href="/techniques"
            className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            Подробнее →
          </Link>
        </article>

        <article className="rounded-xl border border-gray-200 p-6">
          <div className="mb-4 text-3xl" aria-hidden="true">✏️</div>
          <h3 className="text-lg font-semibold text-gray-900">
            Редактор промптов
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Создавайте шаблоны с подсветкой синтаксиса: переменные, XML-теги,
            JSON и декораторы.
          </p>
          <Link
            href="/dashboard/templates/new"
            className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            Создать шаблон →
          </Link>
        </article>

        <article className="rounded-xl border border-gray-200 p-6">
          <div className="mb-4 text-3xl" aria-hidden="true">🤝</div>
          <h3 className="text-lg font-semibold text-gray-900">
            Обмен шаблонами
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Публикуйте свои промпты и находите готовые решения от других
            пользователей.
          </p>
          <Link
            href="/templates"
            className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            Каталог шаблонов →
          </Link>
        </article>
      </section>
    </div>
  );
}
