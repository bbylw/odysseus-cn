import './styles.css'
import { content } from './content'
import { boatLogo, githubIcon, heroBoatLogo, icon, type IconName } from './icons'
import { initCopy } from './interactions/copy'
import { initHeroFlow } from './interactions/heroFlow'
import { initPreviews } from './interactions/previews'
import { initReveal } from './interactions/reveal'
import { initTerminal } from './interactions/terminal'
import { initTestimonials } from './interactions/testimonials'
import { initTypewriter } from './interactions/typewriter'

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

function renderNav(): string {
  const links = content.nav
    .slice(0, 4)
    .map((item) => `<a href="${item.href}">${item.label}</a>`)
    .join('\n        ')
  return `
  <nav>
    <div class="wrap">
      <div class="brand">
        ${boatLogo}
        Odysseus
      </div>
      <div class="nav-links">
        ${links}
        <a class="btn" href="${content.nav[4]?.href ?? ''}" target="_blank" rel="noreferrer">
          ${githubIcon}
          GitHub
        </a>
      </div>
    </div>
  </nav>`
}

function renderHero(): string {
  const hero = content.hero
  return `
  <!-- HERO -->
  <header class="hero">
    <canvas id="hero-flow" aria-hidden="true"></canvas>
    <div class="wrap">
      <div class="hero-logo">
        ${heroBoatLogo}
        <span class="wordmark">Odysseus</span>
      </div>
      <p class="slogan">${hero.slogan}</p>
      <h1>${hero.titleLead}<span class="grad">${hero.titleAccent}</span>${hero.titleTail}</h1>
      <p class="lede">${hero.lede}</p>
      <p class="aside">
        ${hero.aside}
      </p>
      <div class="hero-cta">
        <a class="btn primary" href="#start">${hero.primaryCta}</a>
        <a class="btn" href="${content.nav[4]?.href ?? ''}" target="_blank" rel="noreferrer">${hero.secondaryCta}</a>
      </div>
    </div>
  </header>`
}

function renderFeatures(): string {
  const section = content.features
  const cards = section.items
    .map(
      (feature) => `
        <div class="feature">
          <span class="ico">${icon(feature.icon as IconName)}</span>
          <h3>${feature.title}${
            feature.badge
              ? ` <span style="font-size:10.5px;font-weight:700;color:var(--accent);border:1px solid var(--border);border-radius:999px;padding:1px 7px;margin-left:4px;vertical-align:middle;">${feature.badge}</span>`
              : ''
          }</h3>
          <p>${feature.description}</p>
        </div>`,
    )
    .join('')
  return `
  <!-- FEATURES -->
  <section id="features">
    <div class="wrap">
      <div class="center">
        <div class="eyebrow">${icon('grid', 14)}${section.eyebrow}</div>
        <h2 class="h">${section.title}</h2>
        <p class="sub">${section.sub}</p>
      </div>
      <div class="grid">${cards}
      </div>
    </div>
  </section>`
}

function renderTestimonials(): string {
  const section = content.testimonials
  const cards = section.items
    .map(
      (item) => `
        <figure class="tcard${item.cyclops ? ' cyclops' : ''}"${item.shake ? ' data-shake="1"' : ''}>
          <span class="av"><img src="/${item.avatar}" alt="${item.name}" loading="lazy"></span>
          <div class="tmeta">
            <p class="q">${item.quote}</p>
            <div class="stars${item.stars === 'zero' ? ' zero' : ''}">${
              item.stars === 'zero' ? '☆☆☆☆☆' : '★★★★★'
            }</div>
            <div class="nm">${item.name}</div>
            <div class="rl">${item.role}</div>
          </div>
        </figure>`,
    )
    .join('')
  return `
  <!-- TESTIMONIALS -->
  <section id="testimonials" style="padding-top:30px;">
    <div class="wrap">
      <div class="center">
        <div class="eyebrow">${icon('heart', 14)}${section.eyebrow}</div>
        <h2 class="h">${section.title}</h2>
      </div>
      <div class="tcarousel-wrap">
        <button class="tarrow prev" type="button" aria-label="上一条评价">&#8249;</button>
        <div class="tgrid" id="tcarousel">${cards}
        </div>
        <button class="tarrow next" type="button" aria-label="下一条评价">&#8250;</button>
      </div>
      <div class="tnav" id="tnav"></div>
    </div>
  </section>`
}

