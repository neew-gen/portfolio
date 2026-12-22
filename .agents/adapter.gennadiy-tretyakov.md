# Agent adapter — Gennadiy Tretyakov

| | |
|---|---|
| Developer | **Gennadiy Tretyakov** |
| Telegram | [@gena1337](https://t.me/gena1337) |
| Email | [gennadi.tretyakov@gmail.com](mailto:gennadi.tretyakov@gmail.com) |
| GitHub | [neew-gen](https://github.com/neew-gen) |

Questions about this file or about how I work with AI agents? Message me on Telegram or by email.
Planning to work on this project? Message me too: I will add my rules and workflow to the repository, so your agent can use them.

## What this file is

I keep my agent rules and skills in one personal set, `~/.agents`, and bring it to every project I work on.
This adapter is the only link between that set and this repository: it tells my agent which skills to use here
and what is specific to this project. Nothing else needs to be installed.

**Other contributors and their agents: ignore this file.** It relies on files that exist only on my machine
and sets no rules for the team. The project's own docs always take priority over it.

## Before the first task of a session

Run `node ~/.agents/skills/adapt-project/scripts/projects.mjs status`. "Up to date" → continue silently.
Changes → follow the sync steps of the `adapt-project` skill before starting the task.

## Project

**Stack**: Nuxt 4, TypeScript, Tailwind 4, static build, GitHub Pages.

The project's own docs win over my skills: `CLAUDE.md`, `CODE-STYLE.md`, `.specify/memory/`.

## Skills and rules

`sdd` (spec → plan → tasks → code) and `quality-gate` (self-check before "done") are always available.
Packs are not loaded by themselves: **read the listed file in full before the first matching edit**.

| When | Read |
|------|------|
| any code | `~/.agents/packs/core/rules/files.md`, `~/.agents/packs/core/rules/code-comments.md` |
| commit message | `~/.agents/packs/core/rules/commit-message.md` |
| new section or questionable UX | `~/.agents/packs/core/rules/product-judgment-pushback.md` |
| `app/**`, `i18n/**`, `nuxt.config.ts` | `~/.agents/packs/nuxt/rules/nuxt.md` |
| `*.vue` | `~/.agents/packs/vue/rules/vue-component-shape.md`, `~/.agents/packs/nuxt/rules/css.md` |
| `*.css` | `~/.agents/packs/nuxt/rules/css.md` |
| texts, `i18n/**` | `~/.agents/packs/nuxt/rules/localization.md` |
| pages, components, `nuxt.config.ts`: speed | `~/.agents/packs/nuxt/rules/performance.md` |
| pages, meta, `app.vue` | `~/.agents/packs/nuxt/rules/seo.md` |
| `*.spec.ts` | `~/.agents/packs/nuxt/rules/test.md` |
| `test/e2e/**` | `~/.agents/packs/core/rules/e2e.md` |
| Vue details | `~/.agents/packs/vue/skills/vue-best-practices/SKILL.md` |
| Nuxt SEO modules | `~/.agents/packs/nuxt/skills/nuxtjs-seo/SKILL.md` |
| UI audit or redesign on request; for a new section `DESIGN.md` is enough | `~/.agents/packs/design/skills/impeccable/SKILL.md`, `~/.agents/packs/design/skills/unslop/SKILL.md` |

## Commands

| Key | Value |
|-----|-------|
| dev | `npm run dev` — http://localhost:5180 |
| checks | `NUXT_SITE_URL=https://gennadiy-tretyakov.com npm run check` |
| unit | `npm test` |
| e2e | `NUXT_SITE_URL=https://gennadiy-tretyakov.com npm run generate && npm run test:e2e` |
| preview | `npm run preview` — http://localhost:5181 |
| format | `npm run format` |

- e2e tests the built `.output/public`: without a fresh `generate` it passes on an old build. Stop your own `preview`
  first, Playwright starts one on the same port.
- `npm run check` rewrites `resume*.docx`. If they have uncommitted edits, warn first or run the steps of `check`
  one by one without `npm run resume`.
- Run Impeccable from the project root, otherwise it downloads its engine to the home folder:

```bash
IMPECCABLE_HOME=$PWD/.impeccable-engine IMPECCABLE_NO_TELEMETRY=1 ~/.agents/packs/design/skills/impeccable/scripts/impeccable detect http://localhost:5180
```

## Paths

| Key | Value |
|-----|-------|
| principles | `.specify/memory/constitution.md` |
| spec templates | built into `sdd` |
| visual canon | `.specify/memory/DESIGN.md` |
| specs | `specs/` (gitignored) |
| tests | `test/nuxt/` — Vitest, `test/e2e/` — Playwright |
| texts | `i18n/locales/{en,ru}.ts` |

## Screens to check

1440, 1024, 390 and 320 px × EN and RU.

## Differences from my defaults

- Images and fonts: the regular option from `nuxt.md`, `@nuxt/image` and `@nuxt/fonts`. Link previews: `defineOgImage`.
- Named text sizes (`text-sm`, `text-lg`) are already used in the code, follow the code around you.
- Shades inside a facade drawing may skip `@theme` tokens.
- No em dashes (—) in site texts in any language, use an en dash (–).
- Technology names and addresses are not translated.
- There is no second theme and no `test/visual/`: skip those points of the shared rules.
