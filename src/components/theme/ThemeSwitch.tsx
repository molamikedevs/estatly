import { useTheme } from "@/components/theme/theme-provider"
import { Button } from "@/components/ui/button"

export default function ThemeSwitch() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <Button variant="outline" onClick={toggleTheme}>
      {isDark ? "Switch to light" : "Switch to dark"}
    </Button>
  )
}
