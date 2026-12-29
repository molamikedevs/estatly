/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

const STORAGE_KEY = "theme"
const deviceDark = window.matchMedia("(prefers-color-scheme: dark)")

interface ThemeContextValue {
  isDark: boolean
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The user's own choice, "light" or "dark". Null: follow the device
  const [choice, setChoice] = useState(() => localStorage.getItem(STORAGE_KEY))
  const [deviceIsDark, setDeviceIsDark] = useState(deviceDark.matches)

  const isDark =
    choice === "dark" || choice === "light" ? choice === "dark" : deviceIsDark

  // The device setting can change while the app is open
  useEffect(() => {
    const handleChange = () => setDeviceIsDark(deviceDark.matches)
    deviceDark.addEventListener("change", handleChange)
    return () => deviceDark.removeEventListener("change", handleChange)
  }, [])

  // <html> is outside React, so its class is set in an effect
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  function toggleTheme() {
    const next = isDark ? "light" : "dark"
    localStorage.setItem(STORAGE_KEY, next)
    setChoice(next)
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within a ThemeProvider")
  return context
}
