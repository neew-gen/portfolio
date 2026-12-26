<script setup lang="ts">
import type { TSkillGroup } from '~/types/portfolio'

const FILTERS = [...SKILL_GROUPS, 'all'] as const
// Fills rows of 2, 3, 4 and 6 windows without a gap
const PANELS_STEP = 12
const BLANK_PANELS = (PANELS_STEP - (SKILLS.length % PANELS_STEP)) % PANELS_STEP

const { t } = useI18n()

const activeFilter = ref<TSkillGroup | 'all'>('ai')

const windows = computed(() =>
  SKILLS.map((skill) => ({ ...skill, isLit: activeFilter.value === 'all' || activeFilter.value === skill.group })),
)
</script>

<template>
  <UiSection
    id="skills"
    :title="t('home.skills.title')"
    class="night-sky pb-0 text-white [--focus-color:var(--color-lamp)] lg:pb-0"
  >
    <div class="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex items-center gap-3">
        <p class="text-xl">{{ t('home.skills.lead') }}</p>
        <button
          type="button"
          popovertarget="house-hint"
          :aria-label="t('home.skills.hint.label')"
          class="house-hint-button bg-concrete-dark size-11 shrink-0 cursor-pointer text-xl font-extrabold"
        >
          ?
        </button>
        <p id="house-hint" popover class="house-hint bg-concrete-light text-ink p-5 text-lg leading-snug">
          {{ t('home.skills.hint.text') }}
        </p>
      </div>
      <div role="group" :aria-label="t('home.skills.groupsLabel')" class="flex flex-wrap gap-2">
        <button
          v-for="filter in FILTERS"
          :key="filter"
          type="button"
          :aria-pressed="filter === activeFilter"
          class="slab-button cursor-pointer"
          :class="filter === activeFilter ? 'bg-lamp text-ink' : 'bg-concrete-dark text-white'"
          @click="activeFilter = filter"
        >
          {{ t(`home.skills.groups.${filter}`) }}
        </button>
      </div>
    </div>

    <div class="house">
      <HomeHouseRoof />
      <ul class="grid grid-cols-2 min-[24rem]:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        <li v-for="({ name, group, icon, note, isLit }, index) in windows" :key="name" class="house-panel">
          <HomeHouseWindow
            :name="name"
            :icon="icon"
            :note="t(`home.skills.notes.${note}`)"
            :index="index"
            :is-lit="isLit"
          />
          <span class="sr-only">{{ t(`home.skills.groups.${group}`) }}</span>
        </li>
        <li v-for="panel in BLANK_PANELS" :key="panel" aria-hidden="true" class="house-panel" />
      </ul>
      <HomeHouseStreet />
    </div>
  </UiSection>
</template>
