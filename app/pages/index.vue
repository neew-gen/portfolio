<script setup lang="ts">
const { locale, t } = useI18n()

const title = computed(() => t('seo.title'))
const description = computed(() => t('seo.description'))

useHead({ titleTemplate: null })
if (import.meta.server && locale.value === 'en') {
  useHead({ script: [{ key: 'locale-redirect', innerHTML: LOCALE_REDIRECT_SCRIPT, tagPriority: 'critical' }] })
}
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'profile' })
useSchemaOrg([
  defineWebPage({ '@type': 'ProfilePage' }),
  definePerson({
    name: () => t('home.contacts.fullName'),
    alternateName: 'Gennadii Tretiakov',
    jobTitle: () => t('home.hero.role'),
    description: () => t('home.hero.lead'),
    knowsAbout: SKILLS.map(({ name }) => name),
    sameAs: CONTACTS.flatMap(({ url }) => (url.startsWith('https://') ? [url] : [])),
  }),
])
defineOgImage('Portfolio.takumi', { name: t('home.hero.name'), role: t('home.hero.role') }, { alt: title })
</script>

<template>
  <div>
    <main>
      <HomeHero />
      <HomeBelgrade />
      <HomeProjects />
      <HomeSkills />
      <HomeExperience />
    </main>
    <HomeContacts />
  </div>
</template>
