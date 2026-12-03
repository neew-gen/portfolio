import { mountSuspended } from '@nuxt/test-utils/runtime'

import UiSection from '~/components/ui/Section.vue'

describe('UiSection', () => {
  it('names the region after its heading and shows the content', async () => {
    const wrapper = await mountSuspended(UiSection, {
      props: { id: 'talks', title: 'Talks' },
      slots: { default: () => 'Nothing yet' },
    })
    const heading = wrapper.get('h2')

    expect(heading.text()).toBe('Talks')
    expect(wrapper.get('section').attributes()).toMatchObject({
      id: 'talks',
      'aria-labelledby': heading.attributes('id'),
    })
    expect(wrapper.text()).toContain('Nothing yet')
  })
})
