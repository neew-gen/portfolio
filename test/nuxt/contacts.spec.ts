import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeContacts from '~/components/home/Contacts.vue'

describe('HomeContacts', () => {
  it('opens sites in a new tab and email in place', async () => {
    const wrapper = await mountSuspended(HomeContacts, { route: '/' })
    const links = wrapper.findAll('a').map((link) => [link.attributes('href'), link.attributes('target')])

    expect(links).toEqual([
      ['https://t.me/gena1337', '_blank'],
      ['https://github.com/neew-gen', '_blank'],
      ['mailto:gennadi.tretyakov@gmail.com', undefined],
    ])
  })
})
