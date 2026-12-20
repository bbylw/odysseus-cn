export function initTypewriter(pre: HTMLElement, prompt: string, text: string): void {
  const typeMs = 40
  let timer: number | undefined

  const render = (partial: string): void => {
    const promptSpan = document.createElement('span')
    promptSpan.className = 'cs'
    promptSpan.textContent = prompt
    const cursor = document.createElement('span')
    cursor.className = 'term-cursor'
    cursor.textContent = '|'
    pre.replaceChildren(promptSpan, document.createTextNode(partial), cursor)
  }

  const start = (): void => {
    window.clearTimeout(timer)
    let index = 0
    let finished = false

    const step = (): void => {
      if (finished) return
      if (index <= text.length) {
        render(text.slice(0, index))
        index++
        timer = window.setTimeout(step, typeMs)
        return
      }
      finished = true
      timer = window.setTimeout(start, 4000)
    }

    step()
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) start()
        }
      },
      { threshold: 0.45 },
    )
    observer.observe(pre)
  } else {
    start()
  }
}
