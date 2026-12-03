<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="hero-sky relative flex min-h-svh flex-col overflow-hidden">
    <div class="relative min-h-80 flex-1">
      <HomeTobleroneTower
        :title="t('home.hero.towerAlt')"
        class="hero-tower absolute right-[5%] bottom-0 h-[min(100%-7.5rem,50vw)] w-auto min-[60rem]:h-[calc(100%-6rem)]"
      />
    </div>

    <div class="concrete hero-podium relative px-5 pt-10 pb-10 md:px-10 min-[60rem]:pt-16">
      <h1 class="hero-name font-display absolute bottom-full left-5 font-black uppercase md:left-10">
        {{ t('home.hero.name') }}
      </h1>
      <div class="grid grid-cols-1 gap-6 min-[60rem]:grid-cols-[1fr_auto] min-[60rem]:gap-x-14">
        <p
          class="font-display text-4xl leading-none font-black uppercase md:text-5xl min-[60rem]:col-span-2 min-[60rem]:text-6xl"
        >
          {{ t('home.hero.role') }}
        </p>
        <p class="max-w-[52ch] text-lg leading-snug whitespace-pre-line min-[60rem]:text-xl">
          {{ t('home.hero.lead') }}
        </p>
        <div class="flex flex-wrap gap-3 min-[60rem]:self-center">
          <a href="#projects" class="slab-button bg-signal flex-1 whitespace-nowrap text-white md:flex-none">
            {{ t('home.hero.projects') }}
          </a>
          <a href="#contacts" class="slab-button bg-ink flex-1 whitespace-nowrap text-white md:flex-none">
            {{ t('home.hero.contacts') }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
