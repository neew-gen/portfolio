# portfolio — agent instructions

Личный сайт-портфолио на Nuxt 4 + TypeScript + Tailwind 4. Цель: показать код на Nuxt и приводить людей из поиска.
Владелец — эксперт во Vue, с Nuxt давно не работал: объясняй то, что Nuxt делает сам.

## Правила и навыки

- Принципы — `.specify/memory/constitution.md`, стиль кода — `CODE-STYLE.md`.
- Навыков и правил агента в репозитории намеренно нет: разработчик подключает свои через личный адаптер
  `.agents/adapter.<имя>.md`. Чужой адаптер агент не применяет.

## Команды

- `npm run dev` — http://localhost:5180
- `npm run check` — lint, типы, Vitest, статическая сборка, Playwright
- `npm run generate` — сайт для публикации в `.output/public`, нужен `NUXT_SITE_URL` (см. `.env.example`)
- `npm run preview` — готовая сборка на http://localhost:5181
- `npm run format` — Prettier

## Визуальный канон

Главный источник стиля — `.specify/memory/DESIGN.md`: если навык спорит с ним, прав `DESIGN.md`.
Бетон, жёсткие тени, жирные заголовки, фасады и башня сделаны намеренно, это не слоп.
