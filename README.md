# Odysseus
───────────────────────────────────────────────
 ⊹ ࣪ ˖ ૮( ˶ᵔ ᵕ ᵔ˶ )っ  Odysseus vers. 1.0
───────────────────────────────────────────────

![Odysseus](https://raw.githubusercontent.com/pewdiepie-archdaemon/odysseus/main/docs/odysseus.jpg)

一个自托管的 AI 工作台 -- 目标是成为 ChatGPT 和 Claude 那种 UI 体验的自托管版本。但更有趣、更好玩。运行在你自己的硬件上，使用你自己的数据 -- 本地优先、隐私优先、没有后门。

## 功能特性
  - **聊天** -- 与任意本地模型或 API 对话；添加模型超级简单。<br> <sub>vLLM · llama.cpp · Ollama · OpenRouter · OpenAI</sub>
  - **智能体** -- 把工具交给它，让它自己完成整个任务。<br> <sub>基于 [opencode](https://github.com/anomalyco/opencode) · MCP · 网页 · 文件 · 终端 · 技能 · 记忆</sub>
  - **模型食谱（Cookbook）** -- 扫描你的硬件，推荐模型，点击下载并部署.. 就这么简单！<br> <sub>基于 [llmfit](https://github.com/AlexsJones/llmfit) · VRAM 感知 · GGUF / FP8 / AWQ · 适配评分 · vLLM / llama.cpp 服务</sub>
  - **深度研究** -- 多步骤运行，收集、阅读并综合来源信息，生成精美的可视化报告。<br> <sub>改编自 [通义深度研究](https://github.com/Alibaba-NLP/DeepResearch)</sub>
  - **模型对比** -- 一个有趣的工具，可以并排比较模型。完全盲测，零偏见！<br> <sub>多模型 · 盲测 · 综合分析</sub>
  - **文档** -- 由你来写文本，AI 在旁协助，而不是反过来。<br> <sub>多标签编辑器 · markdown · HTML · CSV · 语法高亮 · AI 编辑 · 建议</sub>
  - **记忆 / 技能** -- 持久化记忆和技能，你的智能体会随着时间进化，越来越了解你和你的任务！<br> <sub>ChromaDB · fastembed (ONNX) · 向量 + 关键词检索 · 导入/导出</sub>
  - **邮件** -- 内置 AI 分类的 IMAP/SMTP 收件箱：紧急提醒、自动标签、自动摘要、自动回复草稿、自动垃圾邮件过滤。<br> <sub>IMAP · SMTP · 按账户路由 · CalDAV 感知</sub>
  - **笔记 & 任务** -- 快速笔记附带提醒功能，待办列表，以及智能体可以执行的定时任务。<br> <sub>笔记提醒 · 清单 · cron 风格任务 · ntfy / 浏览器 / 邮件通知渠道</sub>
  - **日历** -- 本地优先的日历，支持 CalDAV 同步到 Radicale / Nextcloud / Apple / Fastmail。<br> <sub>CalDAV 拉取 · .ics 导入/导出 · 按日历设色 · 智能体感知</sub>
  - **移动端支持** -- 在手机上看起来和运行都很棒，不仅仅是桌面端。<br> <sub>响应式 · 可安装 (PWA) · 触摸手势</sub>
  - **更多** -- 还有更多等你探索，欢迎来试试！<br> <sub>图片编辑器 · 主题编辑器 · 文件上传（视觉 + PDF）· 网页搜索 · 预设 · 会话 · 2FA</sub>

## 演示
完整的悬停播放导览位于[着陆页](https://github.com/pewdiepie-archdaemon/odysseus/blob/main/docs/index.html) (`docs/index.html`)。

<details>
<summary>截图 / 动画</summary>

### 聊天 & 智能体
![聊天 & 智能体](https://raw.githubusercontent.com/pewdiepie-archdaemon/odysseus/main/docs/chat.gif)
### 深度研究
![深度研究](https://raw.githubusercontent.com/pewdiepie-archdaemon/odysseus/main/docs/research.gif)
### 模型对比
![模型对比](https://raw.githubusercontent.com/pewdiepie-archdaemon/odysseus/main/docs/compare.gif)
### 文档
![文档](https://raw.githubusercontent.com/pewdiepie-archdaemon/odysseus/main/docs/document.gif)
### 笔记 & 任务
![笔记 & 任务](https://raw.githubusercontent.com/pewdiepie-archdaemon/odysseus/main/docs/notes.gif)

</details>

## 快速开始

默认配置开箱即用：克隆、运行，然后在**设置**中配置模型/搜索/邮件。
只有需要部署级别的覆盖项（如 `APP_BIND`、`APP_PORT`、`AUTH_ENABLED`、`DATABASE_URL` 或预设管理员密码）时才需要编辑 `.env`。

首次设置时，Odysseus 会创建一个管理员账户（默认为 `admin`，可通过 `ODYSSEUS_ADMIN_USER` 自定义），
并在终端打印临时密码。Docker 安装的话，同一行内容可在 `docker compose logs odysseus` 中查看。
使用该密码进行首次登录，然后在**设置**中修改。

想要贡献？请查看 [CONTRIBUTING.md](https://github.com/pewdiepie-archdaemon/odysseus/blob/main/CONTRIBUTING.md) 了解环境搭建、测试和
Pull Request 规范。

### Docker（推荐）
```bash
git clone https://github.com/pewdiepie-archdaemon/odysseus.git
cd odysseus
cp .env.example .env       # 可选，但建议显式设置默认值
docker compose up -d --build
```
容器运行正常后打开 `http://localhost:7000`。Docker Compose 默认将 Web UI
绑定到 `127.0.0.1`。如果端口被占用，在 `.env` 中设置 `APP_PORT=7001`
并重建容器。只有当你确实需要局域网/反向代理访问时，才设置 `APP_BIND=0.0.0.0`。

### 原生 Linux / macOS
```bash
git clone https://github.com/pewdiepie-archdaemon/odysseus.git
cd odysseus
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python setup.py
python -m uvicorn app:app --host 127.0.0.1 --port 7000
```
环境要求：Python 3.11+。Cookbook 还需要 `tmux` 用于后台模型下载和服务。
应用本身很轻量；本地模型服务才是重头戏，取决于模型、运行时、GPU 和 VRAM，
因此小型主机可以连接 API 或远程模型服务器。只有当你确实需要局域网/反向代理
访问时才使用 `--host 0.0.0.0`。

### Apple Silicon
macOS 上的 Docker 无法使用 Metal GPU。要在 M 系列 Mac 上使用 GPU 加速的
Cookbook，请原生运行 Odysseus：

```bash
git clone https://github.com/pewdiepie-archdaemon/odysseus.git
cd odysseus
./start-macos.sh
```

启动后访问 `http://127.0.0.1:7860`。要通过可信的局域网/VPN（如 Tailscale）
将服务暴露到你的手机，绑定所有网络接口：

```bash
ODYSSEUS_HOST=0.0.0.0 ./start-macos.sh
# 然后打开 http://<tailscale-ip>:7860
```

该脚本也会在启动时读取 `.env`，因此其中设置的 `APP_BIND=0.0.0.0` 和
`APP_PORT` 会自动生效，无需每次运行时通过命令行覆盖。

在绑定到非回环地址之前，保持 `AUTH_ENABLED=true`（默认值）。不要将此端口
直接暴露到公网。要构建可点击的应用包装器：

```bash
./build-macos-app.sh
```

<details>
<summary>Cookbook、GPU、Ollama 及故障排除说明</summary>

**Docker 捆绑服务。** Compose 会启动 Odysseus、ChromaDB、SearXNG 和 ntfy。
Odysseus 和捆绑服务端口默认绑定到 `127.0.0.1`，因此可从主机访问，
但不会暴露到你的局域网/公网，除非你主动配置。

**Docker 中的 Cookbook 存储。** 下载的文件位于 `./data/huggingface`
（容器内为 `~/.cache/huggingface`）。Cookbook 安装的 Python CLI 和
服务引擎位于 `./data/local`（容器内为 `~/.local`），因此在容器重建后仍然存在。

**远程服务器。** 在 **Cookbook -> 设置 -> 服务器** 中，生成 Odysseus SSH 密钥
并将公钥添加到远程服务器的 `~/.ssh/authorized_keys`。从主机也可以运行：

```bash
ssh-copy-id -i data/ssh/id_ed25519.pub user@server
```

**NVIDIA Docker GPU 叠加层。** 仅 CPU 用户可跳过此部分。
`scripts/check-docker-gpu.sh` 诊断 GPU 直通情况，并可选择安装主机运行时
或更新 `.env`。Cookbook 只能检测 Docker 暴露给容器的 GPU —— 如果主机运行时
未配置，Cookbook 会看到 iGPU、其他显卡或 CPU，而不是你的 NVIDIA GPU。

```bash
# 只读诊断（默认 —— 不安装任何东西，不编辑 .env）：
scripts/check-docker-gpu.sh

# 打印操作系统特定的安装命令但不执行：
scripts/check-docker-gpu.sh --print-install-commands

# 在 Ubuntu/Debian 上安装 NVIDIA Container Toolkit（需要 sudo）：
scripts/check-docker-gpu.sh --install-nvidia-toolkit

# 将 COMPOSE_FILE 写入 .env（仅在 GPU 直通确认正常后）：
scripts/check-docker-gpu.sh --enable-nvidia-overlay

# 完整辅助设置 —— 安装工具包，然后在直通正常时启用叠加层：
scripts/check-docker-gpu.sh --install-nvidia-toolkit --enable-nvidia-overlay
```

安全说明：
- 应用绝不会自动安装主机 GPU 运行时。
- 应用绝不会自动编辑 `.env`。
- `.env` 仅在显式传入 `--enable-nvidia-overlay` 时才会被修改，
  且仅在 GPU 直通成功之后。`--yes` 跳过提示但不会绕过直通检查。
- `--enable-nvidia-overlay` 创建的 `.env.bak.*` 备份文件会被 Git 和
  Docker 构建上下文忽略。

要手动启用而不使用脚本，在 `.env` 中添加：

```bash
COMPOSE_FILE=docker-compose.yml:docker/gpu.nvidia.yml
```

**AMD / ROCm。** AMD GPU 直通未自动化。请手动添加：

```bash
COMPOSE_FILE=docker-compose.yml:docker/gpu.amd.yml
```

关于 NVIDIA/AMD GPU 支持，还请阅读所选叠加文件中的注释：[docker/gpu.nvidia.yml](https://github.com/pewdiepie-archdaemon/odysseus/blob/main/docker/gpu.nvidia.yml) 或 [docker/gpu.amd.yml](https://github.com/pewdiepie-archdaemon/odysseus/blob/main/docker/gpu.amd.yml)。

启用任一叠加层后验证：

```bash
docker compose exec odysseus nvidia-smi -L   # NVIDIA
docker compose exec odysseus rocm-smi        # AMD
```

> **GPU 直通 ≠ llama.cpp CUDA。** `nvidia-smi` 在容器内正常输出仅确认了
> Docker GPU 访问，但 llama.cpp 还需要 `cudart` 和 CUDA Toolkit 运行时。
> 如果 Cookbook 日志显示 `Unable to find cudart library`、`Could NOT find CUDAToolkit`、
> `CUDA Toolkit not found` 或张量/层被分配到 CPU，这是 Cookbook/llama.cpp
> 的构建问题 —— 而非 Docker 直通故障。请通过 **Cookbook → 依赖** 重新安装
> 服务引擎以获取 CUDA 支持的构建版本。

**Docker 中使用 Ollama。** 如果 Ollama 运行在宿主机上，在设置中添加此端点：

```text
http://host.docker.internal:11434/v1
```

Ollama 必须监听在其自身回环接口之外：

```bash
OLLAMA_HOST=0.0.0.0:11434 ollama serve
```

**常用检查命令。**

```bash
docker compose ps
docker compose logs --tail=120 odysseus
docker compose logs odysseus | grep -E 'ChromaDB|MemoryVectorStore|DEGRADED'
```

**macOS 详细信息。** `start-macos.sh` 安装 Homebrew 依赖、创建虚拟环境、
运行设置并在端口 `7860` 启动 uvicorn（因为 AirPlay 通常占用 `7000`）。
它使用 llama.cpp/Ollama 进行 Metal 加速。vLLM/SGLang 仅支持 CUDA/ROCm，
无法在 macOS 上运行。MLX 专属模型不在 Odysseus 服务范围内。

</details>

### 原生 Windows

**一键启动脚本**（创建虚拟环境、安装依赖、运行设置、启动服务器；可安全重复执行）：

```powershell
git clone https://github.com/pewdiepie-archdaemon/odysseus.git
cd odysseus
powershell -ExecutionPolicy Bypass -File .\launch-windows.ps1
```

或手动操作：

```powershell
git clone https://github.com/pewdiepie-archdaemon/odysseus.git
cd odysseus
py -3.11 -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
python setup.py
python -m uvicorn app:app --host 127.0.0.1 --port 7000
```

如果 `python` 指向较旧的解释器，请在创建虚拟环境时使用 `py -3.12`（或其他已安装的
3.11+ 版本）。

**环境要求：** Python 3.11+。核心应用（聊天、智能体、记忆、文档、邮件、日历、
深度研究）完全原生运行。完整的 **Cookbook** 后台模型下载和智能体终端工具还需要
安装 [Git for Windows](https://git-scm.com/download/win)（提供 `bash.exe`）。
vLLM/SGLang 的本地 GPU *服务*需要 Linux/WSL2；在 Windows 上使用本地模型，
[Ollama](https://ollama.com/download) 是最简单的方案 —— 在设置中将 Odysseus 指向
`http://localhost:11434/v1`。

打开 `http://localhost:7000`，使用生成的管理员密码登录，
然后在**设置**中配置其他所有内容。

## 安全说明
Odysseus 是一个拥有强大本地工具的自托管工作台：终端访问、文件上传、模型下载、网页研究、
邮件/日历集成和 API 令牌。请将其视为管理控制台来对待。

- 任何网络可访问的部署都保持 `AUTH_ENABLED=true`。
- 本地开发之外保持 `LOCALHOST_BYPASS=false`。
- 当 Odysseus 通过可信反向代理或私有访问网关以 HTTPS 提供服务时，使用 `SECURE_COOKIES=true`。
- 不要在没有 HTTPS 和可信反向代理或私有访问层的情况下直接将其暴露到公网。
- 将 `.env`、`data/`、`logs/`、数据库、上传文件、生成媒体、备份、认证/会话文件、API 密钥以及模型/提供商令牌排除在 Git 和私有共享之外。它们默认已被忽略。
- 首次启动后检查 `data/auth.json`：除非有意为之，否则禁用开放注册，只将你自己的账户设为管理员，并将演示/测试账户设为非管理员。
- 非管理员用户默认无法使用终端/Python/文件读写，且 MCP 管理、API 令牌、Webhook、模型/Cookbook 服务、备份/保险库和应用设置等路由/工具仅限管理员使用。其他功能由按用户权限控制，因此在暴露部署之前请检查每个用户的权限。
- 轮换任何曾被粘贴到共享聊天、演示、截图或日志中的 API 密钥或令牌。
- 如果启用了 API 令牌或 Webhook，为每个集成创建单独的令牌，并删除未使用的令牌。
- 手动开发运行时优先绑定到 `127.0.0.1`；只有当你确实需要局域网/反向代理访问时才绑定到 `0.0.0.0`。
- 将 ChromaDB、SearXNG、ntfy、Ollama、vLLM、llama.cpp、数据库和原始模型/提供商 API 保持在内部使用。只通过可信代理或私有访问层暴露经过认证的 Odysseus Web/API 入口。
- 在发布 Fork 之前，运行 `git status --short` 确认没有来自 `.env`、`data/`、`logs/`、上传文件、备份或本地数据库的私有文件被暂存。

### 私有或代理部署
Odysseus 在其应用端口上提供纯 HTTP 服务。Docker Compose 默认将 Odysseus 和捆绑服务绑定到 `127.0.0.1`，因此典型的生产/私有部署方式为：

1. 保持 Odysseus 在本地运行，例如 `127.0.0.1:7000`。
2. 在可信的反向代理或私有访问网关处终结 HTTPS。
3. 将经过认证的 Odysseus Web/API 入口放在该层后面。
4. 保持原始服务和模型端口仅在内部使用。

Cloudflare Access、Tailscale、Caddy、nginx 和 Traefik 都适合这种模式；Odysseus 不强制要求其中任何一个。如果你的访问层与 Odysseus 在同一主机上，代理到 `http://127.0.0.1:7000` 并保持 `AUTH_ENABLED=true`、`LOCALHOST_BYPASS=false` 和 `SECURE_COOKIES=true`。

默认文档/Compose 设置中的常用内部端口：

| 端口 | 服务 |
|---|---|
| `7000` | Odysseus 原始应用端口 |
| `8080` | SearXNG |
| `8091` | ntfy |
| `8100` | ChromaDB 主机端口（用于手动/Compose 访问） |
| `11434` | Ollama |
| `8000-8020` | 常见本地模型/提供商 API |

## 参与贡献
欢迎提供帮助。最佳的切入点包括：全新安装测试、提供商配置 Bug、移动端/编辑器优化、
文档和小型聚焦重构。查看 [ROADMAP.md](https://github.com/pewdiepie-archdaemon/odysseus/blob/main/ROADMAP.md) 了解当前的待帮助列表。

## 配置
大部分设置在应用内通过 `/setup` 或**设置**完成。使用 `.env`
设置部署级别的默认值和首次启动前需要存在的密钥。关键设置：

| 变量 | 默认值 | 说明 |
|---|---|---|
| `LLM_HOST` | `localhost` | 你的 LLM 服务器（例如 `llm-host.local:8000`） |
| `LLM_HOSTS` | -- | 用于模型发现的逗号分隔列表 |
| `OPENAI_API_KEY` | -- | 可选的 OpenAI 密钥。除非需要预置，否则建议在应用内添加提供商。 |
| `SEARXNG_INSTANCE` | `http://localhost:8080` | SearXNG 地址。Docker 会覆盖为 `http://searxng:8080`。 |
| `SEARXNG_SECRET` | 首次 Docker 启动时生成 | 可选的 SearXNG cookie/CSRF 密钥。除非需要固定，否则留空。 |
| `APP_BIND` | `127.0.0.1` | Docker Compose Web UI 的主机绑定地址。仅在需要局域网/反向代理访问时使用 `0.0.0.0`。 |
| `APP_PORT` | `7000` | Docker Compose Web UI 的主机端口。 |
| `AUTH_ENABLED` | `true` | 启用/禁用登录 |
| `LOCALHOST_BYPASS` | `false` | 仅用于开发的回环请求认证绕过。共享/网络部署时保持为 false。 |
| `SECURE_COOKIES` | `false` | 当通过可信代理或私有访问网关以 HTTPS 提供 Odysseus 服务时设为 true。 |
| `DATABASE_URL` | `sqlite:///./data/app.db` | 数据库连接字符串 |
| `CHROMADB_HOST` | `localhost` | 向量记忆的 ChromaDB 主机。Docker 会覆盖为 `chromadb`。 |
| `CHROMADB_PORT` | `8100` | 手动主机运行时的 ChromaDB 端口。Docker 会覆盖为 `8000`。 |
| `EMBEDDING_URL` | -- | 兼容 OpenAI 的嵌入端点 |

### 内置 MCP 服务器（可选设置）

Odysseus 在启动时自动注册几个内置 MCP 服务器。基于 npx 的服务器（当前为浏览器服务器 `@playwright/mcp`）仅在其 npm 包已在本地 npx 缓存中时才启动。如果某个包未被缓存，该服务器会被跳过，并在启动日志中说明如何操作，因此全新安装不会因多分钟的 npm 下载而阻塞，也不会因缺少 Playwright 系统依赖而挂起。

要启用浏览器 MCP（页面导航、截图、视觉），运行一次：

```bash
npx -y @playwright/mcp@latest --version
```

这会安装 `@playwright/mcp` 及 Playwright（共约 300MB）。重启 Odysseus 后，该服务器将在启动时自动注册。

## 架构
```
app.py                   # FastAPI 入口点
core/      认证、数据库、中间件、常量
src/       llm_core、agent_loop、agent_tools、chat_processor、search/
routes/    聊天、会话、文档、记忆、模型 … 端点
services/  文档、记忆、搜索、hwfit (Cookbook) …
static/    index.html + app.js + style.css + js/（模块化前端）
docs/      着陆页 (index.html) + 预览动画
```

## 数据存储
所有用户数据位于 `data/`（已被 gitignore）：`app.db`（会话、消息、文档）、
`memory.json`、`presets.json`、`uploads/`、`personal_docs/`、`chroma/`、`settings.json`。

## Star 历史

<a href="https://www.star-history.com/?repos=pewdiepie-archdaemon%2Fodysseus&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=pewdiepie-archdaemon/odysseus&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=pewdiepie-archdaemon/odysseus&type=date&legend=top-left" />
   <img alt="Star 历史图表" src="https://api.star-history.com/chart?repos=pewdiepie-archdaemon/odysseus&type=date&legend=top-left" />
 </picture>
</a>

## 许可证
MIT -- 详见 [LICENSE](https://github.com/pewdiepie-archdaemon/odysseus/blob/main/LICENSE) 和 [ACKNOWLEDGMENTS.md](https://github.com/pewdiepie-archdaemon/odysseus/blob/main/ACKNOWLEDGMENTS.md)。

```
                                  |
                                 |||
                                |||||
                  |    |    |   |||||||
                 )_)  )_)  )_)   ~|~
                )___))___))___)\  |
               )____)____)_____)\\|
             _____|____|____|_____\\\__
             \                       /
       ~^~^~~^~^~~^~^~~^~^~~^~^~~^~^~~^~^~~^~^~
               ~^~  all aboard!  ~^~
       ~^~^~~^~^~~^~^~~^~^~~^~^~~^~^~~^~^~~^~^~
```

---

> 本 README 汉化自 [https://github.com/pewdiepie-archdaemon/odysseus](https://github.com/pewdiepie-archdaemon/odysseus)
