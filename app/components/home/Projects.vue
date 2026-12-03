<script setup lang="ts">
const { t, locale } = useI18n()
</script>

<template>
  <UiSection id="projects" :title="t('home.projects.title')" class="bg-concrete-light">
    <div class="grid gap-x-10 gap-y-16 lg:grid-cols-12">
      <article
        v-for="({ id, facade, screenshot, links }, index) in PROJECTS"
        :key="id"
        :class="index === 0 ? 'lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-x-10' : 'lg:col-span-6'"
      >
        <NuxtImg
          v-if="screenshot"
          :src="`/projects/${screenshot}-${locale}.webp`"
          :alt="t('home.projects.screenshotAlt', { title: t(`home.projects.items.${id}.title`) })"
          width="2000"
          height="1126"
          sizes="100vw lg:66vw"
          loading="lazy"
          class="border-ink h-auto w-full border-4 lg:col-span-8"
        />
        <div v-else aria-hidden="true" class="concrete h-64 md:h-80" :class="`facade-${facade}`" />
        <div class="mt-6" :class="{ 'lg:col-span-4 lg:mt-0 lg:self-end': index === 0 }">
          <h3 class="font-display text-5xl leading-none font-black uppercase lg:text-6xl">
            {{ t(`home.projects.items.${id}.title`) }}
          </h3>
          <p class="mt-4 max-w-[46ch] text-lg leading-snug">{{ t(`home.projects.items.${id}.description`) }}</p>
          <p class="mt-4 font-bold">{{ t(`home.projects.items.${id}.stack`) }}</p>
          <ul class="mt-6 flex flex-wrap gap-3">
            <li v-for="(link, linkIndex) in links" :key="link.id">
              <NuxtLink
                :to="link.url"
                target="_blank"
                class="slab-button text-white"
                :class="index === 0 && linkIndex === 0 ? 'bg-signal' : 'bg-ink'"
              >
                {{ t(`home.projects.links.${link.id}`) }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </article>
    </div>
  </UiSection>
</template>
