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
      className={`mx-auto w-full ${componentId === 'sidebar' ? 'h-full' : ''}`}
      style={{ maxWidth: compact ? 375 : '100%' }}
    >
      <ThemeScope
        config={config}
        className={`min-w-0 rounded-xl border ${componentId === 'sidebar' ? 'preview-sidebar-stage h-full min-h-0 overflow-hidden' : 'min-h-[440px]'}`}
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
