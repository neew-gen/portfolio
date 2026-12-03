# portfolio

Сайт-портфолио на Nuxt 4, TypeScript и Tailwind 4. Русский и английский, стиль белградского брутализма.

```bash
npm install
npm run dev
```

Сайт откроется на http://localhost:5180. Полная проверка: `npm run check`.

Для публикации нужен адрес сайта, из него строятся ссылки для поисковиков:

```bash
NUXT_SITE_URL=https://example.com npm run generate
```

Готовый сайт появится в `.output/public`, его можно выложить на любой статический хостинг.

- [Конституция](.specify/memory/constitution.md) и [DESIGN](.specify/memory/DESIGN.md)
- [Стиль кода](CODE-STYLE.md)
