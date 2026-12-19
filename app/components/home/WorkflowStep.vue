<script setup lang="ts">
import type en from '~~/i18n/locales/en'

const ACTOR_COLORS = {
  agent: 'bg-concrete-light text-ink',
  owner: 'bg-ink text-concrete-light',
  training: 'bg-signal text-white',
}

const { step, actor } = defineProps<{
  step: keyof typeof en.home.approach.diagram.steps
  actor: keyof typeof en.home.approach.diagram.actors
}>()

const { t } = useI18n()

const noteId = computed(() => `workflow-note-${step}`)
const colors = computed(() => (step === 'harness' ? 'bg-concrete-mid text-ink' : ACTOR_COLORS[actor]))
</script>

<template>
  <div class="workflow-slab">
    <button
      type="button"
      :popovertarget="noteId"
      :class="colors"
      class="group hover:bg-lamp hover:text-ink focus-visible:bg-lamp focus-visible:text-ink flex size-full cursor-pointer flex-col justify-between p-1.5 text-left leading-none min-[24rem]:p-2 lg:hidden"
    >
      <span class="self-end text-[0.625rem]/none font-bold uppercase opacity-70 group-hover:opacity-100">
        {{ t(`home.approach.diagram.actors.${actor}`) }}
      </span>
      <span class="min-w-0 text-[0.8125rem]/none font-extrabold hyphens-auto min-[24rem]:text-sm/none">
        {{ t(`home.approach.diagram.steps.${step}.word`) }}
      </span>
    </button>
    <div
      :class="colors"
      class="group hover:bg-lamp hover:text-ink hidden size-full flex-col justify-between px-3 py-2.5 leading-none lg:flex"
    >
      <span class="self-end text-xs/none font-bold uppercase opacity-70 group-hover:opacity-100">
        {{ t(`home.approach.diagram.actors.${actor}`) }}
      </span>
      <span>
        <span class="block text-lg/none font-extrabold">{{ t(`home.approach.diagram.steps.${step}.word`) }}</span>
        <span class="mt-1 block text-[0.8125rem] leading-snug">{{
          t(`home.approach.diagram.steps.${step}.note`)
        }}</span>
      </span>
    </div>
    <div
      :id="noteId"
      popover
      class="workflow-note bg-concrete-light text-ink m-auto max-h-[calc(100dvh-2.5rem)] w-[min(30rem,100vw-2.5rem)] p-6 [--focus-color:var(--color-ink)] backdrop:bg-black/70 md:p-8"
    >
      <p class="font-bold uppercase">{{ t(`home.approach.diagram.actors.${actor}`) }}</p>
      <h4 class="font-display mt-2 text-5xl leading-none font-black uppercase">
        {{ t(`home.approach.diagram.steps.${step}.word`) }}
      </h4>
      <p class="mt-4 text-xl leading-snug">{{ t(`home.approach.diagram.steps.${step}.note`) }}</p>
      <button
        type="button"
        :popovertarget="noteId"
        popovertargetaction="hide"
        class="slab-button bg-ink mx-auto mt-6 flex w-fit cursor-pointer text-white"
      >
        {{ t('home.skills.closeNote') }}
      </button>
    </div>
  </div>
</template>
