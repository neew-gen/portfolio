import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeBelgrade from '~/components/home/Belgrade.vue'

describe('HomeBelgrade', () => {
  it('counts visited buildings and shows them before the planned ones', async () => {
    const wrapper = await mountSuspended(HomeBelgrade, { route: '/' })
    const visited = BUILDINGS.filter(({ isVisited }) => isVisited)
    const statuses = wrapper.findAll('li').map((item) => (item.text().includes('Visited') ? 'visited' : 'planned'))

    expect(wrapper.text()).toContain(
      `I’ve been to ${visited.length}\u00A0of\u00A0${BUILDINGS.length}\u00A0tower\u00A0blocks`,
    )
    expect(statuses).toEqual([
      ...visited.map(() => 'visited'),
      ...Array(BUILDINGS.length - visited.length).fill('planned'),
    ])
  })

  it('gives every building a photo description and its own place on the map', async () => {
    const wrapper = await mountSuspended(HomeBelgrade, { route: '/' })
    const items = wrapper.findAll('li')

    expect(items).toHaveLength(BUILDINGS.length)
    items.forEach((item, index) => {
      const mapLink = item.findAll('a').find((link) => link.text() === 'on the map')
      expect(item.get('img').attributes('alt')).not.toBe('')
      expect(mapLink?.attributes('href')).toContain(BUILDINGS[index]!.coordinates)
    })
  })

  it('credits the author and licence of borrowed photos only', async () => {
    const wrapper = await mountSuspended(HomeBelgrade, { route: '/' })

    wrapper.findAll('li').forEach((item, index) => {
      const { credit } = BUILDINGS[index]!.photo
      const links = item.findAll('a').map((link) => link.attributes('href'))
      expect(links.slice(1)).toEqual(credit ? [credit.url, credit.licenseUrl] : [])
    })
  })
})
