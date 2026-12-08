import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeUpdate from '~/components/home/Update.vue'

describe('HomeUpdate', () => {
  it.each([
    { route: '/', title: 'Update', date: 'December 2026', text: 'critical zones' },
    { route: '/ru', title: 'Обновление', date: 'Декабрь 2026', text: 'критических зонах' },
  ])('tells how the owner works with agents on $route', async ({ route, title, date, text }) => {
    const wrapper = await mountSuspended(HomeUpdate, { route })

    expect(wrapper.get('h2').text()).toBe(title)
    expect(wrapper.text()).toContain(date)
    expect(wrapper.text()).toContain('Claude Code')
    expect(wrapper.text()).toContain(text)
    expect(wrapper.findAll('li')).toHaveLength(10)
  })
})
