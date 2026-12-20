export function wrapIndex(index: number, total: number, delta: number): number {
  if (total <= 0) return 0
  return (index + delta + total) % total
}

export function detectSwipe(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  threshold = 42,
): -1 | 0 | 1 {
  const dx = endX - startX
  const dy = endY - startY
  if (Math.abs(dx) < threshold || Math.abs(dx) <= Math.abs(dy) * 1.25) return 0
  return dx < 0 ? 1 : -1
}
