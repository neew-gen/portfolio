<script setup lang="ts">
const BLIND_HEIGHTS = ['28%', '24%', '14%', '19%', '14%']

const { name, icon, note, index, isLit } = defineProps<{
  name: string
  icon: string
  note: string
  index: number
  isLit: boolean
}>()

const { t } = useI18n()

const noteId = computed(() => `skill-note-${index}`)
const hasCat = computed(() => index % 15 === 3)
const hasPlant = computed(() => index % 7 === 1)
const blindHeight = computed(() =>
  hasCat.value || hasPlant.value ? '14%' : BLIND_HEIGHTS[(index * 3) % BLIND_HEIGHTS.length],
)
const hasAirConditioner = computed(() => index % 5 === 0 || index % 7 === 4)
</script>

<template>
  <div class="house-window @container">
    <button
      type="button"
      :popovertarget="noteId"
      :data-lit="isLit"
      class="house-glass font-display cursor-pointer text-[clamp(1rem,18cqi,1.875rem)] leading-none font-extrabold hover:brightness-110"
      :class="[isLit ? 'bg-lamp text-ink' : 'bg-glass text-glass-text', { 'pb-[20%]': hasCat || hasPlant }]"
      :style="{ '--blind-height': blindHeight }"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" class="size-[clamp(1rem,18cqi,2rem)] fill-current">
        <path :d="icon" />
      </svg>
      {{ name }}
      <svg
        v-if="hasCat"
        viewBox="0 0 60 60"
        aria-hidden="true"
        class="fill-glass-dark absolute right-[10%] bottom-0 h-[24%]"
      >
        <path d="M14 60V38q0-8 6-12l-2-18 8 6h8l8-6-2 18q8 8 8 20v6q6 0 6-8h5q0 16-13 16z" />
      </svg>
      <svg v-else-if="hasPlant" viewBox="0 0 60 60" aria-hidden="true" class="absolute bottom-0 left-[10%] h-[22%]">
        <path
          d="M30 42V14M30 36 12 20M30 36l18-16M30 42 8 34M30 42l22-8"
          fill="none"
          stroke="#2f7a5b"
          stroke-width="7"
        />
        <path d="M16 40h28l-4 20H20z" class="fill-signal" />
      </svg>
    </button>
  </div>
  <div
    :id="noteId"
    popover
    class="skill-note bg-concrete-light text-ink m-auto max-h-[calc(100dvh-2.5rem)] w-[min(30rem,100vw-2.5rem)] p-6 [--focus-color:var(--color-ink)] backdrop:bg-black/70 md:p-8"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true" class="size-12 fill-current">
      <path :d="icon" />
    </svg>
    <h3 class="font-display mt-4 text-5xl leading-none font-black uppercase">{{ name }}</h3>
    <p class="mt-4 text-xl leading-snug">{{ note }}</p>
    <button
      type="button"
      :popovertarget="noteId"
      popovertargetaction="hide"
      class="slab-button bg-ink mx-auto mt-6 flex w-fit cursor-pointer text-white"
    >
      {{ t('home.skills.closeNote') }}
    </button>
  </div>
  <svg
    v-if="hasAirConditioner"
    viewBox="0 0 64 44"
    aria-hidden="true"
    class="absolute right-[12%] bottom-1 h-5 md:bottom-1.5 md:h-8"
  >
    <path d="M8 40v4M56 40v4" class="stroke-ink" stroke-width="5" />
    <rect width="64" height="40" class="fill-concrete-light" />
    <rect y="34" width="64" height="6" class="fill-concrete-shade" />
    <circle cx="24" cy="18" r="13" class="fill-concrete-dark" />
    <path d="M24 5v26M11 18h26" class="stroke-concrete-mid" stroke-width="2" />
    <path d="M46 10h12M46 17h12M46 24h12" class="stroke-concrete-shade" stroke-width="3" />
  </svg>
</template>
