<script setup lang="ts">
// No classes inside: nuxt-og-image inlines them for the preview image and the result can leak to the page
const { title } = defineProps<{ title: string }>()
</script>

<template>
  <svg viewBox="0 0 560 1000" role="img" :aria-label="title">
    <g>
      <rect x="250" y="18" width="84" height="40" fill="#cfc9bb" />
      <rect x="334" y="18" width="30" height="40" fill="#77736a" />
      <rect x="300" y="0" width="4" height="18" fill="#484b49" />

      <rect x="92" y="862" width="376" height="138" fill="#22343d" />
      <rect
        v-for="pillar in 7"
        :key="pillar"
        :x="34 + pillar * 58"
        y="862"
        width="28"
        height="138"
        :fill="pillar < 5 ? '#b9b3a5' : '#77736a'"
      />
      <rect x="92" y="926" width="376" height="14" fill="#8d887c" />

      <rect x="60" y="58" width="146" height="806" fill="#cfc9bb" />
      <rect x="206" y="58" width="148" height="806" fill="#bdb7a9" />
      <rect x="354" y="58" width="146" height="806" fill="#948f83" />
      <rect
        v-for="floor in 16"
        :key="floor"
        x="60"
        :y="ROOF_Y + (floor - 1) * FLOOR_HEIGHT - 3"
        width="440"
        height="3"
        fill="#77736a"
      />
      <rect x="60" y="46" width="294" height="14" fill="#e6e1d5" />
      <rect x="354" y="46" width="146" height="14" fill="#a39d90" />

      <HomeTobleroneWindowColumn :x="164" />
      <HomeTobleroneWindowColumn :x="354" />
    </g>

    <HomeTobleroneLoggia v-for="loggia in LOGGIAS" :key="`${loggia.x}-${loggia.floor}`" v-bind="loggia" />
  </svg>
</template>
