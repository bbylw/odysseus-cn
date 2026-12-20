export interface NavItem {
  label: string
  href: string
}

export interface FeatureCard {
  icon: string
  title: string
  badge?: string
  description: string
}

export interface Testimonial {
  quote: string
  avatar: string
  name: string
  role: string
  stars: 'five' | 'zero'
  shake?: boolean
  cyclops?: boolean
}

export interface PreviewPanel {
  title: string
  description: string
  icon: string
  src?: string
}

export const content = {
  meta: {
    title: 'Odysseus — 自托管 AI 工作台',
    description:
      'Odysseus — 自托管 AI 工作台：聊天、智能体、工具、模型服务、邮件、深度研究等。你的模型、你的硬件、你的数据。',
  },
  nav: [
    { label: '功能', href: '#features' },
    { label: '用户评价', href: '#testimonials' },
    { label: '起源故事', href: '#how' },
    { label: '开始使用', href: '#start' },
    { label: 'GitHub', href: 'https://github.com/odysseus-dev/odysseus' },
  ] satisfies NavItem[],
  hero: {
    slogan: '为你的航程而生。',
    titleLead: '你的专属 ',
    titleAccent: 'AI 工作台',
    titleTail: '，<br>运行在你自己的硬件上。',
    lede: 'Odysseus 是一个自托管的语言模型交互界面——聊天、自主智能体、工具、模型服务、邮件、研究，以及更多。本地优先、隐私优先、零遥测。只有你和你的模型。',
    aside: '（想接入 API 也完全没问题——我可不会对你的生活方式指手画脚……）',
    primaryCta: '开始使用',
    secondaryCta: '在 GitHub 上查看',
  },
  features: {
    eyebrow: '一切，皆可自托管',
    title: '一个应用，能力全面',
    sub: '始于一个 AI 聊天框，长成了一个工作台。每个模块都在本地运行，对接你指定的任何端点。',
    items: [
      {
        icon: 'chat',
        title: '聊天与智能体',
        description: '多轮聊天，加上能自主规划、调用工具并逐步完成任务的智能体。',
      },
      {
        icon: 'tools',
        title: '工具与 MCP',
        description:
          '内置工具（终端、文件、网页、记忆），还可接入任意 MCP 服务器，每个工具都能单独开关。',
      },
      {
        icon: 'cookbook',
        title: '模型食谱',
        description: '感知硬件的模型推荐，覆盖 270+ 模型目录，一键下载并启动服务。',
      },
      {
        icon: 'email',
        title: '邮件助手',
        description:
          '通过 IMAP/SMTP 收发邮件，提供 AI 摘要、延续你文风的回复草稿、自动打标签与垃圾邮件分流。',
      },
      {
        icon: 'research',
        title: '深度研究',
        description: '多步骤研究任务：收集、阅读并综合各方来源，最终生成一份带引用的报告。',
      },
      {
        icon: 'compare',
        title: '模型对比',
        description: '一次把提示词发给多个模型，并排对比它们的回答。',
      },
      {
        icon: 'memory',
        title: '记忆',
        description: '助手会持续积累并跨对话回忆的长期记忆。',
      },
      {
        icon: 'skills',
        title: '技能',
        badge: '自进化',
        description: '助手会自己编写、打磨并复用技能，越用越强。',
      },
      {
        icon: 'lock',
        title: '默认私密',
        description: '运行在你的机器与你自己的端点上。零遥测，外部集成按需开启。',
      },
    ] satisfies FeatureCard[],
  },
  testimonials: {
    eyebrow: '深受企业信赖',
    title: '看看用户怎么说',
    hint: '点按或滑动，看看下一位满意客户 →',
    items: [
      {
        quote: '"Odysseus 帮我们在交付船只的同时造出了更多船。真正的业界一流。"',
        avatar: 'avatar-coder.png',
        name: '通用程序员老哥',
        role: 'ShipShip 公司高级工程师',
        stars: 'five',
      },
      {
        quote: '"我是真人。这是真实的评价。来自一位真实女性。"',
        avatar: 'avatar-woman.jpg',
        name: '通用职场女性',
        role: 'Things 有限责任公司垂直业务副总裁',
        stars: 'five',
      },
      {
        quote: '"啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊"',
        avatar: 'avatar-cyclops.svg',
        name: '波吕斐摩斯',
        role: '独眼巨人，洞穴解决方案公司（休假中）',
        stars: 'zero',
        shake: true,
        cyclops: true,
      },
      {
        quote: '"总之，正如我刚才说的——业界一流。"',
        avatar: 'avatar-corporate.svg',
        name: '企业精英查德',
        role: '首席执行官',
        stars: 'five',
      },
    ] satisfies Testimonial[],
  },
  terminal: {
    intro: 'Odysseus 源自一段精心打磨的一次性 AI 提示词：',
    promptLine: '不知道做点啥，你随便想一个吧，哦，做个 AI 聊天吧，但要做好用，还要好看',
    windowTitle: 'user@odysseus: ~',
    minimizeLabel: '最小化',
    closeLabel: '关闭',
    reopen: '✕ 重新打开终端',
  },
  previews: {
    eyebrow: '看看实际效果',
    title: '悬停或点击，看得更清楚',
    sub: '悬停或点击任意面板，它会展开并播放演示视频。移动端可左右滑动切换。',
    panels: [
      {
        icon: 'chat',
        title: '聊天与智能体',
        description: '和任意本地模型对话，或把工具交给智能体让它自己跑。',
        src: 'chat.webm',
      },
      {
        icon: 'cookbook',
        title: '模型食谱',
        description: '跨机器下载、部署并管理本地模型。',
      },
      {
        icon: 'research',
        title: '深度研究',
        description: '只问一次：它搜索、阅读来源，并写回一份带引用的报告。',
        src: 'research.webm',
      },
      {
        icon: 'compare',
        title: '模型对比',
        description: '一次把提示词发给多个模型，并排看它们回答。',
        src: 'compare.webm',
      },
      {
        icon: 'document',
        title: '文档',
        description: '以你为中心的文档编辑器——想写什么就写什么，需要时再让 AI 搭把手。',
        src: 'document.webm',
      },
      {
        icon: 'notes',
        title: '笔记与任务',
        description: '随手记笔记、列待办，也可以让定时任务的智能体干完活再向你汇报。',
        src: 'notes.webm',
      },
      {
        icon: 'gallery',
        title: '图库',
        description: '在专属图库里生成、编辑、去背景和局部重绘。',
        src: 'gallery.webm',
      },
      {
        icon: 'theme',
        title: '主题',
        description: '换套风格，把它变成你的——自己改，或让智能体给你做一个。',
        src: 'theme.webm',
      },
    ] satisfies PreviewPanel[],
  },
  how: {
    eyebrow: '它究竟是怎么开始的',
    title: '不妥协的本地大模型体验。',
    paragraphs: [
      '我开始做 Odysseus，是因为本地跑 AI 既好玩又强大。但当时与 LLM 打交道的那些选项，总让人觉得是在倒退。「自己托管 AI、不用付订阅费」这种想法根本没有；让一切变得神奇的那些工具和功能，也都缺失。',
      '于是我一点一点搭建 Odysseus——给它的东西越多，它为我做得越好。事实证明，模型越了解你，就越有用。这也是另一个自托管的理由：你能获得全部上下文，而不用把私人数据交给别人的云。',
    ],
  },
  start: {
    eyebrow: '开始使用',
    title: 'Odysseus 属于你。',
    sub: '开源且免费。没有销售团队，不用预约演示，更没有特洛伊木马。',
    command: 'git clone https://github.com/odysseus-dev/odysseus.git && cd odysseus',
    copyLabel: '复制',
    copiedLabel: '已复制！',
    githubLabel: '在 GitHub 上查看',
    pills: ['自托管', '自带模型', '本地优先', '支持 MCP', '零遥测'],
  },
  footer: {
    left: '© 2026 Odysseus · 源于一段停不下来的提示词。',
    right: '制作过程中没有任何独眼巨人受到伤害。*',
  },
} as const

export type Content = typeof content
export type FeatureItem = FeatureCard
export type PreviewItem = PreviewPanel
export type TestimonialItem = Testimonial
