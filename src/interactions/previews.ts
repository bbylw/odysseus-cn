import { detectSwipe, wrapIndex } from './state'

export function initPreviews(): void {
  const panels = Array.from(document.querySelectorAll<HTMLElement>('.preview-panel'))
  if (!panels.length) return
  let active = -1

  const videoOf = (panel: HTMLElement): HTMLVideoElement | null =>
    panel.querySelector<HTMLVideoElement>('video')

  const playPanel = (panel: HTMLElement): void => {
    const video = videoOf(panel)
    if (!video) return
    const promise = video.play()
    if (promise) promise.catch(() => {})
  }

  const pausePanel = (panel: HTMLElement): void => {
    videoOf(panel)?.pause()
  }

  const setActive = (index: number, shouldPlay = true): void => {
    active = wrapIndex(index, panels.length, 0)
    panels.forEach((panel, k) => {
      const on = k === active
      panel.classList.toggle('is-active', on)
      panel.setAttribute('aria-expanded', on ? 'true' : 'false')
      if (!on) pausePanel(panel)
    })
    const current = panels[active]
    if (shouldPlay && current) playPanel(current)
  }

  panels.forEach((panel, i) => {
    const video = videoOf(panel)
    if (video) {
      video.addEventListener('playing', () => panel.classList.add('has-video'))
    }
    panel.setAttribute('aria-expanded', 'false')
    panel.addEventListener('mouseenter', () => setActive(i))
    panel.addEventListener('focus', () => setActive(i))
    panel.addEventListener('mouseleave', () => {
      if (!window.matchMedia || !window.matchMedia('(hover: none)').matches) {
        panel.classList.remove('is-active')
        panel.setAttribute('aria-expanded', 'false')
        pausePanel(panel)
      }
    })
    panel.addEventListener('blur', () => pausePanel(panel))
    panel.addEventListener('click', () => setActive(i))
  })

  const strip = document.querySelector<HTMLElement>('.previews')
  let startX: number | null = null
  let startY: number | null = null
  if (strip) {
    strip.addEventListener(
      'touchstart',
      (event) => {
        const touch = event.touches[0]
        if (!touch) return
        startX = touch.clientX
        startY = touch.clientY
      },
      { passive: true },
    )
    strip.addEventListener(
      'touchend',
      (event) => {
        const touch = event.changedTouches[0]
        if (startX === null || startY === null || !touch) return
        const dir = detectSwipe(startX, startY, touch.clientX, touch.clientY)
        if (dir !== 0) setActive((active < 0 ? 0 : active) + dir)
        startX = null
        startY = null
      },
      { passive: true },
    )
  }
}
