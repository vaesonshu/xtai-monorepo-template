"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { Button } from "@workspace/ui/components/button"

export type WelcomeApp = "web" | "desktop"

const workspaces: Array<{
  path: string
  note: string
  currentIn?: WelcomeApp
  currentNote: string
}> = [
  {
    path: "apps/web",
    note: "Next.js 应用",
    currentIn: "web",
    currentNote: "Next.js 应用，当前页面",
  },
  {
    path: "apps/desktop",
    note: "Electron Forge 桌面端",
    currentIn: "desktop",
    currentNote: "Electron 桌面端，当前窗口",
  },
  {
    path: "packages/ui",
    note: "共享 shadcn/ui 组件",
    currentNote: "共享 shadcn/ui 组件",
  },
  {
    path: "packages/eslint-config",
    note: "ESLint 共享规则",
    currentNote: "ESLint 共享规则",
  },
  {
    path: "packages/typescript-config",
    note: "TypeScript 共享配置",
    currentNote: "TypeScript 共享配置",
  },
]

const tooling = [
  {
    title: "提交链路",
    items: ["Husky 钩子", "lint-staged", "commitlint", "Commitizen / cz-git"],
  },
  {
    title: "质量检查",
    items: ["ESLint", "Prettier", "cspell", "TypeScript typecheck"],
  },
  {
    title: "构建编排",
    items: ["pnpm workspace", "Turborepo", "turbo.json 任务图"],
  },
  {
    title: "应用骨架",
    items: ["Next.js Web", "Electron Desktop", "共享 UI 包"],
  },
]

const commands = [
  { cmd: "pnpm install", hint: "安装依赖" },
  { cmd: "pnpm dev", hint: "启动各应用" },
  { cmd: "pnpm commit", hint: "规范提交" },
]

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  })
}

function SectionLink({
  href,
  children,
}: {
  href: `#${string}`
  children: ReactNode
}) {
  const id = href.slice(1)

  return (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault()
        scrollToSection(id)
      }}
    >
      {children}
    </a>
  )
}

export function WelcomePage({
  currentApp,
  themeToggle,
  className,
}: {
  currentApp: WelcomeApp
  themeToggle: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative bg-background text-foreground",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_0%_-10%,oklch(0.92_0_0)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_120%_80%_at_0%_-10%,oklch(0.24_0_0)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.145_0_0_/_0.04)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.145_0_0_/_0.04)_1px,transparent_1px)] bg-size-[48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)] dark:bg-[linear-gradient(to_right,oklch(1_0_0_/_0.06)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0_/_0.06)_1px,transparent_1px)]" />
      </div>

      <div className="relative mx-auto flex min-h-[inherit] w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="flex h-14 items-center justify-between gap-4">
          <p className="font-mono text-sm tracking-tight">xtai</p>
          <div className="flex items-center gap-3">
            <p className="hidden font-mono text-xs text-muted-foreground sm:block">
              按{" "}
              <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5">
                d
              </kbd>{" "}
              切换深色模式
            </p>
            {themeToggle}
          </div>
        </header>

        <main className="flex flex-1 flex-col gap-16 pb-12 pt-6 lg:pt-10">
          <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="max-w-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
              <h1 className="text-4xl leading-[1.1] font-medium tracking-tight md:text-5xl">
                欢迎使用
                <span className="mt-2 block font-mono text-2xl tracking-tight md:text-3xl">
                  xtai-monorepo-template
                </span>
              </h1>
              <p className="mt-5 max-w-[36ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                开箱即用的 monorepo 模板，内置常用工程化文件。
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <SectionLink href="#workspace">查看仓库结构</SectionLink>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <SectionLink href="#tooling">工程化清单</SectionLink>
                </Button>
              </div>
            </div>

            <aside
              id="workspace"
              className="scroll-mt-16 rounded-xl border border-border bg-card/80 p-5 font-mono text-sm shadow-[0_18px_50px_-28px_oklch(0.145_0_0_/_0.35)] ring-1 ring-foreground/5 backdrop-blur-sm dark:shadow-[0_18px_50px_-28px_oklch(0_0_0_/_0.55)]"
            >
              <p className="text-xs text-muted-foreground">workspace</p>
              <p className="mt-2 text-foreground">xtai-monorepo-template/</p>
              <ul className="mt-4 space-y-3">
                {workspaces.map((item) => (
                  <li
                    key={item.path}
                    className="border-b border-border/70 pb-3 last:border-b-0 last:pb-0"
                  >
                    <p className="text-foreground">{item.path}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.currentIn === currentApp
                        ? item.currentNote
                        : item.note}
                    </p>
                  </li>
                ))}
              </ul>
            </aside>
          </section>

          <section
            id="tooling"
            className="grid scroll-mt-16 gap-8 md:grid-cols-2"
          >
            <div className="md:col-span-2">
              <h2 className="text-2xl font-medium tracking-tight">内置工程化</h2>
              <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                克隆后即可使用提交规范、格式化、拼写检查与任务编排。
              </p>
            </div>
            {tooling.map((group) => (
              <article key={group.title} className="border-t border-border pt-4">
                <h3 className="text-sm font-medium">{group.title}</h3>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="rounded-xl bg-foreground px-5 py-6 text-background sm:px-8">
            <h2 className="text-lg font-medium">从这里开始</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-3">
              {commands.map((item) => (
                <li key={item.cmd}>
                  <p className="text-xs text-background/70">{item.hint}</p>
                  <code className="mt-1 block font-mono text-sm">
                    {item.cmd}
                  </code>
                </li>
              ))}
            </ol>
          </section>
        </main>

        <footer className="border-t border-border py-6 text-xs text-muted-foreground">
          xtai-monorepo-template · Web / Desktop / UI 共用同一套工程约定
        </footer>
      </div>
    </div>
  )
}
