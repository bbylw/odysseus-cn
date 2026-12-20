import { content } from '../content'
import { detectSwipe, wrapIndex } from './state'

export function initTestimonials(): void {
  const carousel = document.getElementById('tcarousel')
  const nav = document.getElementById('tnav')
  if (!carousel || !nav) return
  const cards = Array.from(carousel.querySelectorAll<HTMLElement>('.tcard'))
  if (!cards.length) return
  let index = 0

  const dots = cards.map((_, k) => {
    const dot = document.createElement('span')
    dot.className = 'tdot'
    dot.addEventListener('click', (event) => {
      event.stopPropagation()
      show(k)
    })
    nav.appendChild(dot)
    return dot
  })

  const hint = document.createElement('div')
  hint.className = 'thint'
  hint.textContent = content.testimonials.hint
  nav.appendChild(hint)

  function show(next: number): void {
    index = wrapIndex(next, cards.length, 0)
    cards.forEach((card, k) => {
      card.classList.toggle('active', k === index)
      card.classList.remove('shake')
    })
    dots.forEach((dot, k) => dot.classList.toggle('on', k === index))
    const current = cards[index]
    if (current?.dataset.shake === '1') {
      current.getBoundingClientRect()
      current.classList.add('shake')
      window.setTimeout(() => current.classList.remove('shake'), 1000)
    }
  }

  carousel.addEventListener('click', () => show(index + 1))
  document.querySelector('.tarrow.prev')?.addEventListener('click', (event) => {
    event.stopPropagation()
    show(index - 1)
  })
  document.querySelector('.tarrow.next')?.addEventListener('click', (event) => {
    event.stopPropagation()
    show(index + 1)
  })

  let startX: number | null = null
  let startY: number | null = null
  carousel.addEventListener(
    'touchstart',
    (event) => {
      const touch = event.touches[0]
      if (!touch) return
      startX = touch.clientX
      startY = touch.clientY
    },
    { passive: true },
  )
  carousel.addEventListener(
    'touchend',
    (event) => {
      const touch = event.changedTouches[0]
      if (startX === null || startY === null || !touch) return
      const dir = detectSwipe(startX, startY, touch.clientX, touch.clientY, 30)
      if (dir !== 0) show(index + dir)
      startX = null
      startY = null
    },
    { passive: true },
  )

  show(0)
}
