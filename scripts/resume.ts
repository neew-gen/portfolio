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
import { CONTACTS, EXPERIENCE, PROJECTS, SKILL_GROUPS, SKILLS } from '../app/utils/portfolio.ts'

type TResume = {
  file: string
  messages: typeof en
  location: string
  summary: string[]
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

const RESUMES: TResume[] = [
  {
    file: 'resume.docx',
    messages: en,
    location: 'Belgrade, Serbia',
    summary: [
      'Fullstack developer with 6+ years of commercial experience, focused on Vue.js, TypeScript and NestJS. I ship features end-to-end, from UI and API contracts to production infrastructure, and I care about quality.',
      'I build Castle Keepers with Claude Code and manage the agents as full-fledged developers on my team: every change goes through 1,100+ unit tests, 460+ Playwright end-to-end tests, quality checks and code review, I click through every result by hand, and changes in the critical zones I have marked myself are never committed without my approval.',
    ],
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
    summary: [
      'Fullstack-разработчик с коммерческим опытом 6+ лет, специализация: Vue.js, TypeScript и NestJS. Делаю фичи целиком, от интерфейса и API-контрактов до продакшен-инфраструктуры, и забочусь о качестве.',
      'Castle Keepers разрабатываю с Claude Code и управляю агентами как полноценными разработчиками в команде: каждая правка проходит 1100+ юнит-тестов, 460+ e2e-тестов на Playwright, проверки качества и ревью, каждый результат я прокликиваю руками, а изменения в критических зонах, которые я отметил сам, без меня не коммитятся.',
    ],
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

function jobs(resume: TResume): Paragraph[] {
  const formatMonth = (month: string) => {
    const [year, index] = month.split('-')
    return `${resume.months[Number(index) - 1]} ${year}`
  }
  return EXPERIENCE.flatMap(({ id, start, end, stack }, index) => {
    const job = resume.messages.home.experience.items[id]
    const period = `${formatMonth(start)} – ${end ? formatMonth(end) : resume.present}`
    return [
      new Paragraph({
        style: index === 0 ? 'entry' : 'job',
        tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_WIDTH }],
        children: [new TextRun({ text: `${job.role}, ${job.company}`, bold: true }), new TextRun(`\t${period}`)],
      }),
      ...job.points.map(bullet),
      labeled(resume.stack, stack),
    ]
  })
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
          ...resume.summary.map((text) => new Paragraph({ text, style: 'summary' })),
          heading(resume.headings.skills),
          ...skillList(resume),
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
