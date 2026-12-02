import { Button } from "@workspace/ui/components/button"

import { useTheme } from "./theme-provider"

export function ThemeToggle() {
  const { toggle } = useTheme()

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={toggle}
      aria-label="切换浅色或深色主题"
    >
      切换主题
    </Button>
  )
}
