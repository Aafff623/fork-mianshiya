# AGENTS.md

面试鸭刷题平台二开（上游 [liyupi/mianshiya](https://github.com/liyupi/mianshiya)，身份迁移溯源见 `docs/adr/0001`）。领域事实、运行断链与 backlog 以根 `CONTEXT.md` 为单一事实源，本文件只写硬约束。

## 开始前

1. 读 `CONTEXT.md`；用 `git status --short` 确认工作区，不覆盖用户已有改动。
2. 产品层根：`src/` Web 前端 · `server/` Express(端口 7592) · `cloudfunctions/` 云函数 · `config/` 运行配置。
3. 协议、数据模型、公共 API、认证授权、部署拓扑等跨模块决策先写 `docs/adr/`。

## 硬约束

- 双后端镜像：`cloudfunctions/` 与 `server/src/service/` 按业务域对齐；改动需同步两侧，或明确说明只改一侧及原因。
- 禁止：提交任何密钥（凭据只走环境变量或被 gitignore 的本地文件）；把 mock 当生产事实；修改第三方许可证与上游溯源信息；为「统一」合并职责不同的双实现。
- 本仓新增代码附中文注释，解释职责、约束与失败行为，不复述代码语法。
- 改动最小化，只改该改的；完成后以测试、构建或实际运行结果验收，无法完整验证时在交付说明中区分代码失败、依赖未安装与外部服务未就绪。

## 验证

- 前端：根目录 `npm run tsc`、`npm run lint:js`、`npm run build`。
- 后端：`server/` 下对改动文件逐个 `node --check <file>`；完整运行依赖 CloudBase / Redis / ES，不启动服务时以静态检查为准。
- 敏感文件约定：环境变量见 `.env.example`；SMTP 凭据见 `**/transporter.example.json`，真实 `transporter.json` 不入库。

## 决策与溯源

- 架构决策统一放 `docs/adr/`（现有 0000 采用 ADR、0001 身份迁移保持上游可追溯）。
- 当前维护者 `threetwoa`；上游仅保留在来源与许可证语境。
