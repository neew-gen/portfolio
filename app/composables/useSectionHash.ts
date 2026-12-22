const SCROLL_PAUSE = 150

const findCurrentSection = (sections: HTMLElement[]) => {
  const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
  if (isAtBottom) return sections.at(-1)

  const readingLine = window.innerHeight / 3
  return sections.find((section) => {
    const { top, bottom } = section.getBoundingClientRect()
    return top <= readingLine && bottom > readingLine
  })
}

export const useSectionHash = () => {
  let timer: ReturnType<typeof setTimeout> | undefined

  const updateHash = () => {
    const section = findCurrentSection([...document.querySelectorAll<HTMLElement>('section[id]')])
    const hash = section ? `#${section.id}` : ''
    if (hash === window.location.hash) return
    // The router keeps its own data in history.state, losing it breaks the Back button
    window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search + hash)
  }

  const scheduleUpdate = () => {
    clearTimeout(timer)
    timer = setTimeout(updateHash, SCROLL_PAUSE)
  }

  onMounted(() => window.addEventListener('scroll', scheduleUpdate, { passive: true }))
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', scheduleUpdate)
    clearTimeout(timer)
  })
}
