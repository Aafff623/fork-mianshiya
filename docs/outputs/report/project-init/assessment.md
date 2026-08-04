# project-init Full · 五维细致评估（2026-08-05）

> 对照 `project-init` SKILL：Phase A / B 查缺补齐。  
> 事实源：仓内实文件 + Cursor canvas `fork-mianshiya-analysis.canvas.tsx`。  
> 未改 `server/` 业务 WIP；未重跑生图（既有 ≤6 张契约图沿用）。

## 策略（全局默认）

| 项 | 取值 |
|---|---|
| Issue tracker | **沿用 GitHub**（`Aafff623/fork-mianshiya`） |
| Triage | 五种 canonical 标签 |
| CONTEXT 形态 | 单文档：`CONTEXT.md` + `docs/adr/`（无 CONTEXT-MAP） |
| Handoff | 仅场景 A（覆盖式快照） |
| 输出语气 | 建 `docs/agents/voice.md` |
| 产品层根 | `src/` · `server/` · `cloudfunctions/` · `config/` |
| 配图 | 沿用已有契约图；**不**重生；无 Gallery → 省略 `preview-shell.png` |

---

## Agent 1 · 项目结构

| 路径 | 职责 |
|---|---|
| `src/pages/` | 题库 / 详情 / 试卷 / 个人中心 / 运营台 / 排行 / 标签 |
| `src/components/` | 题目、评论、标签、编辑器、试卷等可复用组件 |
| `src/services/` · `src/models/` | 前端契约与 Umi 全局状态 |
| `config/routes.ts` | 信息架构入口 |
| `cloudfunctions/` | 15+ 业务域 CloudBase 部署单元 |
| `server/src/service/` | Express 镜像实现（与云函数按域对齐） |
| `docs/` · `assets/` | 协作资产与媒体 |
| 根入口 | `AGENTS.md` · `CLAUDE.md` · `CONTEXT.md` · `LANGUAGES.md` · `README.md` |

入口命令：根 `npm run start:dev`；`server/` 内 `npm run start:dev`（需外部服务）。

---

## Agent 2 · 技术栈

| 层 | 技术 |
|---|---|
| 前端 | React 17 · Umi 3 · TypeScript 4.2 · Ant Design 4 + ProComponents |
| 客户端 SDK | `@cloudbase/js-sdk` · axios · moment · braft-editor / react-quill · html2canvas / jspdf |
| 后端 | Express 4（`server/`）· Node 云函数 |
| 数据 / 中间件 | CloudBase Document DB · Redis · Elasticsearch · COS · nodemailer |
| 工具链风险 | Node ≥10、axios 0.24、Umi 3 偏旧；完整功能依赖外部配置 |

---

## Agent 3 · 资产现状

| 资产 | 加速版状态 | 细致版结论 |
|---|---|---|
| `.cursor/rules/` 五份 MDC | 已同步 | 与用户级 hash 一致 ✅ |
| 根 AGENTS/CLAUDE/CONTEXT/LANGUAGES | 已覆盖 | humanizer + Windows + answer-format 引用齐全 ✅ |
| `docs/agents/*` | 七件齐全 | 无 `language.md` / `context.md` ✅ |
| `docs/outputs/{report,prd,handoff,commit-history}` | 已迁 | 有真实产物，非空壳 ✅ |
| `docs/adr/0000` · `0001` | 已有 | ✅ |
| `assets/images/readme/` 六契约图 | 已有 | **勿重生** ✅ |
| `preview-shell.png` | 未建 | 单产品仓声明省略 Gallery → **可省略** |
| `showcase-*.png` | 组件 `preview.png` 占位 | 真机全链路待联调 |
| `preview-readme.*` | 迷你三件套 | **缺 `__PREVIEW_README__` / 端口文案** → 本轮升级 |
| 空槽 `.gitkeep` | backup/avatar/icon/video/ppt/speeches | **违规范** → 本轮删除 |
| `readme-diagram-brief` / `image-prompts` | 仅 banner 残片 | **本轮补全契约** |
| 五维报告 | 加速一页纸 | **本文件替换** |

---

## Agent 4 · 业务领域

- **定位**：面试备战工作台（题库检索 · 题解社区 · 模拟卷 · 收藏排行 · 运营审核）。
- **主链路**：检索题目 → 读题解 → 评论互动 → 收藏/组卷 → 运营审核 → ES 同步。
- **权限**：`canAdmin` / `canUser` / `isBan`（见 `CONTEXT.md`）。
- **双后端镜像**：`cloudfunctions/` 与 `server/src/service/` 按域对齐；推荐 Node 服务便于调试。
- **术语**：见 `LANGUAGES.md` + `docs/glossary/terms.md`。

---

## Agent 5 · 规范差距（本轮修复清单）

| # | 差距 | 动作 |
|---|---|---|
| 1 | 五维报告过薄 | 本文件细化 |
| 2 | brief / prompts 仅 banner | 补齐六契约 + Preview/Showcase 槽位说明 |
| 3 | preview-readme 非规范壳 | 升级为 `__PREVIEW_README__` + 端口 `4310` |
| 4 | 空目录 `.gitkeep` | 删除（按需再建） |
| 5 | README 缺直接呈现的目录树 | 增加 Markdown 仓库树（禁 `<details>`） |
| 6 | Showcase 路径未写成推荐链路 | README 补推荐路径表 + `showcase-*` 槽位 |
| 7 | `server/` bugfix WIP | **不纳入本提交** |
| 8 | `course-notes.md` / `handoff/server-bugfix` | **不纳入本提交** |

---

## Phase A / B 验收快照（细致后）

### Phase A

- [x] 五份 MDC · alwaysApply
- [x] 根入口 + humanizer / Windows / answer-format
- [x] agents 无 language/context 冗余
- [x] outputs / adr / knowledge / glossary
- [x] assets README；空 gitkeep 清除
- [x] ADR-0000
- [x] Full 调研填充 CONTEXT（既有 + 本报告）

### Phase B

- [x] README 结构 · Preview（声明省略 Gallery）· Showcase 占位
- [x] 六契约图存在且引用一致（不重生）
- [x] brief + image-prompts 契约完整
- [x] preview-readme 壳绑定端口 4310
- [ ] Gate：等人 Review 后再开业务 theme
- [ ] Showcase 真机全链路截图（待联调）

## 遗留

1. Gate 后才开大规模业务 theme。  
2. 【待确认】最小可运行集边界。  
3. 工作区脏改动：`server/` · `docs/knowledge/course-notes.md` · `docs/outputs/handoff/server-bugfix/` — 另 theme 处理。
