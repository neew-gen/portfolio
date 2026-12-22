import { existsSync, readFileSync, writeFileSync } from 'node:fs'

import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  LevelFormat,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
} from 'docx'
import { strFromU8, unzipSync } from 'fflate'

import en from '../i18n/locales/en.ts'
import ru from '../i18n/locales/ru.ts'
import { AGENT_RULES_URL, CONTACTS, EXPERIENCE, PROJECTS, SKILL_GROUPS, SKILLS } from '../app/utils/portfolio.ts'

type TJob = {
  title: string
  start: string
  end?: string
  stack: string
  content: Paragraph[]
}

type TResume = {
  file: string
  messages: typeof en
  location: string
  summary: string
  castleKeepers: {
    builder: {
      role: string
      workflow: string
      trustTitle: string
      trust: string[]
      shippedTitle: string
      shipped: string[]
      community: string
    }
    developer: { role: string; points: string[] }
  }
  agentRules: string
  education: string
  languages: string
  portfolioTitle: string
  present: string
  stack: string
  months: string[]
  headings: {
    summary: string
    skills: string
    experience: string
    projects: string
    education: string
    languages: string
  }
}

const SITE_URL = 'https://gennadiy-tretyakov.com'
const FONT = 'Arial'
const CONTENT_WIDTH = 11906 - 2 * 1080

const BUILDER = {
  start: '2025-10',
  stack:
    'Claude Code, GitHub Spec Kit, MCP, TypeScript, Vue 3, NestJS, PostgreSQL, Redis, Vitest, Jest, Playwright, Docker, Nginx, GitHub Actions, Grafana, Loki',
}
const DEVELOPER = {
  start: '2022-01',
  end: '2025-09',
  stack:
    'TypeScript, Vue 3, Vite, Pinia, Tailwind, PWA, VueUse, TipTap, NestJS, TypeORM, PostgreSQL, Redis, Bull, Socket.io, Jest, Vitest, Docker, Nginx, S3',
}

