import { expect, test } from '@playwright/test'

const collectErrors = (page: import('@playwright/test').Page) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return errors
}

test.describe('visitor with a Russian browser', () => {
  test.use({ locale: 'ru-RU' })

  test('gets the Russian page and keeps a manual choice of English', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/')
    await expect(page).toHaveURL(/\/ru\/?$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Геннадий')

    await page.getByRole('link', { name: 'English' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gennadiy')

    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gennadiy')
    await expect(page).not.toHaveURL(/\/ru/)
    expect(errors).toEqual([])
  })

  test('reaches every section from the menu on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await page.goto('/ru')
    for (const [link, heading] of [
      ['AI-first', 'AI-first'],
      ['Навыки', 'Навыки'],
      ['Проекты', 'Проекты'],
      ['Опыт', 'Опыт'],
      ['Контакты', 'Давайте строить'],
    ]) {
      await page.getByRole('navigation', { name: 'Разделы страницы' }).getByRole('link', { name: link }).click()
      await expect(page.getByRole('heading', { level: 2, name: heading })).toBeInViewport()
    }
  })

  // One load per test: in WebKit, opening the same page again before it hydrates can hang the navigation
  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`has no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/ru')
      await page.evaluate(() => document.fonts.ready)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    })
  }

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 1280, height: 800 },
    { width: 1024, height: 768 },
    { width: 390, height: 844 },
  ]) {
    test(`sees the name, the role, the lead and the way to projects without scrolling at ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport)
      await page.goto('/ru')
      await page.evaluate(() => document.fonts.ready)
      await expect(page.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 0.99 })
      await expect(page.getByText('AI-first product builder', { exact: true })).toBeInViewport({ ratio: 0.99 })
      const lead = page.getByText('Собираю продукты целиком')
      await expect(lead).toBeInViewport({ ratio: 0.99 })
      expect(await lead.evaluate((element) => element.getBoundingClientRect().width)).toBeGreaterThan(300)
      await expect(page.getByRole('link', { name: 'Смотреть проекты' })).toBeInViewport({ ratio: 0.99 })
    })
  }

  test('keeps the name on one line when a scrollbar takes part of the window', async ({ page }) => {
    await page.goto('/ru')
    await page.addStyleTag({ content: 'body { margin-right: 16px }' })
    await page.evaluate(() => document.fonts.ready)

    for (const width of [320, 390, 500, 767, 768, 959]) {
      await page.setViewportSize({ width, height: 800 })
      const lines = await page.getByRole('heading', { level: 1 }).evaluate((heading) => {
        const range = document.createRange()
        range.selectNodeContents(heading)
        return new Set([...range.getClientRects()].map(({ top }) => top)).size
      })
      expect(lines, `viewport ${width}`).toBe(1)
    }
  })

  test('gets English even when the switch is clicked before the scripts load', async ({ page }) => {
    await page.route('**/_nuxt/*.js', (route) => route.abort())
    await page.goto('/ru')
    await page.getByRole('link', { name: 'English' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gennadiy')
    await expect(page).not.toHaveURL(/\/ru/)
  })

  test('stays on the Russian page when cookies are blocked', async ({ page }) => {
    const errors = collectErrors(page)
    await page.addInitScript(() => {
      Object.defineProperty(document, 'cookie', { get: () => '', set: () => {} })
    })
    await page.goto('/')
    await expect(page).toHaveURL(/\/ru\/?$/)
    await page.getByRole('link', { name: 'English' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gennadiy')
    expect(errors).toEqual([])
  })
})

test.describe('visitor with a Serbian browser', () => {
  test.use({ locale: 'sr-RS' })

  test('gets the English page and keeps a manual choice of Russian', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gennadiy')

    await page.getByRole('link', { name: 'Русский' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Геннадий')

    await page.goto('/')
    await expect(page).toHaveURL(/\/ru\/?$/)
  })
})

test.describe('visitor with an English browser', () => {
  test.use({ locale: 'en-US' })

  test('stays on the English page and lights the chosen skill group', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gennadiy')

    const backend = page.getByRole('button', { name: 'Backend' })
    await expect(async () => {
      await backend.click()
      await expect(backend).toHaveAttribute('aria-pressed', 'true', { timeout: 500 })
    }).toPass()
    await expect(page.getByRole('button', { name: 'NestJS' })).toHaveAttribute('data-lit', 'true')
    await expect(page.getByRole('button', { name: 'Pinia' })).toHaveAttribute('data-lit', 'false')
    expect(errors).toEqual([])
  })

  test('can open the Telegram channel and bot of the game, and write to the owner', async ({ page }) => {
    await page.goto('/')
    for (const [name, url] of [
      ['Telegram channel', 'https://t.me/castle_keepers'],
      ['Telegram bot', 'https://t.me/CastleKeepersBot'],
      ['Open the site', 'https://julia-kupina.com'],
      ['See the set on GitHub', 'https://github.com/neew-gen/agent-soul'],
      ['@gena1337', 'https://t.me/gena1337'],
      ['neew-gen', 'https://github.com/neew-gen'],
      ['gennadi.tretyakov@gmail.com', 'mailto:gennadi.tretyakov@gmail.com'],
    ] as const) {
      await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute('href', url)
    }
  })

  test('can open both games', async ({ page }) => {
    await page.goto('/')
    for (const [project, url] of [
      ['Castle Keepers', 'https://castlekeepersgame.com'],
      ['Application No. 3000', 'https://application-3000.gennadiy-tretyakov.com'],
    ] as const) {
      const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: project }) })
      await expect(card.getByRole('link', { name: 'Open the game' })).toHaveAttribute('href', url)
    }
  })

  test('can open the source code of the projects', async ({ page }) => {
    await page.goto('/')
    for (const [project, url] of [
      ['Application No. 3000', 'https://github.com/neew-gen/application-3000'],
      ['vue-use-api-call', 'https://github.com/neew-gen/vue-use-api-call'],
      ['This site', 'https://github.com/neew-gen/portfolio'],
      ['Julia Kupina', 'https://github.com/rinvlk/portfolio'],
    ] as const) {
      const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: project }) })
      await expect(card.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', url)
    }
  })

  test('sees the project screens in the language of the page', async ({ page }) => {
    for (const [path, name, file] of [
      ['/', 'Castle Keepers: main screen', 'castle-keepers-en'],
      ['/ru', 'Castle Keepers: главный экран', 'castle-keepers-ru'],
      ['/', 'Application No. 3000: main screen', 'application-3000-en'],
      ['/ru', 'Отклик № 3000: главный экран', 'application-3000-ru'],
      ['/', 'Julia Kupina: main screen', 'julia-kupina-en'],
      ['/ru', 'Julia Kupina: главный экран', 'julia-kupina-ru'],
    ] as const) {
      await page.goto(path)
      const screenshot = page.getByRole('img', { name })
      await screenshot.scrollIntoViewIfNeeded()
      await expect.poll(() => screenshot.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
      await expect(screenshot).toHaveAttribute('src', new RegExp(file))
    }
  })

  test('shows visited Belgrade buildings first and lets scroll to the planned ones', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/')
    const strip = page.getByRole('list', { name: 'I live in Belgrade' })
    const statuses = await strip.getByText(/^(Visited|Planned),/).allInnerTexts()
    expect(statuses.map((status) => status.startsWith('Visited'))).toEqual([true, true, ...Array(5).fill(false)])

    await expect(strip.getByRole('img', { name: /Toblerone/ })).toHaveCSS('filter', 'none')
    await expect(strip.getByRole('img', { name: /Blok 23/ })).toHaveCSS('filter', 'grayscale(1)')

    const last = strip.getByRole('heading', { name: 'Blok 23' })
    await expect(last).not.toBeInViewport()
    await last.scrollIntoViewIfNeeded()
    await expect(last).toBeInViewport()

    for (const photo of await strip.locator('img').all()) {
      await photo.scrollIntoViewIfNeeded()
      await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
    }
    expect(errors).toEqual([])
  })

  test('scrolls the buildings with the arrows', async ({ page, isMobile }) => {
    test.skip(isMobile, 'phones scroll the strip with a finger')
    await page.goto('/')
    const strip = page.getByRole('list', { name: 'I live in Belgrade' })
    const position = () => strip.evaluate((element) => element.scrollLeft)
    const halfOfStrip = await strip.evaluate((element) => element.clientWidth / 2)

    await expect(async () => {
      await page.getByRole('button', { name: 'Forward' }).click()
      await expect.poll(position, { timeout: 1000 }).toBeGreaterThan(halfOfStrip)
    }).toPass()
    await expect(async () => {
      await page.getByRole('button', { name: 'Back', exact: true }).click()
      await expect.poll(position, { timeout: 1000 }).toBe(0)
    }).toPass()
  })

  test('chooses a skill group with the keyboard', async ({ page, browserName }) => {
    const nextControl = browserName === 'webkit' ? 'Alt+Tab' : 'Tab'
    await page.goto('/')
    const ai = page.getByRole('button', { name: 'AI-first', exact: true })
    const backend = page.getByRole('button', { name: 'Backend' })
    await ai.focus()
    await page.keyboard.press(nextControl)
    await page.keyboard.press(nextControl)
    await expect(backend).toBeFocused()
    await expect(backend).toHaveCSS('outline-style', 'solid')
    await expect(async () => {
      await page.keyboard.press('Enter')
      await expect(backend).toHaveAttribute('aria-pressed', 'true', { timeout: 500 })
    }).toPass()
  })

  test('sees a still first screen with reduced motion', async ({ page }) => {
    const animatedCount = () =>
      page.evaluate(
        () =>
          [...document.querySelectorAll('*')].filter((item) => getComputedStyle(item).animationName !== 'none').length,
      )
    await page.goto('/')
    expect(await animatedCount()).toBeGreaterThan(0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    expect(await animatedCount()).toBe(0)
  })

  test('fits every skill name inside its window', async ({ page }) => {
    await page.goto('/')
    const windows = page.locator('#skills').getByRole('listitem').getByRole('button')
    await expect(windows).toHaveCount(34)
    const clipped = await windows.evaluateAll((buttons) =>
      buttons.flatMap((glass) => {
        const name = [...glass.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())
        const range = document.createRange()
        range.selectNodeContents(name!)
        const text = range.getBoundingClientRect()
        const frame = glass.getBoundingClientRect()
        return text.bottom > frame.bottom - 4 || text.left < frame.left || text.right > frame.right
          ? [name!.textContent!.trim()]
          : []
      }),
    )
    expect(clipped).toEqual([])
  })

  test('has no gap in the wall of the house', async ({ page }) => {
    await page.goto('/')
    const wall = page.locator('#skills .house ul')
    for (const width of [320, 390, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      const gap = await wall.evaluate(
        (list) => list.getBoundingClientRect().right - list.lastElementChild!.getBoundingClientRect().right,
      )
      expect(Math.abs(gap), `width ${width}`).toBeLessThan(1)
    }
  })

  test('writes each workflow note inside its step on wide screens', async ({ page, isMobile }) => {
    await page.goto('/')
    const diagram = page.getByRole('figure', { name: 'Workflow diagram' })
    await expect(
      diagram.getByText('I review only the critical parts: combat, money, economy.').filter({ visible: true }),
    ).toHaveCount(isMobile ? 0 : 1)
    const overflowing = await diagram
      .locator('*')
      .evaluateAll((elements) =>
        elements
          .filter(
            (element) =>
              !element.closest('[popover]') &&
              getComputedStyle(element).display === 'flex' &&
              element.checkVisibility() &&
              element.scrollHeight > element.clientHeight,
          )
          .map((element) => element.textContent),
      )
    expect(overflowing).toEqual([])
  })

  test('explains a workflow step in a note on click only on phones', async ({ page, isMobile }) => {
    await page.goto('/')
    const review = page.getByRole('figure', { name: 'Workflow diagram' }).getByRole('button', { name: /Review/ })
    if (!isMobile) {
      await expect(review).toBeHidden()
      return
    }
    const note = page.locator('[popover]').getByText('I review only the critical parts: combat, money, economy.')
    await review.click()
    await expect(note).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(note).toBeHidden()
  })

  test('keeps every word of the section titles whole on the narrowest phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    for (const path of ['/', '/ru']) {
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      const broken = await page.getByRole('heading', { level: 2 }).evaluateAll((titles) =>
        titles.flatMap((title) => {
          const node = title.firstChild!
          return [...node.textContent!.matchAll(/\S+/g)].flatMap(({ 0: word, index }) => {
            const range = document.createRange()
            range.setStart(node, index)
            range.setEnd(node, index + word.length)
            return new Set([...range.getClientRects()].map(({ top }) => top)).size > 1 ? [word] : []
          })
        }),
      )
      expect(broken, path).toEqual([])
    }
  })

  test('sees the current section in the address while scrolling and nothing on the first screen', async ({ page }) => {
    const errors = collectErrors(page)
    const scrollTo = (selector: string) =>
      page.locator(selector).evaluate((element) => element.scrollIntoView({ behavior: 'instant' }))
    await page.goto('/?utm_source=telegram', { waitUntil: 'networkidle' })
    const historyLength = await page.evaluate(() => history.length)

    await scrollTo('#skills')
    await expect(page).toHaveURL('/?utm_source=telegram#skills')
    await scrollTo('#approach')
    await expect(page).toHaveURL('/?utm_source=telegram#approach')
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
    await expect(page).toHaveURL('/?utm_source=telegram#contacts')
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await expect(page).toHaveURL('/?utm_source=telegram')
    expect(await page.evaluate(() => history.length)).toBe(historyLength)

    await page.getByRole('navigation', { name: 'Page sections' }).getByRole('link', { name: 'Projects' }).click()
    await expect(page.getByRole('heading', { level: 2, name: 'Projects' })).toBeInViewport()
    await expect(page).toHaveURL('/?utm_source=telegram#projects')
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await expect(page).toHaveURL('/?utm_source=telegram')
    expect(errors).toEqual([])
  })

  test('returns home from a missing page', async ({ page }) => {
    for (const [path, title, button, name] of [
      ['/missing', 'This page does not exist', 'Go to the home page', 'Gennadiy'],
      ['/ru/missing', 'Такой страницы нет', 'На главную', 'Геннадий'],
    ] as const) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
      await page.getByRole('button', { name: button }).click()
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(name)
    }
  })

  test('opens external links in a new tab and keeps the rest in place', async ({ page }) => {
    await page.goto('/')
    const external = page.locator('a[href^="https://"]')
    expect(await external.count()).toBeGreaterThan(0)
    for (const link of await external.all()) await expect(link).toHaveAttribute('target', '_blank')
    await expect(page.locator('a[target="_blank"]:not([href^="https://"])')).toHaveCount(0)
  })

  test('explains the building behind the question mark', async ({ page }) => {
    await page.goto('/')
    const hint = page.getByText('This is Televizorka')
    await expect(hint).toBeHidden()
    await page.getByRole('button', { name: 'What is this building?' }).click()
    await expect(hint).toBeInViewport({ ratio: 1 })
    await page.keyboard.press('Escape')
    await expect(hint).toBeHidden()
  })

  test('opens a note about a skill and closes it', async ({ page }) => {
    await page.goto('/')
    const note = page.getByText('A breath of fresh air after Vuex.')
    const pinia = page.getByRole('button', { name: 'Pinia' })
    await expect(note).toBeHidden()
    await expect(pinia).toHaveCSS('cursor', 'pointer')

    await pinia.click()
    await expect(note).toBeInViewport({ ratio: 1 })
    await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden')
    await page.getByRole('button', { name: 'Close' }).click()
    await expect(page.locator('html')).toHaveCSS('overflow-y', 'visible')
    await expect(note).toBeHidden()

    await pinia.press('Enter')
    await expect(note).toBeVisible()
    await page.mouse.click(5, 5)
    await expect(note).toBeHidden()

    await pinia.press('Enter')
    await expect(note).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(note).toBeHidden()
  })

  test('opens a Russian link in Russian', async ({ page }) => {
    await page.goto('/ru')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Геннадий')
  })
})
