import { createContext, useContext } from 'react'
export type Theme = 'light' | 'dark' | 'system'
export const themeStorageKey = 'uiux-theme'
export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system'
}
export function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(themeStorageKey)
    return isTheme(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}
export const ThemeContext = createContext<{
  theme: Theme
  setTheme: (theme: Theme) => void
} | null>(null)
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within Providers')
  return context
}
