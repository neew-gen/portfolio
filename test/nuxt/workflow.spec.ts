import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeWorkflow from '~/components/home/Workflow.vue'

describe('HomeWorkflow', () => {
  it.each([
    {
      route: '/',
      words: ['Requirements', 'Spec', 'Code', 'Checks', 'Auto-commit', 'Review', 'Testing', 'Fix', 'Harness', 'Rule'],
      actors: ['agent', 'agent', 'agent', 'agent', 'agent', 'me', 'me', 'agent', 'training', 'training'],
    },
    {
      route: '/ru',
      words: [
        'Требования',
        'Спека',
        'Код',
        'Проверки',
        'Автокоммит',
        'Ревью',
        'Тест',
        'Исправление',
        'Harness',
        'Правило',
      ],
      actors: ['агент', 'агент', 'агент', 'агент', 'агент', 'я', 'я', 'агент', 'обучение', 'обучение'],
    },
  ])('shows one word and who does it on every step on $route', async ({ route, words, actors }) => {
    const wrapper = await mountSuspended(HomeWorkflow, { route })
    const notes = wrapper.findAll('[popover]')

    expect(notes.map((note) => note.get('h4').text())).toEqual(words)
    expect(notes.map((note) => note.get('p').text())).toEqual(actors)
  })

  it('explains every step in its own note', async () => {
    const wrapper = await mountSuspended(HomeWorkflow, { route: '/' })
    const notes = wrapper.findAll('[popover]').map((note) => note.findAll('p').at(1)!.text())

    expect(notes).toHaveLength(10)
    expect(new Set(notes).size).toBe(10)
  })
})
