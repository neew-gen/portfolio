import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeSkills from '~/components/home/Skills.vue'

describe('HomeSkills', () => {
  it('lights only the windows of the chosen group', async () => {
    const wrapper = await mountSuspended(HomeSkills, { route: '/' })
    const litNames = () => wrapper.findAll('[data-lit="true"]').map((item) => item.text())
    const choose = (name: string) =>
      wrapper
        .findAll('button')
        .find((button) => button.text() === name)!
        .trigger('click')

    expect(litNames()).toEqual(SKILLS.filter(({ group }) => group === 'ai').map(({ name }) => name))
    expect(litNames()).toContain('Claude Code')
    expect(SKILLS.slice(0, litNames().length).map(({ name }) => name)).toEqual(litNames())

    await choose('Backend')
    expect(litNames()).toEqual(SKILLS.filter(({ group }) => group === 'backend').map(({ name }) => name))
    expect(wrapper.findAll('[aria-pressed="true"]').map((button) => button.text())).toEqual(['Backend'])

    await choose('All')
    expect(litNames()).toHaveLength(SKILLS.length)
  })

  it('opens a note about its own skill from every window', async () => {
    const wrapper = await mountSuspended(HomeSkills, { route: '/' })
    const windows = wrapper.findAll('[data-lit]')
    const notes = windows.map((item) => wrapper.get(`#${item.attributes('popovertarget')}`))

    expect(windows.map((item) => item.text())).toEqual(SKILLS.map(({ name }) => name))
    expect(notes.map((note) => note.get('h3').text())).toEqual(SKILLS.map(({ name }) => name))
    expect(new Set(notes.map((note) => note.get('p').text())).size).toBe(SKILLS.length)
    for (const note of notes) {
      expect(note.get('button').attributes()).toMatchObject({
        popovertarget: note.attributes('id'),
        popovertargetaction: 'hide',
      })
    }
  })
})
