type TFacade = 'bands' | 'fins'

type TProjectLink = {
  id: 'game' | 'channel' | 'bot' | 'source'
  url: string
}

export type TProject = {
  id: 'castleKeepers' | 'vueUseApiCall' | 'portfolio'
  facade?: TFacade
  screenshot?: string
  links: TProjectLink[]
}

export type TSkillGroup = 'frontend' | 'backend' | 'tools'

export type TSkill = {
  name: string
  group: TSkillGroup
  icon: string
  note:
    | 'vue'
    | 'typescript'
    | 'nest'
    | 'pinia'
    | 'vite'
    | 'postgresql'
    | 'nuxt'
    | 'docker'
    | 'tailwind'
    | 'playwright'
    | 'fsd'
    | 'rabbitmq'
    | 'scss'
    | 'sentry'
    | 'claudeCode'
    | 'typeorm'
    | 'vitest'
    | 'redis'
    | 'storybook'
    | 'socketio'
    | 'githubActions'
    | 'pwa'
    | 'prisma'
    | 'nginx'
}

export type TExperience = {
  id: 'castleKeepers' | 'vesna' | 'mmso' | 'eclipse' | 'upwork'
  start: string
  end?: string
  stack: string
}

export type TContact = {
  id: 'telegram' | 'github' | 'email'
  text: string
  url: string
}
