import { useEffect, useState, type ReactNode } from 'react'
import { readTheme, ThemeContext, themeStorageKey } from '@/lib/theme'
import { TooltipProvider } from '@/design-system/components/tooltip/tooltip'
import { Toast } from '@base-ui/react/toast'
import { IconX } from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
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
      <Toast.Provider timeout={5000}>
        <TooltipProvider>{children}</TooltipProvider>
        <StudioToasts />
      </Toast.Provider>
    </ThemeContext>
  )
}

function StudioToasts() {
  const { toasts } = Toast.useToastManager()
  return (
    <Toast.Portal>
      <Toast.Viewport
        aria-label="操作提示"
        className="fixed top-20 left-1/2 z-[60] flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col gap-2 outline-none"
      >
        {toasts.map((toast) => (
          <Toast.Root
            key={toast.id}
            toast={toast}
            className="flex max-w-lg items-center gap-3 rounded-lg border bg-card p-3 text-card-foreground shadow-lg"
          >
            <Toast.Title className="min-w-0 text-sm leading-6 font-normal break-words" />
            <Toast.Close
              aria-label="关闭提示"
              render={<Button variant="ghost" size="icon-xs" />}
            >
              <IconX aria-hidden="true" />
            </Toast.Close>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  )
}
