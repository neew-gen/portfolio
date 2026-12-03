import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeProjects from '~/components/home/Projects.vue'

describe('HomeProjects', () => {
  it('shows every project with its links', async () => {
    const wrapper = await mountSuspended(HomeProjects, { route: '/' })
    const cards = wrapper.findAll('article')

    expect(cards.map((card) => card.get('h3').text())).toEqual(['Castle Keepers', 'vue-use-api-call', 'This site'])
    expect(cards.map((card) => card.findAll('a').map((link) => link.attributes('href')))).toEqual(
      PROJECTS.map(({ links }) => links.map(({ url }) => url)),
    )
  })

  it.each([
    { route: '/', alt: 'Castle Keepers: main screen', file: 'castle-keepers-en' },
    { route: '/ru', alt: 'Castle Keepers: главный экран', file: 'castle-keepers-ru' },
  ])('shows the game screen in the language of $route', async ({ route, alt, file }) => {
    const wrapper = await mountSuspended(HomeProjects, { route })
    const images = wrapper.findAll('img')

    expect(images.map((image) => image.attributes('alt'))).toEqual([alt])
    expect(images[0]!.attributes('src')).toContain(file)
  })
})
