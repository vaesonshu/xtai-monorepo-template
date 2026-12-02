import { Toaster } from "@workspace/ui/components/sonner"
import { TooltipProvider } from "@workspace/ui/components/tooltip"
import { WelcomePage } from "@workspace/ui/components/welcome-page"

import { ThemeProvider } from "./components/theme-provider"
import { ThemeToggle } from "./components/theme-toggle"

export function App() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <WelcomePage
          currentApp="desktop"
          className="min-h-full"
          themeToggle={<ThemeToggle />}
        />
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  )
}
