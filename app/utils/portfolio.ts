import {
  siClaudecode,
  siDocker,
  siGithubactions,
  siModelcontextprotocol,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNuxt,
  siPinia,
  siPostgresql,
  siPrisma,
  siPwa,
  siRabbitmq,
  siReact,
  siRedis,
  siSass,
  siSentry,
  siSocketdotio,
  siStorybook,
  siSupabase,
  siTailwindcss,
  siTypeorm,
  siTypescript,
  siVite,
  siVitest,
  siVuedotjs,
} from 'simple-icons'

import type { TContact, TExperience, TProject, TSkill, TSkillGroup } from '~/types/portfolio'

// FSD, Playwright, Phaser and the agent practices have no icon in simple-icons
const LAYERS_ICON =
  'M12 1 1 7l11 6 11-6zM3.5 10.4 1 11.8l11 6 11-6-2.5-1.4-8.5 4.7zM3.5 15.2 1 16.6l11 6 11-6-2.5-1.4-8.5 4.7z'
const MASK_ICON = 'M3 4q9 4 18 0v8q0 8-9 10-9-2-9-10zM10.2 11q-2-3-4.2 0zM18 11q-2.2-3-4.2 0zM7 14q5 6 10 0z'
const GAMEPAD_ICON =
  'M7 5h10a6 6 0 0 1 6 6v5a3.5 3.5 0 0 1-6.5 1.8L15 15H9l-1.5 2.8A3.5 3.5 0 0 1 1 16v-5a6 6 0 0 1 6-6zM6 8v2H4v2h2v2h2v-2h2v-2H8V8zM15 10v2h2v-2zM18 8v2h2V8z'
const SPEC_ICON = 'M4 1h11l5 5v17H4zM7 12h10v-2H7zM7 16h10v-2H7zM7 20h7v-2H7z'
const RULES_ICON = 'M2 4h3v3H2zM8 4h14v3H8zM2 10.5h3v3H2zM8 10.5h14v3H8zM2 17h3v3H2zM8 17h14v3H8z'
const GATE_ICON = 'M3 3h4v19H3zM17 3h4v19h-4zM7 7h10v3H7z'
const REVIEW_ICON =
  'M10 2a8 8 0 1 0 0 16a8 8 0 1 0 0-16zM10 5a5 5 0 1 1 0 10a5 5 0 1 1 0-10zM15.5 17.6l2.1-2.1 5.4 5.4-2.1 2.1z'
const SUBAGENTS_ICON =
  'M12 2a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM5 16a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM19 16a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM11 7h2v5l6 4-1 1.6-6-3.8-6 3.8-1-1.6 6-4z'

export const DESIGNER = { name: 'Julia Kupina', url: 'https://julia-kupina.com' }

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
    id: 'application3000',
    screenshot: 'application-3000',
    links: [
      { id: 'game', url: 'https://application-3000.gennadiy-tretyakov.com' },
      { id: 'source', url: 'https://github.com/neew-gen/application-3000' },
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
  {
    id: 'juliaKupina',
    screenshot: 'julia-kupina',
    links: [
      { id: 'site', url: DESIGNER.url },
      { id: 'source', url: 'https://github.com/rinvlk/portfolio' },
    ],
  },
]

export const SKILL_GROUPS: TSkillGroup[] = ['ai', 'frontend', 'backend', 'tools']

