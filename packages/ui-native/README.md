# @workspace/ui-native

React Native 共享 UI，基于 [react-native-reusables](https://reactnativereusables.com/)（NativeWind + `@rn-primitives/*`）。主题 token 与 Web 的 `@workspace/ui` 共用 `packages/ui/src/styles/theme-tokens.css`。

## 添加组件

在仓库根目录执行（输出到本包 `src/components/ui`）：

```bash
pnpm dlx @react-native-reusables/cli@latest add button -c apps/app -y
```

`apps/app/components.json` 已将 `ui` / `utils` 别名指向本包，与 Web 侧 `apps/web` → `packages/ui` 的用法一致。

## 在 App 中使用

```tsx
import { Button } from "@workspace/ui-native/components/ui/button"
import { Text } from "@workspace/ui-native/components/ui/text"
import { PortalHost } from "@workspace/ui-native/portal"
```

根布局需渲染 `<PortalHost />`（Dialog、DropdownMenu 等依赖）。

## 校验

```bash
pnpm dlx @react-native-reusables/cli@latest doctor -c apps/app -y
```

NativeWind / Metro / Babel 配置在 `apps/app`；本包仅存放组件与 Tailwind 共享配置 `tailwind.config.js`。
