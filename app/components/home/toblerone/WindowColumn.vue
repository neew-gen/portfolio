<script setup lang="ts">
const AWNINGS = ['#cf2e17', '#f6b92b', '#2f7a5b']

const { x } = defineProps<{ x: number }>()

const windows = computed(() =>
  Array.from({ length: 15 }, (_, floor) => ({
    y: ROOF_Y + floor * FLOOR_HEIGHT + 14,
    awning: AWNINGS[(floor * 5 + x) % 11] ?? '#10191d',
  })),
)
</script>

<template>
  <g v-for="{ y, awning } in windows" :key="y">
    <rect :x="x" :y="y" width="42" height="30" fill="#22343d" />
    <rect :x="x" :y="y" width="42" height="7" :fill="awning" />
    <rect :x="x + 20" :y="y" width="3" height="30" fill="#d9d4c8" />
  </g>
</template>
