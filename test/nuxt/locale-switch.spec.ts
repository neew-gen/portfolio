import { mountSuspended } from '@nuxt/test-utils/runtime'

import LayoutLocaleSwitch from '~/components/layout/LocaleSwitch.vue'

describe('LayoutLocaleSwitch', () => {
  it('links to the same addresses the server rendered, without query and hash', async () => {
    const wrapper = await mountSuspended(LayoutLocaleSwitch, { route: '/?utm_source=telegram#skills' })

    expect(wrapper.findAll('a').map((link) => link.attributes('href'))).toEqual(['/', '/ru'])
  })

  it.each([
    { route: '/', current: 'EN English' },
    { route: '/ru', current: 'RU Русский' },
  ])('marks $current as current on $route', async ({ route, current }) => {
    const wrapper = await mountSuspended(LayoutLocaleSwitch, { route })

    expect(wrapper.findAll('[aria-current="true"]').map((link) => link.attributes('aria-label'))).toEqual([current])
  })

  it('remembers the language only after a click', async () => {
    const wrapper = await mountSuspended(LayoutLocaleSwitch, { route: '/' })
    expect(document.cookie).not.toContain(LOCALE_COOKIE)

    await wrapper.get('[aria-label="RU Русский"]').trigger('click')
    await vi.waitFor(() => expect(document.cookie).toContain(`${LOCALE_COOKIE}=ru`))
  })
})
