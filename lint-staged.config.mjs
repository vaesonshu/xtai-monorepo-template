import path from "node:path"

const WORKSPACES = [
  { prefix: "apps/web/", cwd: "apps/web" },
  { prefix: "apps/desktop/", cwd: "apps/desktop" },
  { prefix: "packages/ui/", cwd: "packages/ui" },
  { prefix: "packages/eslint-config/", cwd: "packages/eslint-config" },
]

function quote(file) {
  return `"${file.replace(/"/g, '\\"')}"`
}

function toRepoRelative(file) {
  const normalized = file.replace(/\\/g, "/")
  const repoRoot = process.cwd().replace(/\\/g, "/")
  if (normalized.startsWith(`${repoRoot}/`)) {
    return normalized.slice(repoRoot.length + 1)
  }
  return normalized
}

function workspaceCwd(file) {
  const normalized = toRepoRelative(file)
  return WORKSPACES.find((entry) => normalized.startsWith(entry.prefix))?.cwd
}

function eslintTasks(files) {
  const byCwd = new Map()

  for (const file of files) {
    const cwd = workspaceCwd(file) ?? "."
    if (!byCwd.has(cwd)) {
      byCwd.set(cwd, [])
    }
    byCwd.get(cwd).push(file)
  }

  const commands = []

  for (const [cwd, workspaceFiles] of byCwd) {
    const targets =
      cwd === "."
        ? workspaceFiles.map(quote)
        : workspaceFiles.map((file) =>
            quote(path.relative(cwd, toRepoRelative(file)).replace(/\\/g, "/"))
          )

    if (cwd === ".") {
      commands.push(
        `pnpm exec eslint --fix --no-warn-ignored ${targets.join(" ")}`
      )
    } else {
      commands.push(
        `pnpm --dir ${cwd} exec eslint --fix --no-warn-ignored ${targets.join(" ")}`
      )
    }
  }

  return commands
}

/** @type {import('lint-staged').Configuration} */
export default {
  "*.{ts,tsx,mts,cjs,mjs,js}": (files) => [
    ...eslintTasks(files),
    `prettier --write ${files.map(quote).join(" ")}`,
  ],
  "*.{md,json,css,yml,yaml}": ["prettier --write"],
  "*.{ts,tsx,md}": (files) =>
    `cspell --no-must-find-files --no-progress ${files.map(quote).join(" ")}`,
}
