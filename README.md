<p align="center">
  <h1 align="center">面试鸭 — 面试题库与备战工作台</h1>
  <p align="center"><em>围绕搜索、专题、题解、评论与模拟卷组织技术面试学习</em></p>
</p>

<p align="center"><img src="assets/images/readme/banner.png" alt="面试鸭 Banner" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-17-61dafb?style=for-the-badge&labelColor=0f172a" alt="React">
  <img src="https://img.shields.io/badge/Umi-3-028fe4?style=for-the-badge&labelColor=0f172a" alt="Umi">
  <img src="https://img.shields.io/badge/CloudBase-Serverless-6366f1?style=for-the-badge&labelColor=0f172a" alt="CloudBase">
</p>

<p align="center"><a href="#产品定位">定位</a> · <a href="#能力矩阵">能力</a> · <a href="#preview">Preview</a> · <a href="#产品画册">Showcase</a> · <a href="#快速开始">快速开始</a> · <a href="#架构">架构</a> · <a href="#关键文档">文档</a></p>

---

## 产品定位

面试鸭是面向技术求职者的面试备战工作台。它将题目、标签、专题、模拟卷和社区互动组织在同一套检索与权限模型下，便于定向练习与二次开发。

## 能力矩阵

<p align="center"><img src="assets/images/readme/features.png" alt="核心能力总览" width="100%"></p>

| 领域 | 能力 | 主要模块 |
|---|---|---|
| 内容 | 题目、题解、标签、专题 | `src/pages/Questions` · `QuestionDetail` |
| 学习 | 收藏、兴趣、搜索历史、排行 | `src/pages/AccountCenter` |
| 模拟 | 卷子组织与作答 | `src/pages/Papers` |
| 互动 | 评论、回复、举报、消息 | `src/components` · `server/src/service` |
| 治理 | 审核、用户、内容运营 | `src/pages/OpCenter` |
| 检索 | 条件查询与 Elasticsearch 同步 | `server/src/service/common/esService` |

## 主链路

<p align="center"><img src="assets/images/readme/workflow.png" alt="产品主链路" width="100%"></p>

## 快速开始

```bash
git clone https://github.com/Aafff623/fork-mianshiya.git
cd fork-mianshiya
npm install
npm run start:dev
```

常用验证：

```bash
npm run tsc
npm run lint:js
npm run build
```

> 运行完整功能需要配置 CloudBase、Redis、Elasticsearch 以及邮件/存储等外部服务。不要将密钥提交到仓库。

## 技术栈

<p align="center"><img src="assets/images/readme/tech-stack.png" alt="技术栈分层" width="100%"></p>

## 架构

<p align="center"><img src="assets/images/readme/architecture.png" alt="系统架构" width="100%"></p>

```text
React / Umi Web
      ↓ services
CloudBase Functions 或 Express Server
      ↓
Document DB · Redis cache · Elasticsearch · Object Storage
```

| 路径 | 职责 |
|---|---|
| `src/pages/` | 页面级数据组装与交互 |
| `src/components/` | 题目、评论、用户与编辑器组件 |
| `src/services/` | 前端请求契约 |
| `cloudfunctions/` | CloudBase 部署单元 |
| `server/src/service/` | Express 服务对应的业务实现 |
| `src/models/` | Umi 全局状态与用户会话 |

## 目录结构

<p align="center"><img src="assets/images/readme/structure.png" alt="仓库目录结构" width="100%"></p>

```text
fork-mianshiya/
├── src/                 # React / Umi Web（pages · components · services · models）
├── config/              # 路由与运行配置（含 routes.ts）
├── server/              # Express 业务实现（与云函数域镜像）
├── cloudfunctions/      # CloudBase 部署单元
├── docs/                # agents · adr · glossary · knowledge · outputs
├── assets/images/readme/# README 契约配图
├── preview-readme.*     # README 本地预览壳（端口 4310）
├── AGENTS.md · CONTEXT.md · LANGUAGES.md · CLAUDE.md
└── README.md
```

