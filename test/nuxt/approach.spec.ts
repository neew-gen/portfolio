import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeApproach from '~/components/home/Approach.vue'

describe('HomeApproach', () => {
  it.each([
    { route: '/', current: '2025 – now', name: 'AI-first development' },
    { route: '/ru', current: '2025 – сейчас', name: 'AI-first разработка' },
  ])('tells the AI-first story with five stages on $route', async ({ route, current, name }) => {
    const wrapper = await mountSuspended(HomeApproach, { route })
    const story = wrapper.get('article')

    expect(wrapper.get('h2').text()).toBe('AI-first')
    expect(story.get('h3').text()).toBe(name)
    expect(story.text()).toContain(current)
    expect(story.findAll('ol').at(0)!.findAll('li')).toHaveLength(5)
    expect(story.get('a[href="https://julia-kupina.com"]').text()).toBe('Julia Kupina')
    expect(story.text()).not.toContain('{designer}')
    expect(story.text()).toMatch(/up to 14 days|до 14 дней/)
    expect(story.text()).toContain('Telegram Stars')
    expect(story.text()).toContain('spec-driven development (SDD)')
    expect(story.text()).toMatch(/2,?200\+ .+ 950\+/)
    expect(story.text()).not.toContain('Cursor')
    expect(story.text()).not.toMatch(/1,?100\+|460\+|39 /)
  })
})
