<script setup lang="ts">
const PHOTO_HEIGHT = 384
const visitedCount = BUILDINGS.filter(({ isVisited }) => isVisited).length

const { t } = useI18n()

const strip = useTemplateRef('strip')

const mapUrl = (coordinates: string) => `https://www.google.com/maps/search/?api=1&query=${coordinates}`
const scrollStrip = (direction: -1 | 1) =>
  strip.value?.scrollBy({ left: direction * strip.value.clientWidth * 0.7, behavior: 'smooth' })
</script>

<template>
  <UiSection
    id="belgrade"
    :title="t('home.belgrade.title')"
    class="bg-ink pt-14 pb-10 text-white [--focus-color:var(--color-lamp)] lg:pt-20 lg:pb-14"
  >
    <div class="mb-8 flex items-center justify-between gap-6">
      <p class="max-w-[60ch] text-xl leading-snug">
        {{ t('home.belgrade.lead', { visited: visitedCount, total: BUILDINGS.length }) }}
      </p>
      <div class="hidden gap-2 md:flex">
        <button
          type="button"
          :aria-label="t('home.belgrade.back')"
          class="slab-button bg-concrete-dark cursor-pointer"
          @click="scrollStrip(-1)"
        >
          ←
        </button>
        <button
          type="button"
          :aria-label="t('home.belgrade.forward')"
          class="slab-button bg-concrete-dark cursor-pointer"
          @click="scrollStrip(1)"
        >
          →
        </button>
      </div>
    </div>

    <ul
      ref="strip"
      tabindex="0"
      :aria-label="t('home.belgrade.title')"
      class="building-strip -mx-5 flex gap-5 overflow-x-auto px-5 pb-6 md:-mx-10 md:gap-8 md:px-10"
    >
      <li v-for="{ id, isVisited, coordinates, photo } in BUILDINGS" :key="id" class="flex w-min shrink-0 flex-col">
        <NuxtImg
          :src="photo.src"
          :alt="t(`home.belgrade.items.${id}.alt`)"
          :width="Math.round((PHOTO_HEIGHT * photo.width) / photo.height)"
          :height="PHOTO_HEIGHT"
          densities="1x 2x"
          format="webp"
          loading="lazy"
          class="h-80 w-auto max-w-none md:h-96"
          :class="{ grayscale: !isVisited }"
        />
        <h3 class="font-display mt-4 text-3xl leading-none font-black uppercase md:text-4xl">
          {{ t(`home.belgrade.items.${id}.name`) }}
        </h3>
        <p class="mt-2 text-lg leading-snug">{{ t(`home.belgrade.items.${id}.facts`) }}</p>
        <p class="mt-2 font-bold" :class="isVisited ? 'text-lamp' : 'text-concrete-mid'">
          {{ t(isVisited ? 'home.belgrade.visited' : 'home.belgrade.planned') }},
          <a :href="mapUrl(coordinates)" target="_blank" rel="noopener" class="underline hover:no-underline">{{
            t('home.belgrade.map')
          }}</a>
        </p>
        <p v-if="photo.credit" class="text-concrete-mid mt-2 text-sm">
          {{ t('home.belgrade.photo') }}:
          <a :href="photo.credit.url" target="_blank" rel="noopener" class="underline hover:no-underline">{{
            photo.credit.author
          }}</a>,
          <a :href="photo.credit.licenseUrl" target="_blank" rel="noopener" class="underline hover:no-underline">{{
            photo.credit.license
          }}</a>
        </p>
      </li>
    </ul>
  </UiSection>
</template>
