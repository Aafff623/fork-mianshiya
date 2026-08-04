# ADR-0000：采用 Architecture Decision Records

- 状态：Accepted
- 日期：2026-08-04
- 决策者：threetwoa

## 背景

二开仓需要保留可追溯的架构决策，避免「口头约定」与 README / chat 漂移。既有 ADR-0001 已记录身份迁移；需要明确本仓采用 ADR 作为决策载体。

## 决策

1. 跨模块、协议、数据模型、认证授权与部署拓扑变更必须新增 `docs/adr/000N-kebab-title.md`。
2. ADR 编号递增；状态使用 Proposed / Accepted / Superseded / Deprecated。
3. 领域事实仍以根 `CONTEXT.md` 为单一事实源；ADR 记录「为何如此」，不重复抄写术语表。
4. 与上游同步产生的兼容性取舍优先写 ADR，再改代码。

## 后果

优点：决策可检索、可回滚、可交接。代价：小改动需判断是否升级为 ADR；XS 文案类可不建。
