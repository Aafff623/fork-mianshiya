# Architecture Overview

## 系统定位

面向求职者与内容维护者的面试题学习、讨论和组卷平台。

## 主链路

```text
题目检索 → 阅读题解 → 回答/评论 → 收藏或组卷 → 管理端维护内容
```

## 模块边界

- src/ Web 前端
- server/ Node 服务
- cloudfunctions/ 云函数
- config/ 运行配置

## 技术栈

React 17、Umi 3、Ant Design、Express、CloudBase、Redis、Elasticsearch。

## 运行时依赖与失败模型

旧版前端工具链与现代 TypeScript 的兼容；CloudBase/Redis/ES 外部配置；登录凭据只能通过 TCB_CUSTOM_LOGIN_KEY_JSON 注入。外部依赖不可用时，系统应返回明确失败或采用文档化的保守降级；不得产生看似成功但不可审计的结果。

## 变更检查表

- 公共模型或接口是否影响多个模块？
- 配置键、扫描路径、Mapper namespace 或 SPI 文件是否同步？
- 新增外部调用是否有超时、限流和错误语义？
- 日志是否避开凭据与个人数据？
- README、CONTEXT 和 ADR 是否仍与实现一致？
