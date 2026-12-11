import type { DesignConfig } from '@/design-system/foundations/config'
import { findComponent, type ComponentId } from '../catalog'

/** Package the original React previews, current parameters and CSS into one HTML. */
export async function exportSchemeHtml(
  config: DesignConfig,
  label: string,
  componentId?: ComponentId,
) {
  const title = `${componentId ? findComponent(componentId)!.label : '全部组件'} · ${label}`
  // Snapshot before fetching so edits made during generation cannot change this export.
  const data = JSON.stringify({ config, title, componentId }).replace(
    /</g,
    '\\u003c',
  )
  const response = await fetch(
    `${import.meta.env.BASE_URL}interactive-export.js`,
  )
  if (!response.ok) throw new Error('无法加载组件交互代码，请稍后重试。')
  const runtime = await response.text()
  if (response.headers.get('content-type')?.includes('text/html'))
    throw new Error('组件交互代码尚未生成，请重新构建应用。')

  const output = document.implementation.createHTMLDocument(title)
  output.documentElement.lang = 'zh-CN'
  output.documentElement.className = document.documentElement.className
  const charset = output.createElement('meta')
  charset.setAttribute('charset', 'utf-8')
  const viewport = output.createElement('meta')
  viewport.name = 'viewport'
  viewport.content = 'width=device-width, initial-scale=1'
  output.head.prepend(charset, viewport)

  const styles = output.createElement('style')
  styles.textContent = Array.from(document.styleSheets)
    .filter((sheet) => !sheet.disabled)
    .map((sheet) => {
      const css = Array.from(sheet.cssRules, (rule) => rule.cssText).join('\n')
      return sheet.media.length
        ? `@media ${sheet.media.mediaText} {${css}}`
        : css
    })
    .join('\n')
    .replace(/<\/style/gi, '<\\/style')
  output.head.append(styles)

  output.body.className = 'uiux-theme'
  const root = output.createElement('div')
  root.id = 'uiux-export-root'
  const payload = output.createElement('script')
  payload.id = 'uiux-export-data'
  payload.type = 'application/json'
  payload.textContent = data
  const script = output.createElement('script')
  script.textContent = runtime.replace(/<\/script/gi, '<\\/script')
  output.body.append(root, payload, script)
  return `<!DOCTYPE html>\n${output.documentElement.outerHTML}`
}
