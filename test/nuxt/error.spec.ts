import { mountSuspended } from '@nuxt/test-utils/runtime'

import type { NuxtError } from '#app'
import ErrorPage from '~/error.vue'

describe('error page', () => {
  it.each([
    { status: 404, title: 'This page does not exist' },
    { status: 500, title: 'Something broke' },
  ])('explains error $status', async ({ status, title }) => {
    const wrapper = await mountSuspended(ErrorPage, { props: { error: { status } as NuxtError }, route: '/' })

    expect(wrapper.get('h1').text()).toBe(title)
    expect(wrapper.text()).toContain(String(status))
  })
})
