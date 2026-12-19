import { expect, test } from '@playwright/test'

test.use({ javaScriptEnabled: false })

for (const { path, lang, name, fullName, firstStep } of [
  { path: '/', lang: 'en-US', name: 'Gennadiy', fullName: 'Gennadiy Tretyakov', firstStep: 'Requirements' },
  { path: '/ru', lang: 'ru-RU', name: 'Геннадий', fullName: 'Геннадий Третьяков', firstStep: 'Требования' },
]) {
  test(`gives crawlers the full ${lang} page without JavaScript`, async ({ page, request }) => {
    await page.goto(path)
    const attribute = (selector: string, attributeName: string) =>
      page.locator(selector).evaluate((element, key) => element.getAttribute(key) ?? '', attributeName)
    const pathOf = (url: string) => new URL(url).pathname

    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name)
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(6)
    await expect(page.getByRole('contentinfo')).toContainText(fullName)
    expect(await page.title()).toContain(fullName)
    expect(await page.title()).toContain('AI-first product builder')
    await expect(page.getByRole('figure').getByText(firstStep, { exact: true }).filter({ visible: true })).toBeVisible()
    expect((await attribute('meta[name="description"]', 'content')).length).toBeGreaterThan(70)

    expect(pathOf(await attribute('link[rel="canonical"]', 'href'))).toBe(path)
    expect(pathOf(await attribute('link[hreflang="en"]', 'href'))).toBe('/')
    expect(pathOf(await attribute('link[hreflang="ru"]', 'href'))).toBe('/ru')
    expect(pathOf(await attribute('link[hreflang="x-default"]', 'href'))).toBe('/')

    const image = await request.get(pathOf(await attribute('meta[property="og:image"]', 'content')))
    expect(image.headers()['content-type']).toBe('image/png')

    const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '')
    const person = schema['@graph'].find((node: { '@type': string }) => node['@type'] === 'Person')
    expect(person).toMatchObject({
      name: fullName,
      alternateName: 'Gennadii Tretiakov',
      jobTitle: 'AI-first product builder',
    })
    expect(schema['@graph']).toContainEqual(
      expect.objectContaining({
        '@type': expect.arrayContaining(['ProfilePage']),
        mainEntity: { '@id': person['@id'] },
      }),
    )
    expect(schema['@graph']).toContainEqual(expect.objectContaining({ '@type': 'WebSite', name: fullName }))
  })
}

test('publishes robots.txt and a sitemap with both languages', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: ')
  for (const [file, path] of [
    ['en-US', '/'],
    ['ru-RU', '/ru'],
  ]) {
    expect(await (await request.get(`/__sitemap__/${file}.xml`)).text()).toMatch(new RegExp(`<loc>[^<]+${path}</loc>`))
  }
})
