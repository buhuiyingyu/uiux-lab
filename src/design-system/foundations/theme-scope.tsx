import { useState, type ComponentProps, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { cssVariables, defaultConfig } from './config'
import type { DesignConfig } from './types'
import { ThemePortalContext } from './theme-context'

const defaultTheme = defaultConfig()

/** Standalone theme boundary. Overlays retain this theme when portalled to body. */
export function ThemeScope({
  config = defaultTheme,
  className = '',
  style,
  children,
  ...props
}: ComponentProps<'div'> & { config?: DesignConfig }) {
  const [portal, setPortal] = useState<HTMLDivElement | null>(null)
  const variables = cssVariables(config) as CSSProperties
  return (
    <ThemePortalContext value={portal}>
      <div
        {...props}
        className={`uiux-theme uiux-container ${className}`}
        style={{ ...variables, ...style }}
      >
        {children}
      </div>
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={setPortal}
            className="uiux-theme"
            data-theme-portal=""
            style={variables}
          />,
          document.body,
        )}
    </ThemePortalContext>
  )
}
