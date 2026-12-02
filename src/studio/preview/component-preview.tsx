import { useDesignSystem } from '../context'
import { ThemeScope } from '@/design-system/foundations/theme-scope'
import { PreviewContent } from './previews'
import type { ComponentId } from '../catalog'

export function ComponentPreview({
  compact,
  componentId,
}: {
  compact: boolean
  componentId: ComponentId
}) {
  const { config } = useDesignSystem()
  return (
    <div
      className="mx-auto w-full"
      style={{ maxWidth: compact ? 375 : '100%' }}
    >
      <ThemeScope
        config={config}
        className="min-h-[440px] min-w-0 rounded-xl border"
        data-preview-stage=""
      >
        <PreviewContent
          key={componentId}
          componentId={componentId}
          config={config}
        />
      </ThemeScope>
    </div>
  )
}
