<script setup lang="ts">
const SECTIONS = ['approach', 'skills', 'projects', 'experience', 'contacts'] as const

const { t } = useI18n()
</script>

<template>
  <header
    class="absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-y-1 px-5 py-4 text-white [--focus-color:var(--color-lamp)] md:px-10 md:py-6"
  >
    <nav :aria-label="t('nav.label')" class="-mx-1 flex w-full justify-between md:mx-0 md:-ml-3 md:w-auto">
      <a
        v-for="section in SECTIONS"
        :key="section"
        :href="`#${section}`"
        class="px-1 py-2.5 font-bold whitespace-nowrap hover:bg-white/20 max-[24rem]:px-0.5 max-[24rem]:text-sm md:px-3 md:text-lg"
      >
        {{ t(`nav.${section}`) }}
      </a>
    </nav>
    <LayoutMusicPlayer class="-ml-3 md:ml-auto" />
    <LayoutLocaleSwitch class="md:ml-3" />
  </header>
</template>
