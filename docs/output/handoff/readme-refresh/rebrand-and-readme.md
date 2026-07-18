# Handoff · Rebrand and README

- 状态：completed
- 完成日期：2026-07-18
- 提交：`ab13df4`
- 维护者：threetwoa

## 范围

身份/包名迁移、营销清理、核心注释重写、README 信息架构、初始化资产补全。

## 实施边界

没有主动改变产品主流程；第三方许可证、依赖坐标和 upstream 来源保留。需要外部服务的验证不伪造通过。

## 验证

`npm run tsc；npm run build；server 目录执行 npm test（依赖准备完成后）`

## 风险

旧版前端工具链与现代 TypeScript 的兼容；CloudBase/Redis/ES 外部配置；登录凭据只能通过 TCB_CUSTOM_LOGIN_KEY_JSON 注入。

## 回滚

以提交 `ab13df4` 为原子边界回退身份迁移；若仅回退文档，应确保包名和 README 不重新产生冲突身份。
