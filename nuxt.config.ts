import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/image', '@nuxt/test-utils/module', '@nuxtjs/i18n', '@nuxtjs/seo'],

  devtools: { enabled: true },

  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#17508f' },
        { name: 'format-detection', content: 'telephone=no, date=no, email=no, address=no' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  css: ['~/assets/css/main.css'],

  site: { name: 'Gennadiy Tretyakov' },

  devServer: { port: 5180 },

  // Pages have no server data, so payload files would be empty extra requests
  experimental: { payloadExtraction: false },

  // GitHub Pages redirects /ru to /ru/ for ru/index.html, but serves ru.html as is
  nitro: { prerender: { autoSubfolderIndex: false } },

  compatibilityDate: '2026-12-01',

  vite: { plugins: [tailwindcss()] },

  typescript: { strict: true },

  eslint: { config: { stylistic: false } },

  fonts: {
    defaults: {
      subsets: ['cyrillic', 'latin'],
      styles: ['normal'],
      preload: { subsets: ['cyrillic', 'latin'] },
    },
    families: [
      { name: 'Sofia Sans', provider: 'google', weights: ['400 800'], global: true },
      // Big titles wait for the font: in a fallback font they would jump in size
      {
        name: 'Sofia Sans Extra Condensed',
        provider: 'google',
        weights: ['800 900'],
        display: 'block',
        global: true,
      },
    ],
  },

  i18n: {
    baseUrl: process.env.NUXT_SITE_URL,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.ts' },
    ],
    detectBrowserLanguage: false,
    experimental: { typedOptionsAndMessages: 'default' },
  },

  skewProtection: false,
})
