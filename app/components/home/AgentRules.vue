<script setup lang="ts">
const { rt, t, tm } = useI18n()
</script>

<template>
  <UiSection
    id="agent-rules"
    :title="t('home.agentRules.title')"
    class="bg-sky text-white [--focus-color:var(--color-lamp)] [&_h2]:leading-[0.92]"
  >
    <div class="grid gap-x-10 gap-y-14 lg:grid-cols-12 lg:gap-y-20">
      <div class="lg:col-span-5">
        <p class="max-w-[46ch] text-xl leading-snug">{{ t('home.agentRules.lead') }}</p>
        <NuxtLink :to="AGENT_RULES_URL" target="_blank" class="slab-button bg-ink mt-8 text-white">
          {{ t('home.agentRules.source') }}
        </NuxtLink>
      </div>

      <div class="max-w-[60ch] text-lg leading-snug lg:col-span-7">
        <h3 class="text-2xl leading-tight font-extrabold">{{ t('home.agentRules.stepsTitle') }}</h3>
        <ol class="mt-5 list-decimal space-y-3 pl-6 marker:font-bold">
          <li v-for="(step, index) in tm('home.agentRules.steps')" :key="index">{{ rt(step) }}</li>
        </ol>
        <p class="mt-6 font-bold">{{ t('home.agentRules.shared') }}</p>
      </div>

      <div class="lg:col-span-12">
        <h3 class="text-2xl leading-tight font-extrabold">{{ t('home.agentRules.skillsTitle') }}</h3>
        <dl class="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="{ id, name } in AGENT_SKILLS" :key="id" class="border-concrete-light border-t-4 pt-4">
            <dt class="font-display text-4xl leading-none font-black">{{ name }}</dt>
            <dd class="mt-2 text-lg leading-snug">{{ t(`home.agentRules.skills.${id}`) }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </UiSection>
</template>
