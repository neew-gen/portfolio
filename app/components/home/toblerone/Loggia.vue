<script setup lang="ts">
const { x, width, ridge, floor, floors } = defineProps<{
  x: number
  width: number
  ridge: number
  floor: number
  floors: number
}>()

const ridgeX = computed(() => x + width * ridge)
const right = computed(() => x + width)
const top = computed(() => ROOF_Y + floor * FLOOR_HEIGHT)
const bottom = computed(() => top.value + floors * FLOOR_HEIGHT)
const floorTops = computed(() => Array.from({ length: floors }, (_, index) => top.value + index * FLOOR_HEIGHT))

const litFace = (from: number, to: number) =>
  `${x},${from} ${ridgeX.value},${from - RIDGE_RISE} ${ridgeX.value},${to - RIDGE_RISE} ${x},${to}`
const shadedFace = (from: number, to: number) =>
  `${ridgeX.value},${from - RIDGE_RISE} ${right.value},${from} ${right.value},${to} ${ridgeX.value},${to - RIDGE_RISE}`
</script>

<template>
  <g>
    <polygon :points="`${x},${bottom} ${ridgeX},${bottom - RIDGE_RISE} ${right},${bottom}`" fill="#1d2021" />
    <polygon :points="litFace(top, bottom)" fill="#e6e1d5" />
    <polygon :points="shadedFace(top, bottom)" fill="#8d887c" />
    <g v-for="y in floorTops" :key="y">
      <polygon :points="shadedFace(y + 8, y + 32)" fill="#22343d" />
      <polygon :points="shadedFace(y + 8, y + 13)" fill="#10191d" />
      <polygon :points="litFace(y + FLOOR_HEIGHT - 3, y + FLOOR_HEIGHT)" fill="#a39d90" />
      <polygon :points="shadedFace(y + FLOOR_HEIGHT - 3, y + FLOOR_HEIGHT)" fill="#5f5c54" />
    </g>
  </g>
</template>
