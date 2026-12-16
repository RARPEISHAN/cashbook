# 记账本（obsidian-cashbook）

在 Obsidian 中以 Markdown 管理月度账本、收支分类与储蓄目标的插件。

- 插件 id：`obsidian-cashbook`
- 显示名：记账本
- 当前状态：工程基建阶段（空插件骨架，仅占位 ribbon 图标与占位命令）

## 需求与设计

项目需求、技术设计与开发节点见本地 `docs/` 目录（设计文档通过 `.gitignore` 排除，不随仓库分发）：

- `docs/财务记账系统需求方案.md`
- `docs/技术设计.md`
- `docs/开发节点任务清单.md`

## 环境要求

- Node.js 18+（推荐 22）
- Obsidian 1.13.1+

## 开发

```bash
npm ci          # 按 package-lock.json 安装依赖
npm run dev     # 监听 src/ 变化，实时打包到 main.js
npm run build   # 类型检查 + 生产构建
npm run lint    # ESLint 检查
```

调试时保持 `npm run dev` 常驻，把本目录放在测试库的
`.obsidian/plugins/obsidian-cashbook/` 下，在 Obsidian 中启用插件，
修改代码后在 Obsidian 里重载插件（或 `Ctrl+R`）即可看到效果。

## 目录结构

```
src/
  main.ts        插件入口：只做注册与装配，不含业务逻辑
```

后续按 `docs/技术设计.md` 的分层扩展：`src/data/`（纯逻辑，零 Obsidian 依赖）、
`src/vault/`（唯一调用 Vault API 的层）、`src/ui/`（界面）、`src/bases/`（Base 模板）。

## 许可

0BSD
