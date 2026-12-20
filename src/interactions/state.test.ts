import { describe, expect, it } from 'vite-plus/test'
import { detectSwipe, wrapIndex } from './state'

describe('wrapIndex', () => {
  it('正向越界回到开头', () => {
    expect(wrapIndex(2, 4, 1)).toBe(3)
    expect(wrapIndex(3, 4, 1)).toBe(0)
  })

  it('反向越界回到末尾', () => {
    expect(wrapIndex(0, 4, -1)).toBe(3)
    expect(wrapIndex(1, 4, -1)).toBe(0)
  })

  it('空集合返回 0', () => {
    expect(wrapIndex(0, 0, 1)).toBe(0)
  })
})

describe('detectSwipe', () => {
  it('向左滑动返回 1（下一项）', () => {
    expect(detectSwipe(300, 100, 200, 110)).toBe(1)
  })

  it('向右滑动返回 -1（上一项）', () => {
    expect(detectSwipe(200, 100, 310, 105)).toBe(-1)
  })

  it('竖直或幅度不足的滑动不触发', () => {
    expect(detectSwipe(100, 100, 120, 100)).toBe(0)
    expect(detectSwipe(100, 100, 40, 320)).toBe(0)
  })
})
