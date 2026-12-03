import { useState, type CSSProperties } from 'react'
import {
  cssVariables,
  type DesignConfig,
} from '@/design-system/foundations/config'
import { ThemePortalContext } from '@/design-system/foundations/theme-context'
import { componentCatalog, type ComponentId } from '../catalog'
import { PreviewContent } from '../preview/previews'

function ExportComponent({
  componentId,
  config,
}: {
  componentId: ComponentId
  config: DesignConfig
}) {
  const [portal, setPortal] = useState<HTMLDivElement | null>(null)
  return (
    <ThemePortalContext value={portal}>
      <div
        className={`uiux-theme uiux-container ${componentId === 'sidebar' ? 'preview-sidebar-stage' : ''}`}
        data-preview-stage=""
        style={componentId === 'sidebar' ? { height: 720 } : undefined}
      >
        {portal && (
          <PreviewContent
            componentId={componentId}
            config={config}
            staticPreview
          />
        )}
        <div ref={setPortal} />
      </div>
    </ThemePortalContext>
  )
}

export function ExportGallery({
  config,
  title,
}: {
  config: DesignConfig
  title: string
}) {
  return (
    <main
      className="uiux-theme"
      style={{ ...cssVariables(config), padding: 24 } as CSSProperties}
    >
      <header style={{ marginBottom: 32 }}>
        <h1 className="preview-heading">{title}</h1>
        <p className="preview-copy preview-muted" style={{ margin: '12px 0' }}>
          当前视觉方案的全部组件静态预览，包含已调整参数。
        </p>
        <nav aria-label="组件目录" className="flex flex-wrap gap-4">
          {componentCatalog.map(({ id, label }) => (
            <a key={id} href={`#component-${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      {componentCatalog.map(({ id, label }) => (
        <section
          key={id}
          id={`component-${id}`}
          data-export-component={id}
          style={{ marginBottom: 40 }}
        >
          <h2 className="preview-heading" style={{ marginBottom: 16 }}>
            {label}
          </h2>
          <ExportComponent componentId={id} config={config} />
        </section>
      ))}
    </main>
  )
}
