import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeAgentRules from '~/components/home/AgentRules.vue'

describe('HomeAgentRules', () => {
  it.each([
    { route: '/', title: 'I bring quality with me', firstStep: 'I ask the team', teamRules: 'Your rules come first' },
    {
      route: '/ru',
      title: 'Качество беру с\u00A0собой',
      firstStep: 'Спрошу команду',
      teamRules: 'Ваши правила главнее',
    },
  ])('explains how to join a team project on $route', async ({ route, title, firstStep, teamRules }) => {
    const wrapper = await mountSuspended(HomeAgentRules, { route })
    const steps = wrapper.get('ol').findAll('li')

    expect(wrapper.get('h2').text()).toBe(title)
    expect(steps).toHaveLength(5)
    expect(steps.at(0)!.text()).toContain(firstStep)
    expect(wrapper.text()).toContain(teamRules)
  })

  it('names the skills and links to the whole set', async () => {
    const wrapper = await mountSuspended(HomeAgentRules, { route: '/' })

    expect(wrapper.findAll('dt').map((name) => name.text())).toEqual([
      'sdd',
      'root-cause',
      'quality-gate',
      'branch-review',
      'security-check',
      'performance-check',
    ])
    expect(wrapper.get('a').attributes('href')).toBe('https://github.com/neew-gen/agent-soul')
  })
})
