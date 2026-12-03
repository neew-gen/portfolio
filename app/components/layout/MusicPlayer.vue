<script setup lang="ts">
// The small Bandcamp player stops after one song, the large one goes on with the album
const PLAYER_URL =
  'https://bandcamp.com/EmbeddedPlayer/album=3397703812/size=large/bgcol=1d2021/linkcol=f6b92b/tracklist=false/artwork=small/track=1349472114/transparent=true/'

const { t } = useI18n()

const isOpen = ref(false)
</script>

<template>
  <div class="md:relative">
    <button
      type="button"
      :aria-expanded="isOpen"
      class="flex h-11 cursor-pointer items-center gap-2 px-3 font-bold hover:bg-white/20 md:text-lg"
      @click="isOpen = !isOpen"
    >
      <svg viewBox="0 0 12 12" aria-hidden="true" class="size-3 fill-current">
        <path :d="isOpen ? 'M0 0h12v12H0z' : 'M1 0 11 6 1 12z'" />
      </svg>
      {{ t('music.toggle') }}
    </button>
    <div
      v-if="isOpen"
      class="bg-concrete absolute inset-x-5 top-full p-2 shadow-[0_8px_0_rgb(0_0_0/0.35)] md:inset-x-auto md:right-0 md:mt-2 md:w-105"
    >
      <iframe :src="PLAYER_URL" :title="t('music.player')" class="block h-30 w-full" />
    </div>
  </div>
</template>
