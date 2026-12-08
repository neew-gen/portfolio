<script setup lang="ts">
const { rt, t, tm } = useI18n()
</script>

<template>
  <UiSection id="update" :title="t('home.update.title')" class="concrete">
    <div class="grid gap-x-10 gap-y-4 lg:grid-cols-12">
      <p class="font-display text-4xl leading-none font-black uppercase lg:col-span-4 lg:text-6xl">
        {{ t('home.update.date') }}
      </p>
      <div class="max-w-[60ch] text-lg leading-snug lg:col-span-8">
        <p class="text-xl">{{ t('home.update.lead') }}</p>
        <ul class="mt-5 list-[square] space-y-2 pl-5">
          <li v-for="(point, index) in tm('home.update.points')" :key="index">{{ rt(point) }}</li>
        </ul>
      </div>
    </div>
  </UiSection>
</template>
