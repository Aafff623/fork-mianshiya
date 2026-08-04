# project-init Full · 加速评估（2026-08-04）

## 策略

- 全局默认：单 CONTEXT；canonical triage；handoff 仅 A；建 `voice.md`。
- Issue tracker：**沿用 GitHub**（已有 `issue-tracker.md` + `origin` GitHub，未改成本地 `.scratch`）。
- 配图：跳过 MiniMax；沿用已有 ≤6 张 README 契约图。
- 并行调研：以分析画布 + 仓内现状填充 CONTEXT（未启 5 子 Agent）。

## 已做

| 项 | 结果 |
|---|---|
| `.cursor/rules/` 五份 MDC | 已同步 |
| 根入口 AGENTS/CLAUDE/CONTEXT/LANGUAGES | 已覆盖式更新 |
| `docs/outputs/*` 迁移 | 完成 |
| `assets/ppt` · `speeches` | 完成 |
| ADR-0000 | 已建 |
| README Preview / 关键文档 | 已补 |
| preview-readme 壳 | 已有，端口 4310 |

## 遗留

- Gate：等人 Review init 产物后再开业务 theme。
- Showcase 真机全链路截图待联调环境。
- 工作区另有 `server/` bugfix WIP 与 `docs/knowledge/course-notes.md`，未纳入本提交。
- 【待确认】最小可运行集边界。
