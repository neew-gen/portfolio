<script setup lang="ts">
const { id, title } = defineProps<{ id: string; title: string }>()
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="px-5 py-20 md:px-10 lg:py-32">
    <div class="mx-auto max-w-360">
      <h2
        :id="`${id}-title`"
        class="font-display text-display mb-10 font-black uppercase max-[24rem]:text-[length:3.75rem] lg:mb-16"
      >
        {{ title }}
      </h2>
      <slot />
    </div>
  </section>
</template>