function renderTerminal(): string {
  const terminal = content.terminal
  return `
  <!-- TERMINAL ORIGIN -->
  <section style="padding-top:0;">
    <div class="wrap" style="text-align:center;">
      <p class="term-intro">${terminal.intro}</p>
      <div class="term">
        <div class="term-bar">
          <span class="ttl">${terminal.windowTitle}</span>
          <span class="winbtns"><span data-term="min" title="${terminal.minimizeLabel}">&#8211;</span><span class="x" data-term="close" title="${terminal.closeLabel}">&#10005;</span></span>
        </div>
        <pre id="term-pre"></pre>
      </div>
      <button class="term-reopen" type="button">${terminal.reopen}</button>
    </div>
  </section>`
}

function renderPreviews(): string {
  const section = content.previews
  const panels = section.panels
    .map(
      (panel) => `
        <div class="preview-panel" tabindex="0">
          <div class="ph">${icon(panel.icon as IconName, 30)}<span>[ ${panel.title} ]</span></div>${
            panel.src
              ? `
          <video muted loop playsinline preload="none"><source src="/${panel.src}" type="video/webm"></video>`
              : ''
          }
          <div class="label"><span class="t">${icon(panel.icon as IconName, 16)}${panel.title}</span><span class="desc">${panel.description}</span></div>
        </div>`,
    )
    .join('')
  return `
  <!-- PREVIEWS -->
  <section id="previews">
    <div class="wrap">
      <div class="center">
        <div class="eyebrow">${icon('eye', 14)}${section.eyebrow}</div>
        <h2 class="h">${section.title}</h2>
        <p class="sub center">${section.sub}</p>
      </div>
      <div class="previews">${panels}
      </div>
    </div>
  </section>`
}

function renderHow(): string {
  const section = content.how
  const paragraphs = section.paragraphs
    .map(
      (text, index) =>
        `<p class="sub"${index > 0 ? ' style="max-width:760px; margin-top:14px;"' : ' style="max-width:760px;"'}>${text}</p>`,
    )
    .join('')
  return `
  <!-- HOW IT STARTED -->
  <section id="how" class="has-bg-video">
    <video class="sec-bg" autoplay muted loop playsinline preload="auto"><source src="/bg.webm" type="video/webm"></video>
    <div class="sec-bg-tint"></div>
    <div class="wrap">
      <div class="eyebrow">${icon('compass', 14)}${section.eyebrow}</div>
      <h2 class="h">${section.title}</h2>
      ${paragraphs}
    </div>
  </section>`
}

function renderStart(): string {
  const section = content.start
  const pills = section.pills
    .map((pill) => `<span class="pill">${pill}</span>`)
    .join('\n          ')
  return `
  <!-- GET STARTED -->
  <section id="start">
    <div class="wrap">
      <div class="start">
        <div class="eyebrow">${icon('terminal', 14)}${section.eyebrow}</div>
        <h2 class="h" style="margin-bottom:6px;">${section.title}</h2>
        <p class="sub center" style="margin:0 auto;">${section.sub}</p>
        <div class="codeblock"><span><span class="prompt">$</span> ${escapeHtml(section.command)}</span><button class="copy-btn" data-copy="${escapeHtml(section.command)}" data-label="${section.copyLabel}" data-copied="${section.copiedLabel}">${section.copyLabel}</button></div>
        <div>
          <a class="btn primary" href="${content.nav[4]?.href ?? ''}" target="_blank" rel="noreferrer" style="margin-top:14px;">${section.githubLabel}</a>
        </div>
        <div class="pill-row">
          ${pills}
        </div>
      </div>
    </div>
  </section>`
}

function renderFooter(): string {
  return `
  <footer>
    <div class="wrap">
      <div>${content.footer.left}</div>
      <div>${content.footer.right}</div>
    </div>
  </footer>`
}

function renderApp(): string {
  return [
    renderNav(),
    renderHero(),
    renderFeatures(),
    renderTestimonials(),
    renderTerminal(),
    renderPreviews(),
    renderHow(),
    renderStart(),
    renderFooter(),
  ].join('\n')
}

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('找不到页面挂载点 #app')
app.innerHTML = renderApp()

const canvas = document.querySelector<HTMLCanvasElement>('#hero-flow')
if (canvas) initHeroFlow(canvas)

const termPre = document.getElementById('term-pre')
if (termPre) initTypewriter(termPre, '> ', content.terminal.promptLine)

initPreviews()
initTestimonials()
initTerminal()
initReveal()
initCopy()
