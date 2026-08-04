# CLAUDE.md

> **Output Style**: `humanizer-output-style` — see `~/.claude/skills/humanizer-output-style/SKILL.md`
>
> **Windows Rules**: `.cursor/rules/windows-path-discipline.mdc` · `.cursor/rules/windows-shell-discipline.mdc`
>
> **Answer Format**: `.cursor/rules/answer-format.mdc`
>
> 硬约束与任务流以根 `AGENTS.md` 为准；本文件只写维护协议与加载顺序。

## 三层加载

1. **L0 根入口**：`AGENTS.md` → `CONTEXT.md` → `LANGUAGES.md` → 本文件。
2. **L1 流程件**：`docs/agents/workflow.md` · `deliver.md` · `archive.md` · `domain.md` · `issue-tracker.md` · `triage-labels.md` · `voice.md`。
3. **L2 任务产物**：`docs/outputs/{report,prd,handoff,commit-history}/` · `docs/adr/`。

## 维护协议

- 改领域事实只写 `CONTEXT.md`；改共享用词只写 `LANGUAGES.md`。
- Handoff 覆盖式更新：同 theme 旧文件直接删除后写新快照。
- Commit 攒批写入 `docs/outputs/commit-history/{branch}/YYYY-MM-DD.md`，表格格式见 `.cursor/rules/commit-history.mdc`。
- 禁止新建 `docs/agents/language.md` / `docs/agents/context.md`；禁止新建 `docs/images/`。
- 媒体进 `assets/`；README 图进 `assets/images/readme/`；演示文稿 `assets/ppt/`；逐字稿 `assets/speeches/`。

## Agent skills

### Issue tracker

GitHub Issues。见 `docs/agents/issue-tracker.md`。

### Triage labels

五种 canonical 标签。见 `docs/agents/triage-labels.md`。

### Domain docs

单 CONTEXT。见 `docs/agents/domain.md`。

## 本地偏好归档

- README 预览端口：`4310`（无 port-registry；本仓独立声明）。
- 当前维护者：`threetwoa`。
- 产品层根：`src/` · `server/` · `cloudfunctions/` · `config/`。
- 完整联调依赖 CloudBase / Redis / ES；密钥仅环境变量注入。
