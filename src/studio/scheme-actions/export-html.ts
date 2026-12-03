import { createElement } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import type { DesignConfig } from '@/design-system/foundations/config'
import { ExportGallery } from './export-gallery'

/** Render every catalog preview with the same configuration, independent of the active route. */
export async function exportSchemeHtml(config: DesignConfig, label: string) {
  const host = document.createElement('div')
  host.style.cssText =
    'position:fixed;left:-10000px;top:0;width:1200px;pointer-events:none;contain:layout style paint'
  host.inert = true
  host.setAttribute('aria-hidden', 'true')
  document.body.append(host)
  const root = createRoot(host)
  const title = `全部组件 · ${label}`
  try {
    flushSync(() =>
      root.render(createElement(ExportGallery, { config, title })),
    )
    // Allow portal targets and measured components (e.g. tab indicators) to commit.
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    )
    return exportPreviewHtml(host.firstElementChild as HTMLElement, title)
  } finally {
    root.unmount()
    host.remove()
  }
}

/** Serialize a rendered preview with its styles as a standalone HTML document. */
export function exportPreviewHtml(preview: HTMLElement, title: string) {
  const source = preview.ownerDocument
  const output = source.implementation.createHTMLDocument(title)
  output.documentElement.lang = 'zh-CN'
  output.documentElement.className = source.documentElement.className

  const charset = output.createElement('meta')
  charset.setAttribute('charset', 'utf-8')
  const viewport = output.createElement('meta')
  viewport.name = 'viewport'
  viewport.content = 'width=device-width, initial-scale=1'
  output.head.prepend(charset, viewport)

  // Inline the compiled CSS so both Vite development and production exports work offline.
  const styles = output.createElement('style')
  styles.textContent = Array.from(source.styleSheets)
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

  const clone = preview.cloneNode(true) as HTMLElement
  // DOM properties (edited input values and selections) are not all serialized by cloneNode.
  const fields = preview.querySelectorAll('input, textarea, option')
  clone.querySelectorAll('input, textarea, option').forEach((field, index) => {
    const original = fields[index]
    if (
      field instanceof HTMLInputElement &&
      original instanceof HTMLInputElement
    ) {
      if (original.type !== 'file') field.setAttribute('value', original.value)
      field.toggleAttribute('checked', original.checked)
    } else if (
      field instanceof HTMLTextAreaElement &&
      original instanceof HTMLTextAreaElement
    ) {
      field.textContent = original.value
    } else if (
      field instanceof HTMLOptionElement &&
      original instanceof HTMLOptionElement
    ) {
      field.toggleAttribute('selected', original.selected)
    }
  })

  // The exported gallery displays overlay panels inline, without modal backdrops or focus traps.
  clone
    .querySelectorAll(
      '[data-slot="dialog-overlay"], [data-slot="sheet-overlay"], [data-base-ui-focus-guard]',
    )
    .forEach((element) => element.remove())

  clone.style.width = '100%'
  clone.style.maxWidth = `${preview.getBoundingClientRect().width}px`
  clone.style.marginInline = 'auto'
  output.body.className = 'uiux-theme'
  output.body.setAttribute('style', preview.getAttribute('style') ?? '')
  output.body.append(clone)
  return `<!DOCTYPE html>\n${output.documentElement.outerHTML}`
}
