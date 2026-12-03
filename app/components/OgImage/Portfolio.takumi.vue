<script setup lang="ts">
const { name, role } = defineProps<{ name: string; role: string }>()
</script>

<template>
  <div class="relative flex h-full w-full flex-col" style="background: linear-gradient(to bottom, #17508f, #3c82bd)">
    <HomeTobleroneTower
      title=""
      width="249"
      height="445"
      style="position: absolute; right: 78px; top: 25px; width: 249px; height: 445px"
    />
    <div
      class="absolute flex items-center uppercase"
      style="
        left: 0;
        bottom: 0;
        width: 1200px;
        height: 130px;
        padding: 26px 60px 0;
        background: #b9bab4;
        border-top: 10px solid #d6d7d2;
        font-family: 'Sofia Sans Extra Condensed';
        font-size: 64px;
        font-weight: 900;
        color: #1d2021;
      "
    >
      {{ role }}
    </div>
    <p
      class="absolute m-0 uppercase"
      style="
        left: 56px;
        bottom: 88px;
        font-family: 'Sofia Sans Extra Condensed';
        font-size: 208px;
        font-weight: 900;
        line-height: 1;
        color: #ecece6;
        text-shadow:
          2px 1px 0 #73756f,
          4px 2px 0 #73756f,
          6px 3px 0 #73756f,
          8px 4px 0 #73756f,
          10px 5px 0 #73756f;
      "
    >
      {{ name }}
    </p>
  </div>
</template>
