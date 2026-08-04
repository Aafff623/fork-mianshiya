# 面试鸭 · Context

## 一句话定位

面向技术求职者的面试备战工作台：题库检索、题解社区、模拟卷、收藏排行与运营审核，统一在 CloudBase / Express 数据契约下运转。

## 产品主链路

题目检索 → 阅读题解 → 回答/评论 → 收藏或组卷 → 管理端维护内容 → ES 同步保障检索质量。

## 目标用户与核心实体

| 维度 | 说明 |
|---|---|
| 目标用户 | 求职者（练习）+ 内容维护者（审核/运营） |
| 核心实体 | 题目 / 标签 / 试卷 / 评论回复 / 用户分 / 消息举报 |
| 部署形态 | 静态前端 + Serverless 函数，或云托管 Express |
| 二开状态 | 上游兼容 rebrand；营销清理；核心路径中文注释 |

## 代码边界

| 路径 | 职责 |
|---|---|
| `src/pages/` | 页面：题库、详情、试卷、个人中心、运营台、排行 |
| `src/components/` | 题目/评论/标签/编辑器/试卷等可复用组件 |
| `src/services/` | 前端请求契约（question、paper、comment…） |
| `src/models/` · `access.ts` | Umi 全局状态与 `canAdmin` / `canUser` 权限 |
| `config/routes.ts` | 信息架构与路由入口 |
| `cloudfunctions/` | CloudBase 部署单元（按业务域拆分） |
| `server/src/service/` | Express 侧业务实现（与云函数镜像） |
| `server/src/dao` · `common/` | 数据访问；Redis / ES / 邮件公共能力 |
| `docs/` · 本文件 | 协作资产、ADR、agents、outputs |

## 技术与运行环境

- 前端：React 17 · Umi 3 · TypeScript 4.2 · Ant Design 4 + ProComponents · `@cloudbase/js-sdk` · axios · moment · braft-editor / react-quill · html2canvas / jspdf
- 后端：Express 4（`server/`）· Node 云函数 · CloudBase Document DB · Session/Redis · Elasticsearch · COS · nodemailer
- 定时：积分排行 / ES 同步
- 工具链偏旧（Node ≥10、axios 0.24、Umi 3）；完整功能依赖外部服务配置

## 架构事实

```text
React / Umi Web → services → CloudBase Functions 或 Express(/api)
                              ↓
                 Document DB · Redis · Elasticsearch · COS · 邮件
```

- Express 在 `server/src/index.js` 注册与云函数同名的业务路由（如 `/question/search`），统一挂在 `/api` 前缀下。
- 推荐用 Node 服务替代纯云函数，便于调试、多环境与成本控制。

### 权限模型

| 能力 | 条件 | 典型路由 |
|---|---|---|
| `canAdmin` | `authority === admin` | `/op/*` 运营全量 |
| `canUser` | 已登录 | `/manage/question`、写操作 |
| `isBan` | `authority === ban` | 封禁拦截 |

### 核心模块（摘要）

| 模块 | 说明 |
|---|---|
| 题库与标签 | 增删改审、收藏、分享、随机题、推荐；标签树与专题 |
| 试卷 | 组卷、作答视图、PDF 导出 |
| 评论 · 回复 · 消息 | 点赞/审核、站内消息、举报闭环 |
| 运营台 OpCenter | `/op` 需 canAdmin；`/manage` 对登录用户开放子集 |
| ES + 搜索历史 | `searchQuestions` / `syncQuestionsToES`；Redis 缓存与限流 |
| 登录与积分 | 匿名登录 + 验证码自定义登录（ticket）；周期榜 / userScore |

## 当前事实

- 当前二开维护者为 `threetwoa`；原作者为李鱼皮（liyupi）。
- `origin` → `Aafff623/fork-mianshiya`；`upstream` → `liyupi/mianshiya`。
- 单 CONTEXT：根 `CONTEXT.md` + `docs/adr/`（无 `CONTEXT-MAP.md`）。
- Issue tracker：GitHub Issues（见 `docs/agents/issue-tracker.md`）。
- README 本地预览壳：根目录 `preview-readme.{html,css,js}`，端口 `4310`（含 `window.__PREVIEW_README__`）。
- 本仓无独立资产 Gallery Preview 站（省略 `preview-shell.png`）；产品演示用 Showcase / 组件预览图。
- project-init 五维评估：`docs/outputs/report/project-init/assessment.md`（2026-08-05 细致版）。

## 关键风险

| 优先级 | 风险 | 建议方向 |
|---|---|---|
| 高 | 外部依赖多，本地难完整跑通 | docker-compose + `.env.example`；文档化最小可运行集 |
| 高 | 工具链老化（Umi3/React17/Node10 云函数） | 评估升级；云函数 runtime 升级 |
| 中 | envId / 登录密钥配置易踩坑 | 启动时校验必填环境变量 |
| 中 | `proxy.ts` 仍可能指向预览站 | 改为本地 Express `/api` 或文档说明 |
| 中 | axios / 依赖 CVE 面偏旧 | 安全扫描后批量升级关键依赖 |
| 低 | 云函数与 Express 双份逻辑漂移 | 抽共享实现或单一源 |

硬约束：登录凭据只能通过 `TCB_CUSTOM_LOGIN_KEY_JSON` 注入；勿将真实密钥提交仓库；`src/tcb.js` 中 envId 现为占位。

## 推荐阅读顺序

1. `README.md`：产品定位与启动入口。
2. 本文件与 `docs/agents/domain.md`：边界和术语。
3. `config/routes.ts` → `src/layouts/BasicLayout.tsx` → `src/services/`。
4. `src/pages/Questions` · `QuestionDetail` → `server/src/service/`。
5. `docs/adr/` 与 `docs/outputs/handoff/`：决策和已交付变更。

## 术语（领域）

| 术语 | 含义 |
|---|---|
| 题目 / Question | 面试题内容实体，含题解与标签关联 |
| 试卷 / Paper | 由题目组成的模拟卷 |
| 运营台 / OpCenter | 管理员内容与用户治理界面 |
| 双后端镜像 | `cloudfunctions/` 与 `server/src/service/` 按域对齐的两套部署形态 |
| 【待确认】最小可运行集 | 无 CloudBase/ES 时前端可演示的边界尚未书面裁定 |
