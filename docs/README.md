# docs/

协作与任务产物入口。人读总览见根 `README.md`；领域事实见根 `CONTEXT.md`。

## 目录

| 路径 | 职责 |
|---|---|
| `agents/` | workflow · deliver · archive · domain · issue-tracker · triage-labels · voice |
| `adr/` | 架构决策记录 |
| `glossary/` | 人 ⇄ Agent 术语对齐 |
| `knowledge/` | 可迁移知识（架构综述、课程笔记等） |
| `outputs/report/{theme}/` | 调研分析报告 |
| `outputs/prd/{theme}/` | PRD |
| `outputs/handoff/{theme}/` | 任务交接快照（覆盖式） |
| `outputs/commit-history/{branch}/` | commit 攒批摘要 |

## 反模式

- 不要在 `agents/` 下再建 `language.md` / `context.md`。
- 不要新建 `docs/images/`（图在 `assets/images/`）。
- 不要用旧路径 `docs/output/`（已统一为 `docs/outputs/`）。
