# Domain Map

## 布局

单 CONTEXT：根 `CONTEXT.md` + `docs/adr/`。无 `CONTEXT-MAP.md`。

## 消费规则

1. 改领域术语或硬约束 → 只改 `CONTEXT.md`。
2. 改 Agent 必须用的共享词 → 只改 `LANGUAGES.md`。
3. 架构取舍 → 新增/修订 `docs/adr/`，必要时回写 CONTEXT 摘要句。
4. 不确定标注 `【待确认】`，禁止臆测写进硬约束。

## 产品目标

面向求职者与内容维护者的面试题学习、讨论和组卷平台。

## 代码所有权

| 范围 | 职责 |
|---|---|
| `src/` | Web 前端 |
| `server/` | Node 服务 |
| `cloudfunctions/` | 云函数 |
| `config/` | 运行配置 |

## 主链路

`题目检索 → 阅读题解 → 回答/评论 → 收藏或组卷 → 管理端维护内容`

## 不变量

- 身份标识使用 `threetwoa`；上游名称仅用于来源说明。
- 业务入口不得绕过权限、校验、协议或持久化边界。
- 外部服务失败必须有显式错误或保守降级，不能伪造成功。
- 配置与凭据分离，仓库只保留安全示例。

## 已知风险

旧版前端工具链与现代 TypeScript 的兼容；CloudBase/Redis/ES 外部配置；登录凭据只能通过 `TCB_CUSTOM_LOGIN_KEY_JSON` 注入。详见 `CONTEXT.md`。
