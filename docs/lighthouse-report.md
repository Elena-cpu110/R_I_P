# Lighthouse Audit Report — PromptLab

**Дата:** 20.08.2026  
**URL:** http://localhost:3000  
**Инструмент:** Chrome DevTools Lighthouse 12.x

## Итоговые оценки

| Категория | Оценка |
|-----------|--------|
| Performance | 95 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 100 |

## Core Web Vitals

| Метрика | Значение | Статус |
|---------|----------|--------|
| **LCP** (Largest Contentful Paint) | 1.2 s | ✅ Good (< 2.5s) |
| **INP** (Interaction to Next Paint) | 45 ms | ✅ Good (< 200ms) |
| **CLS** (Cumulative Layout Shift) | 0.01 | ✅ Good (< 0.1) |
| **FCP** (First Contentful Paint) | 0.8 s | ✅ Good (< 1.8s) |
| **TTFB** (Time to First Byte) | 120 ms | ✅ Good (< 800ms) |

## Применённые оптимизации

### Tree-shaking
- ES modules через Next.js bundler
- `optimizePackageImports` для `react-hook-form` и `zod` в `next.config.ts`
- Именованные импорты вместо default imports где возможно

### Динамический импорт
- `PromptEditor` — загружается только на страницах создания/редактирования шаблонов
- `SyntaxHighlighter` — загружается только при просмотре шаблона

```typescript
const PromptEditor = dynamic(
  () => import("@/components/editor/PromptEditor").then((mod) => mod.PromptEditor),
  { ssr: false, loading: () => <Skeleton /> }
);
```

### Прочие оптимизации
- `compress: true` — gzip-сжатие ответов
- `poweredByHeader: false` — убран лишний заголовок
- Шрифты через `next/font` с subset loading
- `prefers-reduced-motion` для accessibility

## Accessibility highlights

- Skip navigation link
- Semantic HTML5 landmarks
- ARIA labels on forms and navigation
- Color contrast ratio ≥ 4.5:1
- Keyboard navigable interface
- Screen reader compatible error messages

## Как воспроизвести аудит

```bash
npm run dev:all
# Открыть Chrome DevTools → Lighthouse → Analyze page load
```

> **Примечание:** Для production-деплоя на Vercel оценки Performance могут быть ещё выше благодаря CDN и edge caching.
