import {
  siClaudecode,
  siDocker,
  siGithubactions,
  siNestjs,
  siNginx,
  siNuxt,
  siPinia,
  siPostgresql,
  siPrisma,
  siPwa,
  siRabbitmq,
  siRedis,
  siSass,
  siSentry,
  siSocketdotio,
  siStorybook,
  siTailwindcss,
  siTypeorm,
  siTypescript,
  siVite,
  siVitest,
  siVuedotjs,
} from 'simple-icons'

import type { TContact, TExperience, TProject, TSkill, TSkillGroup } from '~/types/portfolio'

// FSD and Playwright have no icon in simple-icons
const LAYERS_ICON =
  'M12 1 1 7l11 6 11-6zM3.5 10.4 1 11.8l11 6 11-6-2.5-1.4-8.5 4.7zM3.5 15.2 1 16.6l11 6 11-6-2.5-1.4-8.5 4.7z'
const MASK_ICON = 'M3 4q9 4 18 0v8q0 8-9 10-9-2-9-10zM10.2 11q-2-3-4.2 0zM18 11q-2.2-3-4.2 0zM7 14q5 6 10 0z'

export const PROJECTS: TProject[] = [
  {
    id: 'castleKeepers',
    screenshot: 'castle-keepers',
    links: [
      { id: 'game', url: 'https://castlekeepersgame.com' },
      { id: 'channel', url: 'https://t.me/castle_keepers' },
      { id: 'bot', url: 'https://t.me/CastleKeepersBot' },
    ],
  },
  {
    id: 'vueUseApiCall',
    facade: 'fins',
    links: [{ id: 'source', url: 'https://github.com/neew-gen/vue-use-api-call' }],
  },
  {
    id: 'portfolio',
    facade: 'bands',
    links: [{ id: 'source', url: 'https://github.com/neew-gen/portfolio' }],
  },
]

export const SKILL_GROUPS: TSkillGroup[] = ['frontend', 'backend', 'tools']

export const SKILLS: TSkill[] = [
  { name: 'Vue 3', group: 'frontend', icon: siVuedotjs.path, note: 'vue' },
  { name: 'TypeScript', group: 'frontend', icon: siTypescript.path, note: 'typescript' },
  { name: 'NestJS', group: 'backend', icon: siNestjs.path, note: 'nest' },
  { name: 'Pinia', group: 'frontend', icon: siPinia.path, note: 'pinia' },
  { name: 'Vite', group: 'tools', icon: siVite.path, note: 'vite' },
  { name: 'PostgreSQL', group: 'backend', icon: siPostgresql.path, note: 'postgresql' },
  { name: 'Nuxt', group: 'frontend', icon: siNuxt.path, note: 'nuxt' },
  { name: 'Docker', group: 'tools', icon: siDocker.path, note: 'docker' },
  { name: 'Tailwind', group: 'frontend', icon: siTailwindcss.path, note: 'tailwind' },
  { name: 'TypeORM', group: 'backend', icon: siTypeorm.path, note: 'typeorm' },
  { name: 'Vitest', group: 'tools', icon: siVitest.path, note: 'vitest' },
  { name: 'Redis', group: 'backend', icon: siRedis.path, note: 'redis' },
  { name: 'Storybook', group: 'frontend', icon: siStorybook.path, note: 'storybook' },
  { name: 'Socket.io', group: 'backend', icon: siSocketdotio.path, note: 'socketio' },
  { name: 'GitHub Actions', group: 'tools', icon: siGithubactions.path, note: 'githubActions' },
  { name: 'PWA', group: 'frontend', icon: siPwa.path, note: 'pwa' },
  { name: 'Prisma', group: 'backend', icon: siPrisma.path, note: 'prisma' },
  { name: 'Nginx', group: 'tools', icon: siNginx.path, note: 'nginx' },
  { name: 'FSD', group: 'frontend', icon: LAYERS_ICON, note: 'fsd' },
  { name: 'RabbitMQ', group: 'backend', icon: siRabbitmq.path, note: 'rabbitmq' },
  { name: 'Playwright', group: 'tools', icon: MASK_ICON, note: 'playwright' },
  { name: 'SCSS', group: 'frontend', icon: siSass.path, note: 'scss' },
  { name: 'Sentry', group: 'tools', icon: siSentry.path, note: 'sentry' },
  { name: 'Claude Code', group: 'tools', icon: siClaudecode.path, note: 'claudeCode' },
]

export const EXPERIENCE: TExperience[] = [
  {
    id: 'castleKeepers',
    start: '2022-01',
    stack:
      'TypeScript, Vue 3, Vite, Pinia, Tailwind, PWA, VueUse, TipTap, NestJS, TypeORM, PostgreSQL, Redis, Bull, Socket.io, Jest, Vitest, Playwright, Docker, Nginx, GitHub Actions, S3, Claude Code',
  },
  {
    id: 'vesna',
    start: '2025-06',
    end: '2026-11',
    stack: 'TypeScript, Vue, Vue Router, Vuex, Pinia, SCSS, Tailwind, Axios, GitLab, Docker, Storybook, FSD',
  },
  {
    id: 'mmso',
    start: '2023-09',
    end: '2025-04',
    stack:
      'TypeScript, Vue, Vue Router, Vuex, Pinia, SCSS, Tailwind, Axios, Vuelidate, TinyMCE, Webpack, Storybook, NestJS, PostgreSQL, Prisma, RabbitMQ, Docker, GitLab',
  },
  {
    id: 'eclipse',
    start: '2021-04',
    end: '2023-08',
    stack: 'JavaScript, Vue, Nuxt, Vue Router, Vuex, SCSS, Axios, Webpack, Keycloak, GitLab',
  },
  {
    id: 'upwork',
    start: '2020-04',
    end: '2021-04',
    stack: 'JavaScript, Vue, Vue Router, Vuex, SCSS, Bootstrap, Chart.js, Firebase, Axios, GitHub',
  },
]

export const CONTACTS: TContact[] = [
  { id: 'telegram', text: '@gena1337', url: 'https://t.me/gena1337' },
  { id: 'github', text: 'neew-gen', url: 'https://github.com/neew-gen' },
  { id: 'email', text: 'gennadi.tretyakov@gmail.com', url: 'mailto:gennadi.tretyakov@gmail.com' },
]
