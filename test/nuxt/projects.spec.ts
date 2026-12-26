import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeProjects from '~/components/home/Projects.vue'

describe('HomeProjects', () => {
  it('shows every project with its links', async () => {
    const wrapper = await mountSuspended(HomeProjects, { route: '/' })
    const cards = wrapper.findAll('article')

    expect(cards.map((card) => card.get('h3').text())).toEqual([
      'Castle Keepers',
      'Application No. 3000',
      'vue-use-api-call',
      'This site',
      'Julia Kupina',
    ])
    expect(cards.map((card) => card.findAll('a').map((link) => link.attributes('href')))).toEqual(
      PROJECTS.map(({ links }) => links.map(({ url }) => url)),
    )
  })

  it.each([
    {
      route: '/',
      alts: ['Castle Keepers: main screen', 'Application No. 3000: main screen', 'Julia Kupina: main screen'],
      lang: 'en',
    },
    {
      route: '/ru',
      alts: ['Castle Keepers: главный экран', 'Отклик № 3000: главный экран', 'Julia Kupina: главный экран'],
      lang: 'ru',
    },
  ])('shows the site screens in the language of $route', async ({ route, alts, lang }) => {
    const wrapper = await mountSuspended(HomeProjects, { route })
    const images = wrapper.findAll('img')

    expect(images.map((image) => image.attributes('alt'))).toEqual(alts)
    expect(images.map((image) => image.attributes('src'))).toEqual([
      expect.stringContaining(`castle-keepers-${lang}`),
      expect.stringContaining(`application-3000-${lang}`),
      expect.stringContaining(`julia-kupina-${lang}`),
    ])
  })
})
