# 面试鸭 · Context

## 一句话定位

面向技术求职者的面试备战工作台：题库检索、题解社区、模拟卷、收藏排行与运营审核，统一在 CloudBase / Express 数据契约下运转。

## 产品主链路

题目检索 → 阅读题解 → 回答/评论 → 收藏或组卷 → 管理端维护内容 → ES 同步保障检索质量。

## 代码边界

| 路径 | 职责 |
|---|---|
| `src/pages/` | 页面：题库、详情、试卷、个人中心、运营台、排行 |
| `src/components/` | 题目/评论/标签/编辑器/试卷等可复用组件 |
| `src/services/` | 前端请求契约（question、paper、comment…） |
| `src/models/` · `src/access.ts` | Umi 全局状态与 `canAdmin` / `canUser` / `isBan` 权限 |
| `config/routes.ts` | 信息架构与路由入口 |
| `cloudfunctions/` | CloudBase 部署单元（按业务域拆分，`cloudbaserc.json` 声明） |
| `server/src/service/` | Express 侧业务实现（与云函数按域镜像） |
| `server/src/dao` · `common/` | 数据访问；Redis / ES / 邮件公共能力 |

## 技术与运行环境

- 前端：React 17 · Umi 3 · TypeScript 4.2 · Ant Design 4 + ProComponents · `@cloudbase/js-sdk` · axios 0.24 · moment · braft-editor / react-quill · html2canvas / jspdf
- 后端：Express 4（`server/`，端口 **7592**）· Node 云函数（Nodejs10.15 runtime）· CloudBase Document DB · express-session + Redis（connect-redis）· Elasticsearch · COS · nodemailer
- 工具链偏旧（Node ≥10、Umi 3）；完整功能依赖外部服务配置；`server/package.json` 的 `dev` / `start:dev` 均以 `NODE_ENV=local node src/index.js` 启动（local 读 `config.local.js`，其余读 `config.js`）

## 架构事实

```text
React / Umi Web → services → CloudBase Functions 或 Express(/api，端口 7592)
                              ↓
                 Document DB · Redis · Elasticsearch · COS · 邮件
```

- **双后端镜像**：`server/src/index.js` 注册与云函数同名的业务路由（如 `/question/search`），统一挂 `/api` 前缀；两侧按业务域对齐，逻辑漂移是已知维护成本。
- **axios 双环境 baseURL**（`src/plugins/axios.js`）：生产 `https://fly.mianshiya.com/api`；开发 `http://local.mianshiya.com:7592/api`（依赖 hosts 把 local.mianshiya.com 指到本机），`withCredentials: true`。
- **权限模型**：`canAdmin` = `authority === 'admin'`（服务端对应 `isAdminUser`，`/op/*` 与封号、审核类接口）；`canUser` = 已登录（服务端对应 `getLoginUser`）；`isBan` = `authority === 'ban'`（`isValidUser` 拦截封禁/删除用户）。
- **业务限流常量**：同一用户每天发题 **50**、发评论 **20**、发回复 **50**（`addQuestion` / `addComment` / `addReply` 内 24h 计数）；搜索接口 `pageSize > 20 || pageNum > 20` 直接返回空；Express 全局 handler 中 `pageSize === 100` 的请求会把来源 IP 写入临时黑名单（反爬，见 `server/src/server.js`）。
- **登录双通道**（captcha → ticket）：`getCaptcha` 签发 6 位动态码（10 分钟有效）写入 user 表 → `/login` 凭 captcha 查库 + `app.auth().createTicket` 签发 ticket；前端 `src/tcb.js` 支持 CloudBase 匿名登录与 `tcbCustomLogin(captcha)` 自定义登录两条路。
- **CORS**：`server/src/server.js` 按 `CLIENT_ORIGIN` 环境变量白名单反射 Origin（逗号分隔），默认含本地开发地址与 `https://fly.mianshiya.com`，且仅在白名单命中时才带 `Access-Control-Allow-Credentials`。

## 外部依赖清单

| 依赖 | 用途 | 配置入口 |
|---|---|---|
| CloudBase（Document DB / Auth / 云函数） | 主存储、登录 ticket | `TCB_CUSTOM_LOGIN_KEY_JSON` 环境变量注入自定义登录私钥；envId 见 `src/tcb.js` 与 `server/src/config/config*.js`（现为占位） |
| Redis | session 存储 + 登录限流 | `redisConfig`（`server/src/config/config*.js`） |
| Elasticsearch | 题目搜索 / 同步 | `server/src/service/common/esService/esConfig.json` |
| SMTP（nodemailer） | 站内消息邮件通知 | `**/transporter.json`（不入库，模板见 `transporter.example.json`） |
| COS | 对象存储 | `cos-nodejs-sdk-v5`，常量见 `server/src/constant` |

