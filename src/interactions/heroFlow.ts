interface Particle {
  x: number
  y: number
  life: number
  c: string
}

export function initHeroFlow(canvas: HTMLCanvasElement): void {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const hero = canvas.parentElement
  const ctx = canvas.getContext('2d')
  if (!hero || !ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  let width = 0
  let height = 0
  let tick = 0
  const particles: Particle[] = []
  const colors = ['#9cdef2', '#e06c75', '#5fb6cc']
  const fade = 'rgba(40,44,52,0.06)'

  const n2 = (x: number, y: number): number => {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
    return n - Math.floor(n)
  }

  const noise = (x: number, y: number): number => {
    const ix = Math.floor(x)
    const iy = Math.floor(y)
    const fx = x - ix
    const fy = y - iy
    const a = n2(ix, iy)
    const b = n2(ix + 1, iy)
    const c = n2(ix, iy + 1)
    const d = n2(ix + 1, iy + 1)
    const ux = fx * fx * (3 - 2 * fx)
    const uy = fy * fy * (3 - 2 * fy)
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
  }

  const resize = (): void => {
    width = hero.clientWidth
    height = hero.clientHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (!particles.length) {
      for (let i = 0; i < 260; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          life: Math.random(),
          c: colors[i % colors.length] ?? colors[0] ?? '#9cdef2',
        })
      }
    }
  }

  resize()
  window.addEventListener('resize', resize)

  const draw = (): void => {
    requestAnimationFrame(draw)
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, width, height)
    for (const p of particles) {
      const ang = noise(p.x * 0.004 + tick * 0.0008, p.y * 0.004 + 100) * Math.PI * 6
      const speed = 1 + noise(p.x * 0.003, p.y * 0.003 + 50) * 1.5
      p.x += Math.cos(ang) * speed
      p.y += Math.sin(ang) * speed
      p.life -= 0.001
      if (p.life <= 0 || p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
        p.x = Math.random() * width
        p.y = Math.random() * height
        p.life = 1
      }
      ctx.beginPath()
      ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2)
      ctx.fillStyle = p.c
      ctx.globalAlpha = p.life * 0.18
      ctx.fill()
    }
    ctx.globalAlpha = 1
    tick++
  }

  draw()
}
