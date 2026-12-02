# 贡献与项目规范

本仓库为 pnpm + Turborepo 单体仓库，Web（Next.js）、Desktop（Electron Forge）与共享 UI（`packages/ui`）共用同一套质量工具。

## 环境要求

- Node.js **>= 22.13.0**（Electron Forge 要求；根目录 `package.json` 中 Volta 固定为 24.x）
- pnpm **>= 9**（推荐与 `packageManager` 字段一致）
- 首次启动 Desktop 会下载 Electron 二进制。仓库默认使用 [npmmirror](https://npmmirror.com/mirrors/electron/)；若需改源，设置 `ELECTRON_MIRROR`。

## 常用命令

| 命令              | 说明                                              |
| ----------------- | ------------------------------------------------- |
| `pnpm dev`        | 并行启动各 app 的 dev（Turbo）                    |
| `pnpm lint`       | 全仓 ESLint                                       |
| `pnpm format`     | Prettier 格式化                                   |
| `pnpm typecheck`  | TypeScript 检查                                   |
| `pnpm spellcheck` | cspell 拼写检查                                   |
| `pnpm commit`     | 交互式 Conventional Commit（Commitizen / cz-git） |

## Git 提交规范

- 提交说明使用 **英文**，遵循 [Conventional Commits](https://www.conventionalcommits.org/)。
- 推荐通过 `pnpm commit` 生成提交信息，避免手写格式错误。
- `commit-msg` 钩子由 **commitlint** 校验；不符合规范的提交会被拒绝。

示例：

```text
feat(desktop): add tray icon support

fix(ui): correct dialog focus trap on nested sheets
```

## Git 钩子（Husky）

安装依赖时会执行 `prepare`，自动配置 Husky：

- **pre-commit**：`lint-staged` — 对暂存文件运行 ESLint（可自动 fix）、Prettier、cspell
- **commit-msg**：`commitlint` — 校验提交说明

跳过钩子仅在你明确知道后果时使用（例如 `git commit --no-verify`），日常开发请勿跳过。

## ESLint

- 共享配置：`packages/eslint-config`（`base` / `next-js` / `react-internal` / `electron`）
- 各包入口：`apps/*/eslint.config.js`、`packages/ui/eslint.config.js`
- 根目录 `.eslintrc.js` 仅作 Turborepo 占位与全局 ignore，规则以各包 flat config 为准

## Prettier

- 配置：根目录 `.prettierrc`
- Tailwind 类名排序：`prettier-plugin-tailwindcss`（样式表指向 `packages/ui/src/styles/globals.css`）

## 拼写检查（cspell）

- 配置：根目录 `cspell.json`
- 项目专有名词已加入 `words`；新增库名/产品名时请同步更新词典
- CI 与本地均可运行 `pnpm spellcheck`

## 在 monorepo 中改 shadcn 组件

在 `apps/web` 下添加组件（输出到 `packages/ui`）：

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

引用方式：

```tsx
import { Button } from "@workspace/ui/components/button"
```
