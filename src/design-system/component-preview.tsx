import { useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useDesignSystem } from './context'
import { cssVariables } from '@/styles/configurable/tokens'
import { PreviewContent } from './previews'
import type { ComponentId } from './catalog'

export function ComponentPreview({
  compact,
  componentId,
}: {
  compact: boolean
  componentId: ComponentId
}) {
  const { config } = useDesignSystem()
  const variables = cssVariables(config) as CSSProperties
  const [portal, setPortal] = useState<HTMLDivElement | null>(null)
  return (
    <>
      {createPortal(
        <div
          ref={setPortal}
          className="ds-preview"
          data-preview-portal=""
          style={variables}
        />,
        document.body,
      )}
      <div
        className="mx-auto w-full"
        style={{ maxWidth: compact ? 375 : '100%' }}
      >
        <div
          className="ds-preview min-h-[440px] min-w-0 rounded-xl border"
          data-preview-stage=""
          style={variables}
        >
          <PreviewContent
            key={componentId}
            componentId={componentId}
            portal={portal}
          />
        </div>
      </div>
    </>
  )
}
