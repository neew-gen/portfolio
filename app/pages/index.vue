<script setup lang="ts">
const { defaultLocale, locale, locales, t } = useI18n()
const { url: siteUrl } = useSiteConfig()

const title = computed(() => t('seo.title'))
const description = computed(() => t('seo.description'))

useHead({ titleTemplate: null })
if (import.meta.server && locale.value === defaultLocale) {
  const prefixedLocales = locales.value.map(({ code }) => code).filter((code) => code !== defaultLocale)
  useHead({
    script: [
      { key: 'locale-redirect', innerHTML: createLocaleRedirectScript(prefixedLocales), tagPriority: 'critical' },
    ],
  })
}
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'profile' })
useSchemaOrg([
  // The page node resolves before the person, so a short '#identity' would not find it
  defineWebPage({ '@type': 'ProfilePage', mainEntity: { '@id': `${siteUrl}/#identity` } }),
  definePerson({
    name: () => t('home.contacts.fullName'),
    alternateName: 'Gennadii Tretiakov',
    jobTitle: () => t('home.hero.role'),
    description: () => t('home.hero.lead'),
    knowsAbout: SKILLS.map(({ name }) => name),
    sameAs: CONTACTS.flatMap(({ url }) => (url.startsWith('https://') ? [url] : [])),
  }),
])
useSectionHash()
defineOgImage('Portfolio.takumi', { name: t('home.hero.name'), role: t('home.hero.role') }, { alt: title })
</script>

<template>
  <div>
    <main>
      <HomeHero />
      <HomeBelgrade />
      <HomeApproach />
      <HomeAgentRules />
      <HomeSkills />
      <HomeProjects />
      <HomeExperience />
    </main>
    <HomeContacts />
  </div>
</template>