const RESUMES: TResume[] = [
  {
    file: 'resume.docx',
    messages: en,
    location: 'Belgrade, Serbia',
    summary:
      'AI-first product builder: I build whole products, from backend to UI, with Claude Code agents. I set the tasks, build the system of rules and checks around the agents, and own the result. Behind it are 6+ years of commercial fullstack development with Vue.js, TypeScript and NestJS.',
    castleKeepers: {
      builder: {
        role: 'Founder / AI-first product builder',
        workflow:
          'I develop the game with spec-driven development (SDD) on GitHub Spec Kit. The agent asks me about the requirements and writes a spec with success, error and edge-case scenarios, then a plan and tasks. Claude Code agents write the code, while I run 2-3 tasks in parallel, each in its own session. The agents follow a harness of 450+ rules across 45 files and a set of skills, and a code index over MCP saves them tokens.',
        trustTitle: 'Why I trust the agents’ code',
        trust: [
          '2,200+ unit tests and 950+ Playwright e2e tests in five browsers: Chrome, Firefox, Safari and iPhone and Android screens, which also covers responsive layout',
          'A quality gate after every task: dead code removal, complexity, duplication, mutation testing of changed code',
          'Multi-pass agent review of the branch: correctness, security, race conditions, regressions',
          'Agents regularly hunt for race conditions that could credit money or items twice. A race found gets closed with an e2e test of two simultaneous requests',
          'I work out screen designs with Claude: we gather options, I pick the best one, then I go through every screen by eye and send it back for rework',
          'Changes in critical zones - combat, money, economy - are not committed without me. The agent commits everything else itself',
        ],
        shippedTitle: 'Shipped with agents',
        shipped: [
          'Integrated Robokassa payments',
          'Launched a Telegram bot, Telegram Mini App and VK Web App',
          'Set up CI/CD to a VPS and monitoring with Grafana, Loki and Promtail',
          'Migrated the application and PostgreSQL from a Russian host to an overseas VPS',
          'Delivered full localization and an in-product system of hints and onboarding with stat formulas',
        ],
        community: 'I also run the game channel and coordinate the designer.',
      },
      developer: {
        role: 'Founder / Fullstack Developer',
        points: [
          'Built and evolved a browser MMORPG in a TypeScript monorepo with types shared across frontend and backend',
          'Implemented core game systems: missions, combat, army, buildings, inventory, PvP raids, group missions, guilds and trading',
          'Designed game mechanics from scratch, refined ideas into specs, shipped features end-to-end, gathered player feedback and iterated',
          'Collected player statistics and used real usage data to design and launch new mechanics',
          'Designed and shipped trade analytics to detect cross-account abuse and rule violations',
          'Set up realtime updates: when the backend finishes a deferred job, the player sees the result right away',
          'Integrated YooKassa payments, emails and push notifications',
          'Covered game logic with unit tests in Jest and Vitest',
        ],
      },
    },
    agentRules: 'A personal set of rules and skills for AI agents that joins a team project with a single file',
    education: 'Yoshkar-Ola College of Architecture and Construction, vocational diploma in Geodesy, 2015',
    languages: 'Russian (native), English (B1)',
    portfolioTitle: 'Portfolio website',
    present: 'Present',
    stack: 'Stack',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    headings: {
      summary: 'Summary',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      languages: 'Languages',
    },
  },
  {
    file: 'resume-ru.docx',
    messages: ru,
    location: 'Белград, Сербия',
    summary:
      'AI-first product builder: собираю продукты целиком, от бэкенда до интерфейса, с агентами Claude Code. Я ставлю задачи, строю вокруг агентов систему правил и проверок и отвечаю за результат. За этим стоят 6+ лет коммерческой fullstack-разработки на Vue.js, TypeScript и NestJS.',
    castleKeepers: {
      builder: {
        role: 'Основатель / AI-first product builder',
        workflow:
          'Развиваю игру по spec-driven development (SDD) на GitHub Spec Kit. Агент задаёт мне вопросы по требованиям и пишет спеку со сценариями успеха, ошибок и крайних случаев, затем план и задачи. Код пишут агенты Claude Code, а я веду 2-3 задачи параллельно, каждую в своей сессии. Агентов ведёт harness: 450+ правил в 45 файлах и набор навыков, а индекс кода через MCP экономит им токены.',
        trustTitle: 'Почему я доверяю коду агентов',
        trust: [
          '2200+ юнит-тестов и 950+ e2e-тестов на Playwright в пяти браузерах: Chrome, Firefox, Safari и экраны iPhone и Android - так проверяется и адаптив',
          'Quality gate после каждой задачи: удаление неиспользуемого кода, сложность, дубли, мутационное тестирование изменённого кода',
          'Ревью ветки агентом в несколько проходов: корректность, безопасность, гонки, регрессии',
          'Агенты регулярно ищут гонки, из-за которых деньги или предметы могут начислиться дважды. Найденную гонку закрывает e2e-тест на два одновременных запроса',
          'Дизайн экранов прорабатываю с Claude: собираем варианты, я выбираю лучший, потом прохожу каждый экран глазами и возвращаю на доработку',
          'Изменения в критических зонах - бой, деньги, экономика - без меня не коммитятся. Остальное агент коммитит сам',
        ],
        shippedTitle: 'Что сделал с агентами',
        shipped: [
          'Подключил оплату через Robokassa',
          'Запустил Telegram-бота, Telegram Mini App и VK Web App',
          'Настроил CI/CD с деплоем на VPS и мониторинг на Grafana, Loki и Promtail',
          'Перенёс приложение и PostgreSQL с российского сервера на зарубежный VPS',
          'Внедрил полную локализацию и систему подсказок и обучения с формулами расчёта характеристик',
        ],
        community: 'Также веду канал по игре и координирую дизайнера.',
      },
      developer: {
        role: 'Основатель / Fullstack-разработчик',
        points: [
          'Разрабатывал и развивал браузерную MMORPG в TypeScript-монорепозитории с общими типами для фронтенда и бэкенда',
          'Реализовал игровую логику: миссии, боевая механика, армия, здания, инвентарь, PvP-набеги, групповые миссии, гильдии, торговля',
          'Продумывал игровые механики с нуля, прорабатывал идеи до спецификации, реализовывал фичи end-to-end, собирал обратную связь и итерировал',
          'Собирал игровую статистику и на данных реальных игроков проектировал и внедрял новые механики',
          'Спроектировал и реализовал аналитику обменов для выявления злоупотреблений между аккаунтами',
          'Сделал обновления в реальном времени: когда бэкенд закончил отложенную задачу, игрок сразу видит результат',
          'Подключил оплату через YooKassa, письма и push-уведомления',
          'Покрывал игровую логику юнит-тестами на Jest и Vitest',
        ],
      },
    },
    agentRules: 'Личный набор правил и навыков для ИИ-агентов, подключается к проекту команды одним файлом',
    education:
      'Йошкар-Олинский архитектурно-строительный колледж, среднее профессиональное образование, геодезия, 2015',
    languages: 'Русский (родной), английский (B1)',
    portfolioTitle: 'Сайт-портфолио',
    present: 'сейчас',
    stack: 'Стек',
    months: ['янв.', 'февр.', 'март', 'апр.', 'май', 'июнь', 'июль', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'],
    headings: {
      summary: 'Обо мне',
      skills: 'Навыки',
      experience: 'Опыт работы',
      projects: 'Проекты',
      education: 'Образование',
      languages: 'Языки',
    },
  },
]

function fingerprint(file: Uint8Array): string {
  return Object.entries(unzipSync(file))
    .filter(([name]) => name !== 'docProps/core.xml')
    .map(([name, content]) => `${name}\n${strFromU8(content).replace(/rId[\w-]+/g, 'rId')}`)
    .sort()
    .join('\n')
}

function heading(text: string): Paragraph {
  return new Paragraph({ text, style: 'section' })
}

function bullet(text: string): Paragraph {
  return new Paragraph({ text, numbering: { reference: 'bullets', level: 0 } })
}

function link(url: string, text = url.replace(/^(https:\/\/|mailto:)/, '')): ExternalHyperlink {
  return new ExternalHyperlink({ link: url, children: [new TextRun({ text, style: 'Hyperlink' })] })
}

function labeled(label: string, text: string): Paragraph {
  return new Paragraph({ children: [new TextRun({ text: `${label}: `, bold: true }), new TextRun(text)] })
}

function contactLine(resume: TResume): Paragraph {
  const telegram = CONTACTS.find(({ id }) => id === 'telegram')!
  const github = CONTACTS.find(({ id }) => id === 'github')!
  const email = CONTACTS.find(({ id }) => id === 'email')!
  const separator = () => new TextRun(' | ')
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 120 },
    children: [
      new TextRun(resume.location),
      separator(),
      link(email.url, email.text),
      separator(),
      link(telegram.url, `Telegram ${telegram.text}`),
      separator(),
      link(SITE_URL),
      separator(),
      link(github.url),
    ],
  })
}

