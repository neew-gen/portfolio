---
description: "Правила Nuxt 4 из официальной документации: структура, SSR, гидратация, производительность"
paths:
  - "app/**"
  - "i18n/**"
  - "nuxt.config.ts"
---

# Nuxt 4

Источник: https://nuxt.com/docs/4.x, разделы Best Practices. Страница в Markdown: `https://nuxt.com/raw/docs/4.x/<путь>.md`.
Не уверен в API — прочитай документацию версии 4, не пиши по памяти.

- **Структура.** Код приложения в `app/`, тексты в `i18n/locales/`, тесты в `test/nuxt` и `test/e2e`.
- **Автоимпорт.** Vue, Nuxt, `app/components`, `app/composables`, `app/utils` не импортируем. Типы импортируем явно: `~/types/…`.
- **Имя компонента = путь:** `components/home/Hero.vue` → `<HomeHero>`.
- **Гидратация.** Сервер и браузер рисуют одно и то же. `window`, `localStorage`, дата и `Math.random()` в setup запрещены:
  `useCookie`, `useState`, `onMounted`, `<ClientOnly>`. Предупреждение о гидратации — это ошибка, тесты на нём падают.
- **Состояние.** Нет `ref` на уровне модуля: на сервере он общий для всех посетителей. Общее — `useState`.
- **Данные.** `useFetch` / `useAsyncData`, не голый `$fetch` в setup.
- **Ссылки** — `<NuxtLink>`, внутренние пути через `useLocalePath()`. Якоря на этой же странице — `<a href="#…">`.
- **Картинки** — `@nuxt/image`, ставим вместе с первой фотографией. Шрифты — `@nuxt/fonts`.
- **Сборка.** Сайт статический: `nuxt generate`. Серверных маршрутов нет.
- Перед новым модулем: есть ли это в Nuxt или в уже стоящих модулях.