export const SKILLS: TSkill[] = [
  { name: 'Claude Code', group: 'ai', icon: siClaudecode.path, note: 'claudeCode' },
  { name: 'Spec Kit', group: 'ai', icon: SPEC_ICON, note: 'specKit' },
  { name: 'MCP', group: 'ai', icon: siModelcontextprotocol.path, note: 'mcp' },
  { name: 'Harness', group: 'ai', icon: RULES_ICON, note: 'harness' },
  { name: 'Quality gate', group: 'ai', icon: GATE_ICON, note: 'qualityGate' },
  { name: 'Agent review', group: 'ai', icon: REVIEW_ICON, note: 'agentReview' },
  { name: 'Subagents', group: 'ai', icon: SUBAGENTS_ICON, note: 'subagents' },
  { name: 'Vue 3', group: 'frontend', icon: siVuedotjs.path, note: 'vue' },
  { name: 'TypeScript', group: 'frontend', icon: siTypescript.path, note: 'typescript' },
  { name: 'NestJS', group: 'backend', icon: siNestjs.path, note: 'nest' },
  { name: 'React', group: 'frontend', icon: siReact.path, note: 'react' },
  { name: 'Pinia', group: 'frontend', icon: siPinia.path, note: 'pinia' },
  { name: 'Vite', group: 'tools', icon: siVite.path, note: 'vite' },
  { name: 'PostgreSQL', group: 'backend', icon: siPostgresql.path, note: 'postgresql' },
  { name: 'Nuxt', group: 'frontend', icon: siNuxt.path, note: 'nuxt' },
  { name: 'Docker', group: 'tools', icon: siDocker.path, note: 'docker' },
  { name: 'Next.js', group: 'frontend', icon: siNextdotjs.path, note: 'next' },
  { name: 'Tailwind', group: 'frontend', icon: siTailwindcss.path, note: 'tailwind' },
  { name: 'TypeORM', group: 'backend', icon: siTypeorm.path, note: 'typeorm' },
  { name: 'Vitest', group: 'tools', icon: siVitest.path, note: 'vitest' },
  { name: 'Supabase', group: 'backend', icon: siSupabase.path, note: 'supabase' },
  { name: 'Redis', group: 'backend', icon: siRedis.path, note: 'redis' },
  { name: 'Storybook', group: 'frontend', icon: siStorybook.path, note: 'storybook' },
  { name: 'Socket.io', group: 'backend', icon: siSocketdotio.path, note: 'socketio' },
  { name: 'GitHub Actions', group: 'tools', icon: siGithubactions.path, note: 'githubActions' },
  { name: 'Phaser', group: 'frontend', icon: GAMEPAD_ICON, note: 'phaser' },
  { name: 'PWA', group: 'frontend', icon: siPwa.path, note: 'pwa' },
  { name: 'Prisma', group: 'backend', icon: siPrisma.path, note: 'prisma' },
  { name: 'Nginx', group: 'tools', icon: siNginx.path, note: 'nginx' },
  { name: 'FSD', group: 'frontend', icon: LAYERS_ICON, note: 'fsd' },
  { name: 'RabbitMQ', group: 'backend', icon: siRabbitmq.path, note: 'rabbitmq' },
  { name: 'Playwright', group: 'tools', icon: MASK_ICON, note: 'playwright' },
  { name: 'SCSS', group: 'frontend', icon: siSass.path, note: 'scss' },
  { name: 'Sentry', group: 'tools', icon: siSentry.path, note: 'sentry' },
]

export const AI_FIRST = {
  start: '2025',
  stack: 'Claude Code, GitHub Spec Kit, MCP, NestJS + TypeScript, Vue 3 + Vite, Playwright, Docker, CI/CD',
}

export const AGENT_RULES_URL = 'https://github.com/neew-gen/agent-soul'

export const AGENT_SKILLS = [
  { id: 'sdd', name: 'sdd' },
  { id: 'rootCause', name: 'root-cause' },
  { id: 'qualityGate', name: 'quality-gate' },
  { id: 'branchReview', name: 'branch-review' },
  { id: 'securityCheck', name: 'security-check' },
  { id: 'performanceCheck', name: 'performance-check' },
] as const

export const EXPERIENCE: TExperience[] = [
  {
    id: 'castleKeepers',
    start: '2022-01',
    end: '2025-09',
    stack:
      'TypeScript, Vue 3, Vite, Pinia, Tailwind, PWA, VueUse, TipTap, NestJS, TypeORM, PostgreSQL, Redis, Bull, Socket.io, Jest, Vitest, Docker, Nginx, S3',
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
