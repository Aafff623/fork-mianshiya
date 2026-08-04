# AGENTS.md

> **Output Style**: `humanizer-output-style` skill — 统一语气风格与去 AI 味配置。加载路径：`skills/humanizer-output-style/SKILL.md`
>
> **Windows Rules**: `.cursor/rules/windows-path-discipline.mdc` · `.cursor/rules/windows-shell-discipline.mdc`
>
> **Answer Format**: `.cursor/rules/answer-format.mdc`（含白话 Mermaid）
>
> **Commit History**: `.cursor/rules/commit-history.mdc` → `docs/outputs/commit-history/`

## 项目使命

面向求职者与内容维护者的面试题学习、讨论和组卷平台。维护目标是让上游能力可持续二开，同时保持来源、许可证和行为边界清晰。

## 单一事实源

| 事实类型 | 入口 |
|---|---|
| 领域术语与硬约束 | `CONTEXT.md` |
| 共享用词 | `LANGUAGES.md` |
| Agent 硬约束 / 任务流门禁 | 本文件 |
| 人读摘要与运行说明 | `README.md` |

禁止再维护 `docs/agents/language.md` / `docs/agents/context.md`。

## 开始任务前

1. 阅读 `CONTEXT.md`、`LANGUAGES.md` 与 `docs/agents/domain.md`。
2. 用 `git status --short` 确认工作区；用户改动不得覆盖。
3. 定位产品层根：`src/` Web 前端；`server/` Node 服务；`cloudfunctions/` 云函数；`config/` 运行配置。
4. 功能变更先关联 GitHub Issue；跨模块决策先写 ADR。
5. 涉及外部服务时确认本地配置使用环境变量，不提交凭据。

## 变更边界

- 允许：修复、测试、文档、可验证的重构和明确批准的业务功能。
- 需 ADR：协议、数据库模型、公共 API、跨模块依赖、认证授权和部署拓扑。
- 禁止：修改第三方许可证；把 mock 当生产事实；提交密钥；为了「统一」合并具有不同职责的双实现。
- 注释解释职责、约束、失败行为和设计理由，不复述代码语法；本仓新增代码附中文注释。

## 任务流摘要

```text
GitHub Issue
  → docs/outputs/report/{theme}/     # 可选调研
  → docs/outputs/prd/{theme}/prd.md  # PRD 批准前不写功能代码
  → docs/outputs/handoff/{theme}/    # 覆盖式更新
  → 实施 → Review【停】→ commit
  → docs/outputs/commit-history/{branch}/YYYY-MM-DD.md
```

规模：XS 可直改；S+ 写 handoff；L 必须 ADR + 分阶段。详见 `docs/agents/workflow.md`。

## 验证

`npm run tsc`；`npm run build`；`server` 目录执行 `npm test`（依赖准备完成后）。

无法运行完整验证时，交付说明必须区分代码失败、依赖未安装和外部服务未就绪。

## 交付与 Review 门禁

- Handoff：`docs/outputs/handoff/<theme>/`（合同见 `docs/agents/deliver.md`）。
- 提交前：`git diff --check`；扫描身份残留、营销文案与密钥形态。
- Review 先于 commit；PRD 未批准不写业务功能代码。

## Agent skills

### Issue tracker

GitHub Issues（`Aafff623/fork-mianshiya`）为任务编号来源。详见 `docs/agents/issue-tracker.md`。

### Triage labels

使用五种 canonical 标签：`needs-triage` / `needs-info` / `ready-for-agent` / `ready-for-human` / `wontfix`。详见 `docs/agents/triage-labels.md`。

### Domain docs

单 CONTEXT：根 `CONTEXT.md` + `docs/adr/`。详见 `docs/agents/domain.md`。

## 项目规则资产

`.cursor/rules/` 已同步五份 MDC（Windows path/shell · answer-format · AGENTS · commit-history），`alwaysApply: true`。语义只改用户级真相源后再同步。

## 执行提示

- README 预览：仓库根 `python -m http.server 4310` → `http://127.0.0.1:4310/preview-readme.html`。
- 维护者标识：`threetwoa`；上游只在来源与许可证语境保留。
- 输出语气：`docs/agents/voice.md`（项目级，覆盖全局 humanizer 细节）。
