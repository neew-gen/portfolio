<script setup lang="ts">
const WORK_LISTS = ['upcoming', 'shipped'] as const

const { rt, t, tm } = useI18n()
</script>

<template>
  <UiSection id="approach" :title="t('home.approach.title')" class="concrete">
    <article class="floor grid gap-x-10 gap-y-8 py-8 lg:grid-cols-12 lg:gap-y-14 lg:py-12">
      <p class="font-display text-4xl leading-none font-black lg:col-span-4 lg:text-6xl">
        {{ AI_FIRST.start }} – {{ t('home.experience.now') }}
      </p>
      <div class="lg:col-span-3">
        <h3 class="text-2xl leading-tight font-extrabold">{{ t('home.approach.name') }}</h3>
        <p class="text-lg">{{ t('home.approach.role') }}</p>
      </div>
      <div class="max-w-[60ch] text-lg leading-snug lg:col-span-5">
        <h4 class="font-bold">{{ t('home.approach.stagesTitle') }}</h4>
        <ol class="mt-3 list-decimal space-y-2 pl-6 marker:font-bold">
          <li v-for="(stage, index) in tm('home.approach.stages')" :key="index">{{ rt(stage) }}</li>
        </ol>
      </div>

      <div v-for="list in WORK_LISTS" :key="list" class="max-w-[60ch] text-lg leading-snug lg:col-span-6">
        <h4 class="font-bold">{{ t(`home.approach.${list}Title`) }}</h4>
        <ul class="mt-3 list-[square] space-y-2 pl-5">
          <i18n-t
            v-for="(_, index) in tm(`home.approach.${list}`)"
            :key="index"
            :keypath="`home.approach.${list}[${index}]`"
            tag="li"
            scope="global"
          >
            <template #designer>
              <a :href="DESIGNER.url" target="_blank" rel="noopener" class="underline hover:no-underline">{{
                DESIGNER.name
              }}</a>
            </template>
          </i18n-t>
        </ul>
      </div>

      <div class="max-w-[60ch] text-lg leading-snug lg:col-span-12 xl:col-span-4">
        <h4 class="font-bold">{{ t('home.approach.workflowTitle') }}</h4>
        <p class="mt-3">{{ t('home.approach.workflow') }}</p>
      </div>
      <HomeWorkflow class="lg:col-span-12 xl:col-span-8" />

      <h4 class="text-lg font-bold lg:col-span-4">{{ t('home.approach.trustTitle') }}</h4>
      <div class="max-w-[60ch] text-lg leading-snug lg:col-span-8">
        <ul class="list-[square] space-y-2 pl-5">
          <li v-for="(point, index) in tm('home.approach.trust')" :key="index">{{ rt(point) }}</li>
        </ul>
        <p class="mt-5 font-bold">{{ AI_FIRST.stack }}</p>
      </div>
    </article>
  </UiSection>
</template>
