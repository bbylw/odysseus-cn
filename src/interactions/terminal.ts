export function initTerminal(): void {
  const term = document.querySelector<HTMLElement>('.term')
  const reopen = document.querySelector<HTMLElement>('.term-reopen')
  if (!term) return

  term.querySelectorAll<HTMLElement>('.winbtns [data-term]').forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.term
      if (action === 'min') {
        term.classList.toggle('term-min')
      } else if (action === 'close') {
        term.classList.add('term-closed')
        reopen?.classList.add('show')
      }
    })
  })

  reopen?.addEventListener('click', () => {
    term.classList.remove('term-closed', 'term-min')
    reopen.classList.remove('show')
  })
}
