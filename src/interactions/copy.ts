export function initCopy(): void {
  const button = document.querySelector<HTMLButtonElement>('.codeblock .copy-btn')
  if (!button) return
  const copyLabel = button.dataset.label ?? '复制'
  const copiedLabel = button.dataset.copied ?? '已复制！'
  button.addEventListener('click', () => {
    const text = button.dataset.copy ?? ''
    void navigator.clipboard.writeText(text).then(() => {
      button.textContent = copiedLabel
      button.classList.add('copied')
      window.setTimeout(() => {
        button.textContent = copyLabel
        button.classList.remove('copied')
      }, 2000)
    })
  })
}