### 模块阅读顺序

1. `config/routes.ts` — 掌握产品信息架构。
2. `src/layouts/BasicLayout.tsx` — 了解会话、导航和全局边界。
3. `src/services/` — 确认前后端数据契约。
4. `src/pages/Questions` 与 `QuestionDetail` — 阅读核心题库流程。
5. `server/src/service/` — 对照业务校验、缓存和搜索行为。
6. `cloudfunctions/` — 需要 Serverless 部署时再阅读对应入口。

## Preview

本仓是单产品 Web 应用，**不**单独建资产 Gallery Preview 站（故无 `preview-shell.png`）；本地用 README 预览壳核对文档排版。Preview ≠ Showcase。

### 启动

```bash
# 仓库根目录
python -m http.server 4310
# 浏览器打开
# http://127.0.0.1:4310/preview-readme.html
```

必须经 HTTP 打开；`file://` 无法 `fetch` README。

### 怎么浏览

1. 打开预览壳，确认 Banner / 能力表 / 架构图渲染正常。
2. 点「重新加载」刷新刚改的 README。
3. 产品界面演示见下方 Showcase（非 Preview 站）。

## 产品画册

Showcase：回答「产品主链路长什么样」。真机全链路截图待联调后落盘为 `assets/images/readme/showcase-*.png`。

### 推荐演示路径

| 步骤 | 路由 / 入口 | 预期 |
|---|---|---|
| 1 | `/questions` | 题库列表与筛选 |
| 2 | 题目详情页 | 题解阅读与评论入口 |
| 3 | `/papers` | 模拟卷浏览 / 组卷 |
| 4 | `/op`（需 admin） | 运营审核闭环 |

### 现有预览（占位）

| 试题列表组件预览 |
|:---:|
| [![试题列表组件](src/components/ExamQuestionList/preview.png)](src/components/ExamQuestionList/preview.png) |

> 完整产品实机图应由可运行环境重新截图；二维码、账号和用户数据必须脱敏。勿用文生图伪造 Showcase。
## 视觉画册

点击缩略图可查看原始矢量图：

| | |
|:---:|:---:|
| [![Features](assets/images/readme/features.png)](assets/images/readme/features.svg)<br>**Features** · 核心能力 | [![Architecture](assets/images/readme/architecture.png)](assets/images/readme/architecture.svg)<br>**Architecture** · 系统边界 |
| [![Tech Stack](assets/images/readme/tech-stack.png)](assets/images/readme/tech-stack.svg)<br>**Tech Stack** · 技术分层 | [![Workflow](assets/images/readme/workflow.png)](assets/images/readme/workflow.svg)<br>**Workflow** · 主链路 |
| [![Structure](assets/images/readme/structure.png)](assets/images/readme/structure.svg)<br>**Structure** · 仓库地图 | |

## 关键文档

| 文件 | 职责 |
|---|---|
| `CONTEXT.md` | 领域事实、技术栈、风险 |
| `LANGUAGES.md` | Agent 共享用词 |
| `AGENTS.md` | Agent 硬约束与任务流 |
| `CLAUDE.md` | 维护协议与三层加载 |
| `docs/agents/workflow.md` | Issue → PRD → handoff → Review |
| `docs/adr/` | 架构决策 |
| `docs/outputs/` | report / prd / handoff / commit-history |
| `assets/README.md` | 媒体约定 |

## 维护与上游

原作者：**李鱼皮（[liyupi](https://github.com/liyupi)）**。当前二次开发版本由 **threetwoa** 维护。上游项目为 [liyupi/mianshiya](https://github.com/liyupi/mianshiya)；上游引用仅用于溯源，不代表当前维护身份。

## 许可证

请查看仓库内的 `LICENSE` 与第三方依赖声明。
