# LANGUAGES.md

共享用词入口。领域事实以 `CONTEXT.md` 为准；本文件只约束 Agent 输出必须使用的词。

## 文档与代码语言

| 场景 | 约定 |
|---|---|
| 文档 / handoff / ADR / Issue | 简体中文；首次出现的专业缩写给出英文原文 |
| 代码标识符、包名、提交类型 | 英文（`feat` / `fix` / `docs` / `chore`） |
| 用户可见文案 | 遵循项目既有中文 |

## 产品与模块用词

| 应用词 | 不要写成 | 说明 |
|---|---|---|
| 面试鸭 | mianshiya（产品对外中文名优先） | 仓库/包名可保留 `mianshiya` |
| 题目 | 试题（口语可，文档统一「题目」） | 对应 Question |
| 试卷 | 卷子（口语可） | 对应 Paper |
| 运营台 | 后台（泛称） | 路由 `/op`，需 `canAdmin` |
| 题解 | 答案（易与选择题选项混淆） | 题目附带讲解内容 |
| Express 服务 | Node 后端（可，但路径写 `server/`） | 与云函数镜像 |
| CloudBase 云函数 | 云端函数（泛称） | 路径 `cloudfunctions/` |
| threetwoa | 上游作者名（作维护者时） | 上游仅溯源语境保留 liyupi |

## Issue / Triage 用词

| 角色 | 标签字符串 |
|---|---|
| 待分诊 | `needs-triage` |
| 待补充信息 | `needs-info` |
| 可交 Agent | `ready-for-agent` |
| 需人工 | `ready-for-human` |
| 不做 | `wontfix` |

可选辅助标签：`triage:product` / `triage:design` / `triage:engineering` / `triage:quality` / `triage:docs`；优先级 `priority:p0..p3`。

## 任务流路径用词

| 产物 | 路径 |
|---|---|
| 调研报告 | `docs/outputs/report/{theme}/` |
| PRD | `docs/outputs/prd/{theme}/prd.md` |
| Handoff | `docs/outputs/handoff/{theme}/`（覆盖式更新） |
| Commit 攒批 | `docs/outputs/commit-history/{branch}/YYYY-MM-DD.md` |
| ADR | `docs/adr/000N-kebab-title.md` |
| Bug 复现脚本 | `scripts/repro-*.mjs`（有则建） |

## Preview / Showcase

| 词 | 含义 |
|---|---|
| README 预览壳 | 根 `preview-readme.html`，本地渲染 README |
| Preview 站 | 本仓**无**资产 Gallery；勿与预览壳混称 |
| Showcase | 产品主链路实机/组件预览图（`assets/images/readme/showcase-*` 或组件内 `preview.png`） |
