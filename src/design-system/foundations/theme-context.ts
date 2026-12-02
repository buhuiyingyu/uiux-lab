import { createContext, useContext } from 'react'

export const ThemePortalContext = createContext<HTMLDivElement | null>(null)
export function useThemePortal() {
  return useContext(ThemePortalContext)
}
