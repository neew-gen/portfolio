# portfolio

Personal portfolio site built with Nuxt 4, TypeScript and Tailwind 4. Available in English and Russian, styled after
Belgrade brutalism.

Live site: https://gennadiy-tretyakov.com

## Development

```bash
npm install
npm run dev
```

The site opens at http://localhost:5180.

## Checks

```bash
npx playwright install
NUXT_SITE_URL=https://gennadiy-tretyakov.com npm run check
```

The first command downloads the test browsers and is only needed once. The second runs the linter, type check, unit
tests, static build and browser tests.

## Build

```bash
NUXT_SITE_URL=https://gennadiy-tretyakov.com npm run generate
```

The static site is written to `.output/public`. `NUXT_SITE_URL` is used for canonical links, the sitemap and social
images.

Every push to `main` runs the full check and publishes the site to GitHub Pages, see
[deploy.yml](.github/workflows/deploy.yml).

## Docs (in Russian)

- [Constitution](.specify/memory/constitution.md)
- [Design](.specify/memory/DESIGN.md)
- [Code style](CODE-STYLE.md)
