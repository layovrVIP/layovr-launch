"use client"

import { Moon, Sun, Monitor } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useHaptic } from "@/hooks/use-haptic"

export default function ThemeToggle() {
  const { theme, setTheme, isDark } = useTheme()
  const { triggerHaptic } = useHaptic()

  const toggleTheme = () => {
    const themes = ["light", "dark", "system"] as const
    const currentIndex = themes.indexOf(theme)
    const nextTheme = themes[(currentIndex + 1) % themes.length]
    setTheme(nextTheme)
    triggerHaptic("selection")
  }

  const getIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="h-4 w-4" />
      case "dark":
        return <Moon className="h-4 w-4" />
      case "system":
        return <Monitor className="h-4 w-4" />
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className="bg-white dark:bg-gray-800 rounded-full p-1.5 shadow-md hover:scale-105 transition-all duration-300 border border-gray-200 dark:border-gray-700"
      title={`Current theme: ${theme}`}
    >
      <div className="text-gray-600 dark:text-gray-400">{getIcon()}</div>
    </button>
  )
}
