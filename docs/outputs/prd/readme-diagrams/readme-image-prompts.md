# README Image Prompts · 面试鸭

执行层：可投喂 GPT image-to-image / 同类模型。  
**现状**：六张契约图已落盘 `assets/images/readme/`，**本轮禁止重生**；下列 Prompt 供日后换图或回滚时使用。

视觉标准：全局 skill `readme-polish/references/visual-standards.md`。

---

## §0 全局规范

### 项目定位

面试鸭 — 面向技术求职者的面试备战工作台：题库检索、题解社区、模拟卷、收藏排行与运营审核。

### 视觉总调

- 色板：深海墨蓝底 · 电光青主强调 · 青柠绿点缀  
- 材质：精密网格、克制玻璃、柔和体积光  
- 意象：题卡 / 知识节点 / 抽象鸭形（极克制）  
- 禁止：水印、虚假品牌 Logo、密集小字、无关人物、紫粉赛博默认风、把 Showcase 文生图当成实机 UI

### 命名契约

`banner` · `features` · `architecture` · `tech-stack` · `workflow` · `structure` ·（可选）`preview-shell` · `showcase-*`  
落盘：`assets/images/readme/<name>.png`

### 给 GPT 的系统指令模板（可粘贴）

```text
You are generating premium GitHub README diagram assets for “面试鸭” (interview prep workbench).
Style: deep navy background, precise modular grid, luminous cyan + lime accent, elegant glass, soft volumetric light, generous negative space.
No watermark, no tiny unreadable text, no real-brand logos, no photorealistic people, no purple-neon AI-slop look.
Prefer clean information hierarchy suitable for light/dark GitHub README embedding.
```

### 出图优先级

P0：banner / features / architecture / tech-stack / workflow（**已完成**）  
P1：structure（**已完成**）  
P2：showcase-*（截图，非文生图）  
—：preview-shell（本仓省略）

---

## banner.png

| 字段 | 值 |
|---|---|
| asset | `banner.png` |
| 比例 | 3:1 |
| README 章节 | Header |
| 状态 | **已落盘 · 勿重生** |
| reference_image | `readme-polish/references/banner/`（任选一标杆） |

**一句话**：深海墨蓝横幅，题卡与知识节点抽象构图，传达「面试备战工作台」。

**英文 Prompt**

```text
Premium 3:1 GitHub README hero banner for “面试鸭”, visual metaphor for an interview question bank and prep workbench, deep navy background, precise modular grid, luminous cyan with lime accent, elegant glass panels suggesting flashcards and knowledge nodes, soft volumetric light, generous negative space, high-end developer product branding, crisp balanced composition, no watermark, no tiny text, no logos, no people.
```

**Avoid**：卡通吉祥物占满画面；仿冒腾讯云/鱼皮品牌 Logo；截图拼贴。

---

## features.png

| 字段 | 值 |
|---|---|
| asset | `features.png` |
| README 章节 | 能力矩阵 |
| 状态 | **已落盘 · 勿重生** |

**节点（须出现）**：题库检索 · 题解社区 · 模拟卷 · 收藏/排行 · 运营审核 · ES 检索

**英文 Prompt**

```text
Clean features overview diagram for “面试鸭” README, six capability tiles: question bank search, solution community, mock papers, favorites & ranking, ops moderation, Elasticsearch retrieval; deep navy panels, cyan borders, lime accent marks, modular grid, readable short Chinese or English labels, generous spacing, no watermark, no people.
```

---

## architecture.png

| 字段 | 值 |
|---|---|
| asset | `architecture.png` |
| README 章节 | 架构 |
| 状态 | **已落盘 · 勿重生** |
| 标杆选型 | client-server / capability-infographic |

**节点**：React/Umi Web → services → CloudBase Functions **或** Express `/api` → Document DB · Redis · ES · COS · 邮件

**英文 Prompt**

```text
System architecture diagram for “面试鸭”: top layer React/Umi web, middle CloudBase functions or Express API, bottom Document DB Redis Elasticsearch object storage mail; clear downward arrows, deep navy canvas, cyan connectors, lime highlights on dual-backend branch, crisp labels, no watermark, no tiny illegible text.
```

---

## tech-stack.png

| 字段 | 值 |
|---|---|
| asset | `tech-stack.png` |
| README 章节 | 技术栈 |
| 状态 | **已落盘 · 勿重生** |

**分层**：Frontend (React/Umi/TS/AntD) · Backend (Express/CloudBase) · Data (DB/Redis/ES/COS) · Tooling

**英文 Prompt**

```text
Layered tech-stack infographic for “面试鸭”: Frontend React 17 Umi 3 TypeScript Ant Design; Backend Express CloudBase functions; Data Document DB Redis Elasticsearch COS; tooling lint build; horizontal layers, deep navy, cyan separators, lime accent chips, readable labels, no watermark.
```

---

## workflow.png

| 字段 | 值 |
|---|---|
| asset | `workflow.png` |
| README 章节 | 主链路 |
| 状态 | **已落盘 · 勿重生** |

**步骤**：检索题目 → 读题解 → 评论互动 → 收藏/组卷 → 运营审核 → ES 同步

**英文 Prompt**

```text
Left-to-right product workflow for “面试鸭”: search questions → read solutions → comment → favorite or assemble paper → ops review → Elasticsearch sync; decision-friendly chevrons, deep navy, cyan arrows, lime checkpoints, clear stage labels, no watermark, no people photos.
```

---

## structure.png

| 字段 | 值 |
|---|---|
| asset | `structure.png` |
| README 章节 | 模块阅读顺序 / 目录结构 |
| 状态 | **已落盘 · 勿重生** |
| 备注 | README **另须**直接呈现 Markdown 仓库树（本图为辅） |

**节点**：`src/` · `server/` · `cloudfunctions/` · `config/` · `docs/` · `assets/`

**英文 Prompt**

```text
Repository structure map for “面试鸭” monorepo-style layout: src web, server Express, cloudfunctions, config, docs, assets; tidy tree or block map, deep navy, cyan folder accents, lime for entry points, readable path labels, no watermark.
```

---

## preview-shell.png · preview-*.png

| 字段 | 值 |
|---|---|
| method | screenshot（若未来建 Gallery） |
| 状态 | **本仓省略** — 单产品 Web，无资产 Gallery Preview 站 |
| 替代 | 根目录 `preview-readme.html`（README 渲染壳，端口 4310） |

勿用文生图伪造 Preview 站。

---

## showcase-*.png

| 字段 | 值 |
|---|---|
| method | **screenshot**（Playwright / 实机） |
| 状态 | **待联调** |
| 现占位 | `src/components/ExamQuestionList/preview.png` |
| 建议文件名 | `showcase-questions.png` · `showcase-question-detail.png` · `showcase-papers.png` · `showcase-op-center.png` |

**截图前**：脱敏二维码、账号、用户数据；禁止文生图冒充实机 UI。

**推荐演示路径**（截图顺序）

1. `/questions` 题库列表  
2. `/qd/:id` 题目详情与题解  
3. `/papers` 模拟卷  
4. `/op` 运营台（需 admin）  
