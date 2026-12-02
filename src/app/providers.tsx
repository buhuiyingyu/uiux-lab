import { useEffect, useState, type ReactNode } from 'react'
import { readTheme, ThemeContext, themeStorageKey } from '@/lib/theme'
import { TooltipProvider } from '@/design-system/components/tooltip/tooltip'
export function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(readTheme)
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () =>
      document.documentElement.classList.toggle(
        'dark',
        theme === 'dark' || (theme === 'system' && media.matches),
      )
    applyTheme()
    media.addEventListener('change', applyTheme)
    try {
      localStorage.setItem(themeStorageKey, theme)
    } catch {
      // Storage may be disabled; selection still works for this session.
    }
    return () => media.removeEventListener('change', applyTheme)
  }, [theme])
  return (
    <ThemeContext value={{ theme, setTheme }}>
      <TooltipProvider>{children}</TooltipProvider>
    </ThemeContext>
  )
}
