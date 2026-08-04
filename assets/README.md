# Asset Registry

## 当前资产

| 路径 | 状态 | 用途 |
|---|---|---|
| `images/readme/banner.png` | active | GitHub README 3:1 页首视觉 |
| `images/readme/features.{png,svg}` | active | 核心能力总览 |
| `images/readme/architecture.{png,svg}` | active | 系统分层和依赖方向 |
| `images/readme/tech-stack.{png,svg}` | active | 技术栈分层 |
| `images/readme/workflow.{png,svg}` | active | 用户与系统主链路 |
| `images/readme/structure.{png,svg}` | active | 仓库目录和模块职责 |
| `images/readme/preview-shell.png` | **省略** | 本仓无资产 Gallery Preview 站 |
| `images/readme/showcase-*.png` | 待联调 | 产品实机相册；现用组件 `preview.png` 占位 |
| `images/avatar/` · `images/icon/` | 按需 | 有真实资产再建，**不用 `.gitkeep` 占位** |
| `video/` · `ppt/` · `speeches/` · `backup/` | 按需 | 有内容再建；backup 只读 |

契约 brief / prompts：`docs/outputs/prd/readme-diagrams/`。

## 视觉语言

- 主基调：深海墨蓝、精密网格、克制玻璃材质。
- 统一强调：电光青；项目强调色：青柠绿。
- 核心意象：面试题卡片、知识节点与抽象鸭形。
- Banner 不含水印、人物、难辨小字或虚假产品截图。

## 文件规则

1. README 图片放 `images/readme/`，命名使用 kebab-case。
2. 每项外部资产记录来源、许可证和获取日期。
3. 不提交含账号、密钥、用户信息的截图。
4. 大视频优先发布到 Release/对象存储，仓库保留封面和链接。
5. 替换现有资产时保留可回滚版本或在 `docs/outputs/commit-history/` 记录生成 Prompt。
6. 旧路径 `assets/theme/{ppt,script}/` 已迁移为 `assets/ppt/` · `assets/speeches/`。
7. **禁止**为空槽位添加 `.gitkeep`；用到时再建目录。
