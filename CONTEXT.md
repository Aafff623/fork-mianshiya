# 面试鸭 · Context

## 一句话定位

面向求职者与内容维护者的面试题学习、讨论和组卷平台。

## 产品主链路

题目检索 → 阅读题解 → 回答/评论 → 收藏或组卷 → 管理端维护内容。

## 代码边界

src/ Web 前端；server/ Node 服务；cloudfunctions/ 云函数；config/ 运行配置。

## 技术与运行环境

React 17、Umi 3、Ant Design、Express、CloudBase、Redis、Elasticsearch。

## 当前事实

- 当前二开维护者为 `threetwoa`。
- `origin` 指向增强仓，`upstream` 指向原始项目。
- 最近二开提交 `ab13df4` 完成身份迁移、营销清理、核心注释和 README 重构。
- 上游里程碑：7354f48：上游 README 格式修订；历史代码包含完整题目、评论、组卷与云函数链路。

## 关键风险

旧版前端工具链与现代 TypeScript 的兼容；CloudBase/Redis/ES 外部配置；登录凭据只能通过 TCB_CUSTOM_LOGIN_KEY_JSON 注入。

## 推荐阅读顺序

1. README：产品定位与启动入口。
2. 本文件与 `docs/agents/domain.md`：边界和术语。
3. 入口模块与主链路服务。
4. 配置、持久化、测试和部署文件。
5. `docs/adr/` 与 `docs/output/handoff/`：决策和已交付变更。
