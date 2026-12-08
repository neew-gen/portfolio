<script setup lang="ts">
const { rt, t, tm } = useI18n()
</script>

<template>
  <UiSection id="experience" :title="t('home.experience.title')" class="concrete">
    <ol>
      <li
        v-for="{ id, start, end, stack } in EXPERIENCE"
        :key="id"
        class="floor grid gap-x-10 gap-y-3 py-8 lg:grid-cols-12 lg:py-12"
      >
        <p class="font-display text-4xl leading-none font-black lg:col-span-4 lg:text-6xl">
          {{ start.slice(0, 4) }} – {{ end?.slice(0, 4) ?? t('home.experience.now') }}
        </p>
        <div class="lg:col-span-3">
          <h3 class="text-2xl leading-tight font-extrabold">{{ t(`home.experience.items.${id}.company`) }}</h3>
          <p class="text-lg">{{ t(`home.experience.items.${id}.role`) }}</p>
        </div>
        <div class="max-w-[60ch] text-lg leading-snug lg:col-span-5">
          <ul class="list-[square] space-y-2 pl-5">
            <li v-for="(point, index) in tm(`home.experience.items.${id}.points`)" :key="index">{{ rt(point) }}</li>
          </ul>
          <p class="mt-5 font-bold">{{ stack }}</p>
        </div>
      </li>
    </ol>
  </UiSection>
</template>
