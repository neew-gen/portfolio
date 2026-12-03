# portfolio — agent instructions

Личный сайт-портфолио на Nuxt 4 + TypeScript + Tailwind 4. Цель: показать код на Nuxt и приводить людей из поиска.
Владелец — эксперт во Vue, с Nuxt давно не работал: объясняй то, что Nuxt делает сам.

## Правила и навыки

- `.claude/rules/<name>.md` — правила. С `paths:` правило подключается для этих файлов, без него действует всегда.
- `.claude/skills/<name>/SKILL.md` — навыки, все сторонние.
- Папки `.agents/` и синхронизации с Cursor здесь намеренно нет, в отличие от других проектов владельца.

## Команды

- `npm run dev` — http://localhost:5180
- `npm run check` — lint, типы, Vitest, статическая сборка, Playwright
- `npm run generate` — сайт для публикации в `.output/public`, нужен `NUXT_SITE_URL` (см. `.env.example`)
- `npm run preview` — готовая сборка на http://localhost:5181
- `npm run format` — Prettier

## Сторонние навыки

- `vue-best-practices` — vuejs-ai/skills, коммит `198f0cd`, MIT
- `nuxtjs-seo` — nuxtseo.com, от автора модулей Nuxt SEO, MIT
- `impeccable` — pbakaus/impeccable, 4.13.0, коммит `4832897`, Apache 2.0
- `unslop` — Damir Sokolovsky (@heydamir), коммит `620163e`, CC BY 4.0, указание автора сохранять

Главный источник стиля — `.specify/memory/DESIGN.md`: если навык спорит с ним, прав `DESIGN.md`.
Бетон, жёсткие тени, жирные заголовки, фасады и башня сделаны намеренно, это не слоп.

Impeccable запускай из корня проекта, иначе движок скачается в домашнюю папку:

```bash
IMPECCABLE_HOME=$PWD/.impeccable-engine IMPECCABLE_NO_TELEMETRY=1 .claude/skills/impeccable/scripts/impeccable detect http://localhost:5180
```
