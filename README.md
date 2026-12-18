# shadcn/ui monorepo template

This is a Next.js monorepo template with shadcn/ui, an Electron desktop app, and shared tooling (ESLint, Prettier, Husky, Commitizen, cspell).

See [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) for project conventions (English commit messages, hooks, and quality checks).

## Design tokens & theming

**Web** (`packages/ui`, Tailwind v4 + shadcn) and **React Native** (`apps/app`, NativeWind) share one theme file:

| Item                   | Path                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| Single source of truth | [`packages/ui/src/styles/theme-tokens.css`](./packages/ui/src/styles/theme-tokens.css)         |
| Web entry              | `packages/ui/src/styles/globals.css` imports `./theme-tokens.css`                              |
| App entry              | `apps/app/src/styles/globals.css` imports the same file                                        |
| App Tailwind mapping   | `apps/app/tailwind.config.js` (semantic colors / radius → `bg-background`, `rounded-lg`, etc.) |

To change the palette, radius, or light/dark values, **edit only `theme-tokens.css`**. Both platforms use the same CSS variables (`--background`, `--primary`, `.dark` overrides, and so on). The package also exports `@workspace/ui/theme-tokens.css` if you need to reference it elsewhere.

If the mobile app does not reflect token changes, restart Metro with a clean cache:

```bash
pnpm --filter LearnReactNative start -- --reset-cache
```

## Adding components

### Web (shadcn → `packages/ui`)

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

### React Native (react-native-reusables → `packages/ui-native`)

```bash
pnpm dlx @react-native-reusables/cli@latest add button -c apps/app -y
```

`apps/app/components.json` points aliases at `@workspace/ui-native`, same pattern as Web.

See [`packages/ui-native/README.md`](./packages/ui-native/README.md).

## Using components

**Web / Desktop:**

```tsx
import { Button } from "@workspace/ui/components/button"
```

**React Native (`apps/app`):**

```tsx
import { Button } from "@workspace/ui-native/components/ui/button"
import { PortalHost } from "@workspace/ui-native/portal"
```
