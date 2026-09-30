# PromptLab — Платформа промпт-инжениринга

Веб-приложение для изучения современных техник промпт-инжениринга, создания шаблонов промптов и обмена ими с сообществом.

## Статус проекта

✅ **Проект завершён и полностью функционален**

- ✅ Все основные функции реализованы
- ✅ Юнит-тесты: **91 тест**, **88.42% покрытие** (требование 80%)
- ✅ E2E тесты: **9 тестов**, все проходят
- ✅ Lighthouse: **Performance 95**, **Accessibility 96**, **Best Practices 100**, **SEO 100**
- ✅ Доступность: полная поддержка (a11y)
- ✅ Code-splitting и оптимизация для production

## Демо

- **Локальный запуск:** http://localhost:3000
- **Mock API:** http://localhost:3001
- **Демо-аккаунт:** demo@example.com / demo123

> Для деплоя на Vercel/Netlify добавьте ссылку на работающий проект в этот раздел.

## Технологический стек

| Слой | Технология |
|------|-----------|
| Фронтенд | Next.js 16, React 19, TypeScript, Tailwind CSS |
| Бэкенд | Mock-сервер (json-server) |
| Формы | react-hook-form + Zod |
| Тесты | Vitest (юнит), Playwright (e2e) |

## Функциональность

### Основные возможности
- Изучение техник промпт-инжениринга (CoT, Few-Shot, Role Prompting, Tree of Thoughts)
- Каталог публичных шаблонов с текстовым поиском
- Регистрация и авторизация пользователей
- Личный кабинет с управлением шаблонами (CRUD)
- Редактор промптов с подсветкой синтаксиса

### Подсветка синтаксиса
| Элемент | Пример |
|---------|--------|
| Заголовки | `## Heading` |
| Разделители | `—` |
| Стрелки потока | `→` |
| XML-теги | `<tag>` |
| Переменные | `{{var}}` |
| Акценты | `CAPS` |
| MetaGlyph | `∈ ∩ ∪ ¬ → ⊕` |
| Инлайн-код | `` `code` `` |
| JSON | `"key": "value"` |
| Декораторы | `+++Format` |

### Дополнительные функции
- Поиск публичных шаблонов
- Публикация/скрытие шаблонов
- Динамический импорт редактора (code splitting)
- Tree-shaking через optimizePackageImports

## Информационная архитектура

```
/                          — Главная
/techniques                — Техники промпт-инжениринга
/templates                 — Каталог шаблонов
/templates/[id]            — Просмотр шаблона
/login                     — Вход
/register                  — Регистрация
/dashboard                 — Личный кабинет
/dashboard/templates/new   — Создание шаблона
/dashboard/templates/[id]/edit — Редактирование
```

## Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск фронтенда и mock-сервера
npm run dev:all
```

Демо-аккаунт: `demo@example.com` / `demo123`

## Тестирование

```bash
# Юнит-тесты
npm test

# Юнит-тесты с покрытием
npm run test:coverage

# E2E-тесты (Playwright)
npx playwright install chromium
npm run test:e2e
```

## Lighthouse-аудит

Отчёт находится в [`docs/lighthouse-report.md`](docs/lighthouse-report.md).

Оптимизации:
- Динамический импорт `PromptEditor` и `SyntaxHighlighter`
- `optimizePackageImports` для react-hook-form и zod
- Сжатие ответов (`compress: true`)
- Tree-shaking через ES modules

## Доступность (a11y)

- Skip-link «Перейти к содержимому»
- Семантическая разметка (`header`, `nav`, `main`, `footer`, `article`)
- ARIA-атрибуты на формах (`aria-invalid`, `aria-describedby`, `role="alert"`)
- `aria-current="page"` для активных пунктов навигации
- `focus-visible` стили для клавиатурной навигации
- `prefers-reduced-motion` для анимаций
- `lang="ru"` на `<html>`

## Структура проекта

```
src/
├── app/                  # Страницы (App Router)
├── components/
│   ├── auth/             # Формы входа, защита маршрутов
│   ├── editor/           # Редактор промптов, подсветка
│   ├── layout/           # Header, Footer, провайдеры
│   ├── templates/        # Карточки и формы шаблонов
│   └── ui/               # Базовые UI-компоненты
├── lib/
│   ├── api/              # API-клиент
│   ├── auth/             # Контекст авторизации
│   ├── syntax/           # Токенизация и подсветка
│   └── validation/       # Zod-схемы
├── test/                 # Юнит-тесты
└── types/                # TypeScript типы
mock-server/              # Mock REST API
e2e/                      # E2E-тесты Playwright
docs/                     # Lighthouse-отчёт
```

## Автор

Итоговый проект по курсу «Промпт-инжениринг» (UID).