## 敏感文件机制

- `.env` 不入库（模板 `.env.example`：`ENV_ID`、`CLIENT_ORIGIN`、`SESSION_SECRET`、`COOKIE_DOMAIN`）。
- `**/transporter.json` 不入库；代码加载缺失真实文件时回退示例配置并 WARN，不崩溃。
- 会话密钥 `SESSION_SECRET` 必须在部署环境注入，缺省用随机值（重启即全体会话失效）；Cookie 域 `COOKIE_DOMAIN` 缺省不设置（本地可用）。

## 已知断链（当前 Node 部署形态，如实记录）

1. **`redisService` / `esService` 云函数缺失**：二者只在 `cloudbaserc.json` 声明（VPC 配置），仓库 `cloudfunctions/` 内无对应源码，云上未部署时 `app.callFunction` 必失败。已做保守降级：
   - `/login` 限流改为 server 进程内 Redis 客户端 SETNX（3 秒锁）；Redis 不可用时放行 + WARN，登录不被阻塞。
   - `searchQuestions` 在 esService 不可用 / 非 200 时返回空列表 + WARN，不再抛 500。
2. **`src/services/topic` 模块缺失**：`src/components/TopicMenu/index.tsx` import 了不存在的 `@/services/topic`；该组件当前无任何页面引用，不影响主构建链路（见待确认项 3）。
3. **cloudfunctions 侧未同步本次加固**：纯云函数部署形态下 `getCaptcha` 仍读 `event.queryStringParameters`、`message/addMessage` 无 XSS 过滤、`question/reviewQuestion` 仍允许自审；Express 侧已修复。
4. `src/tcb.js` envId 与 `server/src/config/config*.js` 的 envId / secretId / secretKey 均为占位（`mianshiya-xxx` / `xxx`），本地跑通需自行注入。

## Backlog（明确不做 / 暂缓）

- 双后端合并、cloudfunctions 退役（动公共契约，需 ADR）。
- axios / Umi / React 大版本升级（先安全扫描再批量动）。
- docker-compose 最小可运行集文档化（无 CloudBase/ES 时前端可演示的边界尚未书面裁定）。
- 独立「改邮箱」凭据接口：`getCurrentUser` 已剔除 email，导致「我的信息」邮箱不回显、编辑表单初始为空（见待确认项 2）。

## 待确认项

1. 真实 SMTP `transporter.json` 的注入方式（运维手动放置 or 环境变量改造）。
2. email 从 `/user/current` 白名单剔除后，`MyInfo` 展示与编辑回显退化为空——是否可接受或补专用接口。
3. `TopicMenu`（专题菜单）是否保留：若保留需先补 `src/services/topic` 与后端 `/topic` 路由；`pageSize` 已降为 20 避开反爬阈值。
4. `docs/adr/0000` 实为「采用 ADR」的有效决策而非空白模板，已保留；如需重写另行决策。

## 当前事实

- 二开维护者 `threetwoa`；原作者李鱼皮（liyupi）；`origin` → `Aafff623/fork-mianshiya`，`upstream` → `liyupi/mianshiya`。
- 身份迁移遵循 ADR-0001：自有元数据迁为 `threetwoa`，README 致谢与 Git remote 保留上游溯源，第三方许可证与依赖坐标不改。
- 决策记录：`docs/adr/`（0000 采用 ADR；0001 身份迁移保持上游可追溯）。
- 本地协作草稿放根 `temp/`（gitignore，不入库）。

## 术语（领域）

| 术语 | 含义 |
|---|---|
| 题目 / Question | 面试题内容实体，含题解与标签关联，审核通过（reviewStatus=1）才发布 |
| 试卷 / Paper | 由题目组成的模拟卷，支持 PDF 导出 |
| 运营台 / OpCenter | `/op` 管理员内容与用户治理界面；`/manage` 对登录用户开放子集 |
| 双后端镜像 | `cloudfunctions/` 与 `server/src/service/` 按域对齐的两套部署形态 |
| 动态码 / captcha | 注册登录用的 6 位限时凭证，登录成功即换 ticket |
