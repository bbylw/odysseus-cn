<p align="center">
  <img src="https://raw.githubusercontent.com/odysseus-dev/odysseus/dev/assets/branding/odysseus-wordmark.png" alt="Odysseus" width="238">
</p>

<p align="center">
  一个自托管的 AI 工作台，涵盖聊天、智能体、研究、文档、邮件、笔记、日历与本地模型工作流。
</p>

<p align="center">
  <a href="#quick-start">快速开始</a> ·
  <a href="https://github.com/odysseus-dev/odysseus/blob/dev/website/setup.md">安装指南</a> ·
  <a href="https://github.com/odysseus-dev/odysseus/blob/dev/CONTRIBUTING.md">贡献指南</a> ·
  <a href="https://github.com/odysseus-dev/odysseus/blob/dev/ROADMAP.md">路线图</a>
</p>

<p align="center">
  <a href="https://repology.org/project/odysseus-ai/versions"><img src="https://repology.org/badge/vertical-allrepos/odysseus-ai.svg" alt="Packaging status"></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/odysseus-dev/odysseus/dev/assets/branding/odysseus-browser.jpg" alt="Odysseus 界面">
</p>

---

## 快速开始

> `dev` 是默认分支，会最先获得最新改动。如果你想要更精选、更稳定的分支，请使用 [`main`](https://github.com/odysseus-dev/odysseus/tree/main)。

```bash
git clone https://github.com/odysseus-dev/odysseus.git
cd odysseus
cp .env.example .env
# 首次启动前，请在 .env 中设置 ODYSSEUS_ADMIN_PASSWORD。
docker compose up -d --build
```

当容器健康后，打开 `http://localhost:7011`。使用独立依赖镜像时，请在首次启动前设置 `ODYSSEUS_ADMIN_PASSWORD`。凭据获取、升级准备与故障恢复请见 [容器启动指南](https://github.com/odysseus-dev/odysseus/blob/dev/docs/container-startup.md)。

Compose 文件会拉取官方多架构镜像 `ghcr.io/odysseus-dev/odysseus`（每次推送到 `main` 和 `dev` 时由 CI 发布），仅在拉取失败时本地构建——因此即使主机没有构建工具链也能使用，例如作为 [Portainer](https://www.portainer.io/) 栈。

**生产部署：** 请固定使用不可变标签，而不是 `:latest`。`:latest` 和裸 `:X.Y.Z` 标签会在每次推送到 `main` 时变动，但 `:X.Y.Z-<sha>`（例如 `1.0.2-7c8070f`）始终指向某一次具体构建：

```bash
ODYSSEUS_IMAGE=ghcr.io/odysseus-dev/odysseus:1.0.2-7c8070f docker compose up -d
```

本地安装、GPU 说明、Windows/macOS 指引、HTTPS 与配置参考，请见 [安装指南](https://github.com/odysseus-dev/odysseus/blob/dev/website/setup.md)。

## 功能特性

- **聊天 + 智能体** — 本地/API 模型、工具、MCP、文件、终端、技能与记忆。
- **模型食谱（Cookbook）** — 感知硬件的模型推荐、下载与部署。
- **深度研究** — 多步骤联网研究，阅读来源并生成报告。
- **模型对比** — 盲测式的模型并排比较与综合分析。
- **文档** — 写作优先的编辑器，支持 AI 编辑、建议、Markdown、HTML、CSV 与语法高亮。
- **邮件** — IMAP/SMTP 收件箱，支持分类、标签、摘要、提醒与回复草稿。
- **笔记、任务 + 日历** — 提醒、待办、定时智能体任务与 CalDAV 同步。
- **更多** — 图库/图片编辑器、主题、上传、网页搜索、预设、会话与双因素认证（2FA）。

## 演示

完整的悬停即播演示页面见 [Odysseus 落地页](https://odysseus-dev.github.io/odysseus/)，其源码位于 [`website/`](https://github.com/odysseus-dev/odysseus/tree/dev/website/)。

## 贡献

欢迎参与帮助。最佳切入点是全新安装测试、服务商配置问题、移动端/编辑器打磨、文档，以及小而聚焦的重构。参见 [CONTRIBUTING.md](https://github.com/odysseus-dev/odysseus/blob/dev/CONTRIBUTING.md) 与 [ROADMAP.md](https://github.com/odysseus-dev/odysseus/blob/dev/ROADMAP.md)。

## 安全

Odysseus 是一个带有强大本地工具的自托管工作台。请保持认证开启，不要把私有数据放入 Git，也不要把原始模型/服务端口暴露到公网。

- 任何可网络访问的部署都应保持 `AUTH_ENABLED=true`。
- 本地开发之外请保持 `LOCALHOST_BYPASS=false`。

部署详情请见 [安装指南](https://github.com/odysseus-dev/odysseus/blob/dev/website/setup.md#security-notes)。

## 社区与增长

<p align="center">
  <a href="https://trendshift.io/repositories/43167">
      <a href="https://trendshift.io/repositories/43167?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-43167" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/43167/monthly" alt="odysseus-dev%2Fodysseus | Trendshift" width="230"/></a>
  </a>
</p>

<p align="center">
  <a href="https://star-history.dera.page/#odysseus-dev/odysseus&type=date&legend=top-left">
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcset="https://star-history.dera.page/svg?repos=odysseus-dev/odysseus&type=date&theme=dark&legend=top-left"
      />
      <source
        media="(prefers-color-scheme: light)"
        srcset="https://star-history.dera.page/svg?repos=odysseus-dev/odysseus&type=date&legend=top-left"
      />
      <img
        src="https://star-history.dera.page/svg?repos=odysseus-dev/odysseus&type=date&legend=top-left"
        alt="Odysseus GitHub star history"
        width="100%"
      />
    </picture>
  </a>
</p>

## 许可证

AGPL-3.0-or-later——参见 [LICENSE](LICENSE) 与 [ACKNOWLEDGMENTS.md](https://github.com/odysseus-dev/odysseus/blob/dev/ACKNOWLEDGMENTS.md)。
