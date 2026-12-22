<script setup lang="ts">
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const savedLocale = useCookie(LOCALE_COOKIE, { maxAge: 60 * 60 * 24 * 365 })

// The prerendered page knows neither query nor hash, so links that include them break hydration
const pathFor = (code: typeof locale.value) => switchLocalePath(code).replace(/[?#].*$/, '')
</script>

<template>
  <nav :aria-label="t('localeSwitch')" class="flex">
    <NuxtLink
      v-for="{ code, name } in locales"
      :key="code"
      :to="pathFor(code)"
      :lang="code"
      :hreflang="code"
      :aria-label="`${code.toUpperCase()} ${name}`"
      :aria-current="code === locale ? 'true' : undefined"
      class="flex h-11 min-w-11 items-center justify-center px-3 font-bold uppercase"
      :class="code === locale ? 'text-ink bg-white' : 'text-white hover:bg-white/20'"
      @click="savedLocale = code"
    >
      {{ code }}
    </NuxtLink>
  </nav>
</template>
