<script setup lang="ts">
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()

const { t } = useI18n()
const localePath = useLocalePath()

const isNotFound = computed(() => error.status === 404)
const title = computed(() => t(isNotFound.value ? 'error.notFound' : 'error.generic'))

useSeoMeta({ title, robots: 'noindex' })
</script>

<template>
  <main class="hero-sky flex min-h-svh flex-col justify-end [--focus-color:var(--color-lamp)]">
    <p class="font-display text-display px-5 font-black text-white md:px-10">{{ error.status }}</p>
    <div class="concrete hero-podium px-5 py-12 md:px-10">
      <h1 class="font-display text-5xl leading-none font-black uppercase lg:text-6xl">{{ title }}</h1>
      <button
        type="button"
        class="slab-button bg-signal mt-8 cursor-pointer text-white [--focus-color:var(--color-ink)]"
        @click="clearError({ redirect: localePath('/') })"
      >
        {{ t('error.home') }}
      </button>
    </div>
  </main>
</template>