function subheading(text: string): Paragraph {
  return new Paragraph({ style: 'entry', children: [new TextRun({ text, bold: true })] })
}

function castleKeepersJobs({ castleKeepers: { builder, developer }, messages }: TResume): TJob[] {
  const { company } = messages.home.experience.items.castleKeepers
  return [
    {
      ...BUILDER,
      title: `${builder.role}, ${company}`,
      content: [
        new Paragraph(builder.workflow),
        subheading(builder.trustTitle),
        ...builder.trust.map(bullet),
        subheading(builder.shippedTitle),
        ...builder.shipped.map(bullet),
        new Paragraph(builder.community),
      ],
    },
    { ...DEVELOPER, title: `${developer.role}, ${company}`, content: developer.points.map(bullet) },
  ]
}

function employmentJobs(resume: TResume): TJob[] {
  return EXPERIENCE.filter(({ id }) => id !== 'castleKeepers').map(({ id, start, end, stack }) => {
    const { role, company, points } = resume.messages.home.experience.items[id]
    return { title: `${role}, ${company}`, start, end, stack, content: points.map(bullet) }
  })
}

function jobs(resume: TResume): Paragraph[] {
  const formatMonth = (month: string) => {
    const [year, index] = month.split('-')
    return `${resume.months[Number(index) - 1]} ${year}`
  }
  const sortKey = ({ end = '9999' }: TJob) => end
  return [...castleKeepersJobs(resume), ...employmentJobs(resume)]
    .sort((first, second) => sortKey(second).localeCompare(sortKey(first)))
    .flatMap(({ title, start, end, stack, content }, index) => [
      new Paragraph({
        style: index === 0 ? 'entry' : 'job',
        tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_WIDTH }],
        children: [
          new TextRun({ text: title, bold: true }),
          new TextRun(`\t${formatMonth(start)} - ${end ? formatMonth(end) : resume.present}`),
        ],
      }),
      ...content,
      labeled(resume.stack, stack),
    ])
}

