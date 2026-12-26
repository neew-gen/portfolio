type TFacade = 'bands' | 'fins'

type TProjectLink = {
  id: 'game' | 'channel' | 'bot' | 'site' | 'source'
  url: string
}

export type TProject = {
  id: 'castleKeepers' | 'application3000' | 'vueUseApiCall' | 'portfolio' | 'juliaKupina'
  facade?: TFacade
  screenshot?: string
  links: TProjectLink[]
}

export type TSkillGroup = 'ai' | 'frontend' | 'backend' | 'tools'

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
    | 'specKit'
    | 'mcp'
    | 'harness'
    | 'qualityGate'
    | 'agentReview'
    | 'subagents'
    | 'typeorm'
    | 'vitest'
    | 'redis'
    | 'storybook'
    | 'socketio'
    | 'githubActions'
    | 'pwa'
    | 'prisma'
    | 'nginx'
    | 'react'
    | 'next'
    | 'supabase'
    | 'phaser'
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
