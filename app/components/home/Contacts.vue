<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <footer>
    <UiSection id="contacts" :title="t('home.contacts.title')" class="bg-signal text-white [--focus-color:white]">
      <p class="mb-10 text-2xl font-bold md:text-3xl">{{ t('home.contacts.fullName') }}</p>
      <dl class="flex flex-col gap-8 lg:flex-row lg:justify-between">
        <div v-for="{ id, text, url } in CONTACTS" :key="id">
          <dt class="text-lg">{{ t(`home.contacts.${id}`) }}</dt>
          <dd class="font-display text-3xl font-extrabold md:text-4xl xl:text-5xl">
            <a
              :href="url"
              :target="url.startsWith('https://') ? '_blank' : undefined"
              rel="me noopener"
              class="hover:underline"
              >{{ text }}</a
            >
          </dd>
        </div>
      </dl>
    </UiSection>
  </footer>
</template>
