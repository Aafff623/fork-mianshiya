# Repository Assessment · 2026-07-18

## 观察

仓库在继承上游后完成了二开身份迁移。原始 README 偏教学或营销叙事，协作资产缺少模块边界、验证和风险信息。

## 已确认事实

- 产品：面向求职者与内容维护者的面试题学习、讨论和组卷平台
- 技术：React 17、Umi 3、Ant Design、Express、CloudBase、Redis、Elasticsearch
- 模块：src/ Web 前端；server/ Node 服务；cloudfunctions/ 云函数；config/ 运行配置
- 上游历史：7354f48：上游 README 格式修订；历史代码包含完整题目、评论、组卷与云函数链路
- 当前重构提交：`ab13df4`

## 处理

README 采用“定位 → 边界/功能 → 快速开始 → 架构 → 模块 → 阅读顺序 → 维护者”的结构；保留 3:1 Banner 与 upstream 溯源。源码身份迁移到 threetwoa，删除营销导流，为核心路径补充职责和失败边界注释。

## 验收

身份与营销扫描、旧包目录扫描、密钥形态扫描、`git diff --check` 和可行的构建/测试。环境或既有类型债务单独记录，不伪装为通过。
