import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeExperience from '~/components/home/Experience.vue'

describe('HomeExperience', () => {
  it.each([
    { route: '/', current: '2022 – now', point: 'Covered game logic with unit tests' },
    { route: '/ru', current: '2022 – сейчас', point: 'Покрывал игровую логику юнит-тестами' },
  ])('lists jobs with their period, duties and stack on $route', async ({ route, current, point }) => {
    const wrapper = await mountSuspended(HomeExperience, { route })
    const jobs = wrapper.findAll('ol > li')

    expect(jobs).toHaveLength(EXPERIENCE.length)
    expect(jobs[0]!.text()).toContain(current)
    expect(jobs[0]!.text()).toContain(point)
    expect(jobs[0]!.text()).not.toContain('Claude Code')
    jobs.forEach((job, index) => {
      expect(job.get('h3').text()).not.toBe('')
      expect(job.findAll('li').length).toBeGreaterThan(0)
      expect(job.text()).toContain(EXPERIENCE[index]!.stack)
    })
  })
})