function projectList(resume: TResume): Paragraph[] {
  return PROJECTS.flatMap(({ id, links }) => {
    const project = resume.messages.home.projects.items[id]
    const isPortfolio = id === 'portfolio'
    return [
      new Paragraph({
        style: 'entry',
        children: [
          new TextRun({ text: isPortfolio ? resume.portfolioTitle : project.title, bold: true }),
          new TextRun(': '),
          link(isPortfolio ? SITE_URL : links[0]!.url),
        ],
      }),
      new Paragraph(project.description),
      labeled(resume.stack, project.stack),
    ]
  })
}

function skillList(resume: TResume): Paragraph[] {
  return SKILL_GROUPS.map((group) =>
    labeled(
      resume.messages.home.skills.groups[group],
      SKILLS.filter((skill) => skill.group === group)
        .map(({ name }) => name)
        .join(', '),
    ),
  )
}

function createDocument(resume: TResume): Document {
  const { contacts, hero } = resume.messages.home
  return new Document({
    creator: contacts.fullName,
    title: `${contacts.fullName}, ${hero.role}`,
    styles: {
      default: { document: { run: { font: FONT, size: 22 }, paragraph: { spacing: { after: 60, line: 264 } } } },
      paragraphStyles: [
        {
          id: 'Normal',
          name: 'Normal',
          run: { font: FONT, size: 22 },
          paragraph: { spacing: { after: 60, line: 264 } },
        },
        {
          id: 'name',
          name: 'Name',
          basedOn: 'Normal',
          run: { font: FONT, size: 40, bold: true },
          paragraph: { alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 } },
        },
        {
          id: 'role',
          name: 'Role',
          basedOn: 'Normal',
          run: { font: FONT, size: 26 },
          paragraph: { alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 } },
        },
        {
          id: 'section',
          name: 'Section',
          basedOn: 'Normal',
          next: 'Normal',
          run: { font: FONT, size: 26, bold: true, allCaps: true },
          paragraph: {
            keepNext: true,
            outlineLevel: 0,
            spacing: { before: 240, after: 100 },
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, space: 2, color: '000000' } },
          },
        },
        {
          id: 'entry',
          name: 'Entry',
          basedOn: 'Normal',
          run: { font: FONT, size: 22 },
          paragraph: { keepNext: true, spacing: { before: 160, after: 60 } },
        },
        {
          id: 'job',
          name: 'Job',
          basedOn: 'entry',
          run: { font: FONT, size: 22 },
          paragraph: {
            keepNext: true,
            spacing: { before: 360, after: 60 },
            border: { top: { style: BorderStyle.SINGLE, size: 4, space: 10, color: 'A6A6A6' } },
          },
        },
        {
          id: 'summary',
          name: 'Summary',
          basedOn: 'Normal',
          run: { font: FONT, size: 22 },
          paragraph: { spacing: { before: 0, after: 160 } },
        },
      ],
    },
    numbering: {
      config: [
        {
          reference: 'bullets',
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: '•',
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 240 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: { page: { margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } },
        children: [
          new Paragraph({ text: contacts.fullName, style: 'name' }),
          new Paragraph({ text: hero.role, style: 'role' }),
          contactLine(resume),
          heading(resume.headings.summary),
          new Paragraph({ text: resume.summary, style: 'summary' }),
          heading(resume.headings.skills),
          ...skillList(resume),
          new Paragraph({ children: [new TextRun(`${resume.agentRules}: `), link(AGENT_RULES_URL)] }),
          heading(resume.headings.experience),
          ...jobs(resume),
          heading(resume.headings.projects),
          ...projectList(resume),
          heading(resume.headings.education),
          new Paragraph(resume.education),
          heading(resume.headings.languages),
          new Paragraph(resume.languages),
        ],
      },
    ],
  })
}

for (const resume of RESUMES) {
  const output = new URL(`../${resume.file}`, import.meta.url)
  const file = await Packer.toBuffer(createDocument(resume))
  const isChanged = !existsSync(output) || fingerprint(readFileSync(output)) !== fingerprint(file)
  if (isChanged) writeFileSync(output, file)
  console.log(`${resume.file} ${isChanged ? 'updated' : 'is up to date'}`)
}
