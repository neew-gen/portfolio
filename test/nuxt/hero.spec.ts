import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeHero from '~/components/home/Hero.vue'

describe('HomeHero', () => {
  it.each([
    { route: '/', name: 'Gennadiy', role: 'AI-first product builder', tower: 'Toblerone tower' },
    { route: '/ru', name: 'Геннадий', role: 'AI-first product builder', tower: 'Башня «Таблерон»' },
  ])('introduces the owner and leads to projects and contacts on $route', async ({ route, name, role, tower }) => {
    const wrapper = await mountSuspended(HomeHero, { route })

    expect(wrapper.get('h1').text()).toBe(name)
    expect(wrapper.text()).toContain(role)
    expect(wrapper.get('[role="img"]').html()).toContain(tower)
    expect(wrapper.findAll('a').map((link) => link.attributes('href'))).toEqual(['#projects', '#contacts'])
  })
})
