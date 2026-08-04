# Archive Policy

## 保留

- `docs/adr/`：仍影响当前系统的架构决策。
- `docs/outputs/commit-history/`：按分支组织的提交攒批摘要。
- `docs/outputs/handoff/`：已经执行的任务合同与交付证据。
- `docs/knowledge/`：可迁移、可复用的项目知识。

## 归档条件

主题已合并、验证记录完整且没有待 Review 的实现时，可把临时报告归档。分支合并后，对应 `commit-history/{branch}/` 移入 `commit-history/archive/`。过期事实应标记日期和替代文档，不直接删除决策链。

## 不应归档

密钥、数据库快照、用户数据、依赖缓存、构建目录和聊天转录。
