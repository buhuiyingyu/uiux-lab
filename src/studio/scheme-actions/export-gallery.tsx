import type { CSSProperties } from 'react'
import {
  cssVariables,
  type DesignConfig,
} from '@/design-system/foundations/config'
import { ThemeScope } from '@/design-system/foundations/theme-scope'
import { componentCatalog, type ComponentId } from '../catalog'
import { PreviewContent } from '../preview/previews'

function ExportComponent({
  componentId,
  config,
}: {
  componentId: ComponentId
  config: DesignConfig
}) {
  return (
    <ThemeScope
      config={config}
      className={componentId === 'sidebar' ? 'preview-sidebar-stage' : ''}
      data-preview-stage=""
      style={componentId === 'sidebar' ? { height: 720 } : undefined}
    >
      <PreviewContent componentId={componentId} config={config} />
    </ThemeScope>
  )
}

export function ExportGallery({
  config,
  title,
  componentId,
}: {
  config: DesignConfig
  title: string
  componentId?: ComponentId
}) {
  const components = componentId
    ? componentCatalog.filter((item) => item.id === componentId)
    : componentCatalog
  return (
    <main
      className="uiux-theme"
      style={
        {
          ...cssVariables(config),
          padding: 24,
          maxWidth: 1200,
          marginInline: 'auto',
        } as CSSProperties
      }
    >
      <header style={{ marginBottom: 32 }}>
        <h1 className="preview-heading">{title}</h1>
        <p className="preview-copy preview-muted" style={{ margin: '12px 0' }}>
          当前视觉方案的{componentId ? '当前组件' : '全部组件'}
          交互预览，包含已调整参数。
        </p>
        <nav aria-label="组件目录" className="flex flex-wrap gap-4">
          {components.map(({ id, label }) => (
            <a key={id} href={`#component-${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      {components.map(({ id, label }) => (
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
