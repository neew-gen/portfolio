# Стиль кода

```
app/
├── app.vue, error.vue   # корень и страница ошибки
├── pages/               # страницы и их SEO
├── components/
│   ├── ui/              # примитивы без знания о разделах
│   ├── layout/          # шапка, переключатель языка
│   ├── home/            # разделы главной
│   └── OgImage/         # картинка для ссылок
├── utils/               # данные и чистые функции, автоимпорт
├── types/
└── assets/css/
i18n/locales/            # тексты
test/nuxt, test/e2e/     # Vitest и Playwright
```

- Компоненты — PascalCase, остальные файлы — kebab-case.
- Prettier: без `;`, одинарные кавычки, ширина 120. Линтер: `@nuxt/eslint`.
- Подробные правила — в `.claude/rules/`: `nuxt`, `seo`, `vue-component-shape`, `files`, `localization`, `css`, `test`.
