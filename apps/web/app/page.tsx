import { WelcomePage } from "@workspace/ui/components/welcome-page"

import { ThemeToggle } from "@/components/theme-toggle"

export default function Page() {
  return (
    <WelcomePage
      currentApp="web"
      className="min-h-[100dvh]"
      themeToggle={<ThemeToggle />}
    />
  )
}
