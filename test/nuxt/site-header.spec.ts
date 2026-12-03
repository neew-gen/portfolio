import { mountSuspended } from '@nuxt/test-utils/runtime'

import LayoutSiteHeader from '~/components/layout/SiteHeader.vue'

describe('LayoutSiteHeader', () => {
  it.each([
    { route: '/', label: 'Page sections', names: ['Projects', 'Skills', 'Experience', 'Contacts'] },
    { route: '/ru', label: 'Разделы страницы', names: ['Проекты', 'Навыки', 'Опыт', 'Контакты'] },
  ])('links to the sections in the language of $route', async ({ route, label, names }) => {
    const wrapper = await mountSuspended(LayoutSiteHeader, { route })
    const links = wrapper.get(`nav[aria-label="${label}"]`).findAll('a')

    expect(links.map((link) => link.text())).toEqual(names)
    expect(links.map((link) => link.attributes('href'))).toEqual(['#projects', '#skills', '#experience', '#contacts'])
  })
})
