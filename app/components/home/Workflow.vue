<script setup lang="ts">
const FLOW = ['requirements', 'spec', 'code', 'checks'] as const

const { t } = useI18n()
</script>

<template>
  <figure :aria-label="t('home.approach.diagram.label')">
    <div class="workflow-grid grid">
      <template v-for="(step, index) in FLOW" :key="step">
        <HomeWorkflowStep
          :step="step"
          actor="agent"
          class="workflow-feed col-span-2 col-start-2 [grid-row:var(--row)]"
          :style="{ '--row': index * 2 + 1 }"
        />
        <div
          v-if="index < FLOW.length - 1"
          class="workflow-arrow col-span-2 col-start-2 [grid-row:var(--row)]"
          :style="{ '--row': index * 2 + 2 }"
          aria-hidden="true"
        />
      </template>

      <div class="workflow-fork col-span-2 col-start-2 row-start-8" aria-hidden="true">
        <span class="workflow-fork-stem" />
        <span class="workflow-fork-bar" />
        <span class="workflow-arrow workflow-fork-left" />
        <span class="workflow-arrow workflow-fork-right" />
      </div>
      <HomeWorkflowStep step="autoCommit" actor="agent" class="col-start-2 row-start-9" />
      <HomeWorkflowStep step="review" actor="owner" class="workflow-to-rule col-start-3 row-start-9" />
      <div class="workflow-arrow col-start-3 row-start-10" aria-hidden="true" />
      <HomeWorkflowStep step="manualTest" actor="owner" class="workflow-to-fix col-start-3 row-start-11" />
      <HomeWorkflowStep step="fix" actor="agent" class="col-start-2 row-start-11" />
      <div class="workflow-loop col-start-1 row-span-7 row-start-5" aria-hidden="true" />

      <HomeWorkflowStep step="harness" actor="training" class="workflow-side col-start-4 row-span-7 row-start-1" />
      <HomeWorkflowStep
        step="rule"
        actor="training"
        class="workflow-side workflow-to-harness col-start-4 row-start-9"
      />
    </div>
  </figure>
</template>
