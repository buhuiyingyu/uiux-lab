import { useState } from 'react'
import { IconDownload } from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { presets } from '@/design-system/foundations/presets'
import { findComponent, type ComponentId } from '../catalog'
import { useDesignSystem } from '../context'
import { componentAssets } from './component-assets'
import { download } from './download'

export function ComponentDownloads({
  componentId,
}: {
  componentId: ComponentId
}) {
  const { config, preset, announce } = useDesignSystem()
  const [exportingHtml, setExportingHtml] = useState(false)
  const label = findComponent(componentId)!.label
  const filename = `uiux-${preset}-${componentId}`

  async function exportFile(format: 'JSON' | 'CSS' | 'HTML') {
    if (format === 'HTML' && exportingHtml) return
    try {
      if (format === 'HTML') {
        setExportingHtml(true)
        const { exportSchemeHtml } = await import('./export-html')
        const scheme = presets.find((item) => item.id === preset)!
        download(
          `${filename}.html`,
          await exportSchemeHtml(config, scheme.label, componentId),
          'text/html;charset=utf-8',
        )
      } else {
        const contents = componentAssets(config, componentId)
        download(
          `${filename}.${format.toLowerCase()}`,
          format === 'JSON' ? contents.json : contents.css,
          format === 'JSON' ? 'application/json' : 'text/css;charset=utf-8',
        )
      }
      announce(`已下载「${label}」的 ${format}，包含当前调整。`)
    } catch (error) {
      announce(
        `${format} 下载失败。${error instanceof Error ? error.message : '请重试。'}`,
      )
    } finally {
      if (format === 'HTML') setExportingHtml(false)
    }
  }

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      aria-label="当前组件下载"
    >
      {(['JSON', 'CSS', 'HTML'] as const).map((format) => (
        <Button
          key={format}
          variant="outline"
          disabled={format === 'HTML' && exportingHtml}
          onClick={() => void exportFile(format)}
        >
          <IconDownload aria-hidden="true" />
          {format === 'HTML' && exportingHtml ? '正在生成…' : `下载 ${format}`}
        </Button>
      ))}
    </div>
  )
}
