import { mountSuspended } from '@nuxt/test-utils/runtime'

import LayoutMusicPlayer from '~/components/layout/MusicPlayer.vue'

describe('LayoutMusicPlayer', () => {
  it('loads Bandcamp only after a click and removes it after the next one', async () => {
    const wrapper = await mountSuspended(LayoutMusicPlayer, { route: '/' })
    const button = wrapper.get('button')
    expect(wrapper.find('iframe').exists()).toBe(false)

    await button.trigger('click')
    expect(wrapper.get('iframe').attributes('src')).toContain('https://bandcamp.com/EmbeddedPlayer/')
    expect(button.attributes('aria-expanded')).toBe('true')

    await button.trigger('click')
    expect(wrapper.find('iframe').exists()).toBe(false)
    expect(button.attributes('aria-expanded')).toBe('false')
  })
})
