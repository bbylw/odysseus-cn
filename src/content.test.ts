import { describe, expect, it } from 'vite-plus/test'
import { content } from './content'

describe('content', () => {
  it('导航包含五个入口', () => {
    expect(content.nav.map((item) => item.label)).toEqual([
      '功能',
      '用户评价',
      '起源故事',
      '开始使用',
      'GitHub',
    ])
  })

  it('能力区包含九张卡片且全部为中文', () => {
    expect(content.features.items).toHaveLength(9)
    expect(content.features.items.map((feature) => feature.title)).toContain('聊天与智能体')
    expect(content.features.items.map((feature) => feature.title)).toContain('工具与 MCP')
    expect(
      content.features.items.every((feature) => /[\u4e00-\u9fff]/.test(feature.description)),
    ).toBe(true)
  })

  it('预览区包含八个面板，其中七个带视频', () => {
    expect(content.previews.panels).toHaveLength(8)
    expect(
      new Set(content.previews.panels.flatMap((preview) => (preview.src ? [preview.src] : []))),
    ).toEqual(
      new Set([
        'chat.webm',
        'research.webm',
        'compare.webm',
        'document.webm',
        'notes.webm',
        'gallery.webm',
        'theme.webm',
      ]),
    )
  })

  it('用户评价包含四张卡片，独眼巨人带抖动标记', () => {
    expect(content.testimonials.items).toHaveLength(4)
    const cyclops = content.testimonials.items.find((item) => item.name === '波吕斐摩斯')
    expect(cyclops?.shake).toBe(true)
  })

  it('开始命令与上游一致', () => {
    expect(content.start.command).toBe(
      'git clone https://github.com/odysseus-dev/odysseus.git && cd odysseus',
    )
  })
})
