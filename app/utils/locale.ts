export const LOCALE_COOKIE = 'portfolio-locale'

// Runs before the first paint: the static "/" is English, so choosing the language in Vue would break hydration
export const LOCALE_REDIRECT_SCRIPT = `{
  const saved = document.cookie.match(/(?:^|; )${LOCALE_COOKIE}=(\\w+)/)?.[1]
  const locale = saved ?? navigator.language.slice(0, 2).toLowerCase()
  if (locale === 'ru') location.replace('/ru' + location.search + location.hash)
}`
