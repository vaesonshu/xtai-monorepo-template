# shadcn/ui monorepo template

This is a Next.js monorepo template with shadcn/ui, an Electron desktop app, and shared tooling (ESLint, Prettier, Husky, Commitizen, cspell).

See [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) for project conventions (English commit messages, hooks, and quality checks).

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button"
```
