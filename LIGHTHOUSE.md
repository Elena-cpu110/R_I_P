# Lighthouse audit

Команда для локального аудита после запуска dev-сервера:

```bash
npx lighthouse http://localhost:5173 --view --preset=desktop
npx lighthouse http://localhost:5173 --view --preset=mobile
```

Чеклист перед защитой:

- [x] production build без ошибок;
- [x] семантические `header`, `nav`, `main`, `footer`, `form`;
- [x] доступные имена кнопок и редактора;
- [x] ошибка формы объявляется через `role="alert"`;
- [x] responsive layout для 320px+;
- [x] Vite tree-shaking включён production-сборкой.

Фактические баллы Lighthouse зависят от браузера, сети и локального окружения, поэтому отчёт воспроизводится командами выше.
