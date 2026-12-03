import {
  createThemeSnapshot,
  parseThemeFile,
} from '@/design-system/foundations/theme-snapshot'
import { useRef, useState } from 'react'
import {
  IconChevronDown,
  IconDownload,
  IconRotate2,
  IconDeviceFloppy,
  IconUpload,
} from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { Input } from '@/design-system/components/input/input'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/design-system/components/dialog/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/design-system/components/dropdown-menu/dropdown-menu'
import { useDesignSystem } from '../context'
import { presets } from '@/design-system/foundations/presets'
import { exportCss } from '@/design-system/foundations/config'
import { styleBindings as bindings } from '@/design-system/foundations/style-bindings'

function download(filename: string, contents: string, type: string) {
  const url = URL.createObjectURL(new Blob([contents], { type }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function SchemeActions() {
  const { config, preset, replaceConfig, reset, save, announce } =
    useDesignSystem()
  const fileInput = useRef<HTMLInputElement>(null)
  const importSequence = useRef(0)
  const [exportingHtml, setExportingHtml] = useState(false)
  const scheme = presets.find((item) => item.id === preset)!
  async function importFile(file?: File) {
    const sequence = ++importSequence.current
    if (!file) return
    try {
      if (file.size > 100_000)
        throw new Error('文件超过 100 KB，请选择导出的参数 JSON。')
      const next = parseThemeFile(JSON.parse(await file.text()))
      if (sequence !== importSequence.current) return
      replaceConfig(next)
      announce(
        `JSON 配色已导入「${scheme.label}」，其他参数已同步所有方案；保存后保留到下次。`,
      )
    } catch (error) {
      if (sequence === importSequence.current)
        announce(
          `导入失败，当前方案未改变。${error instanceof Error ? error.message : '请检查文件。'}`,
        )
    }
  }
  return (
    <div className="order-last flex w-full flex-wrap items-center justify-end gap-3 xl:order-none xl:w-auto">
      <div className="flex flex-wrap items-center gap-1">
        <Input
          ref={fileInput}
          type="file"
          accept=".json,application/json"
          className="hidden"
          aria-label="导入参数 JSON"
          onChange={(event) => {
            void importFile(event.target.files?.[0])
            event.target.value = ''
          }}
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => fileInput.current?.click()}
        >
          <IconUpload aria-hidden="true" />
          导入
        </Button>
        <Dialog>
          <DialogTrigger render={<Button variant="ghost" size="sm" />}>
            <IconRotate2 aria-hidden="true" />
            重置
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>恢复「{scheme.label}」默认参数？</DialogTitle>
              <DialogDescription>
                将恢复当前方案的默认配色，并重置所有方案共用的圆角、间距、尺寸等参数。其他方案的配色保留，保存后更新本地记录。
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                取消
              </DialogClose>
              <DialogClose render={<Button onClick={reset} />}>
                恢复默认
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>
            <IconDownload aria-hidden="true" />
            导出
            <IconChevronDown aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              disabled={exportingHtml}
              onClick={async () => {
                if (exportingHtml) return
                setExportingHtml(true)
                try {
                  const { exportSchemeHtml } = await import('./export-html')
                  download(
                    `uiux-${preset}-all-components.html`,
                    await exportSchemeHtml(config, scheme.label),
                    'text/html;charset=utf-8',
                  )
                  announce(
                    `已导出「${scheme.label}」的全部组件 HTML，可离线查看完整静态预览。`,
                  )
                } catch (error) {
                  announce(
                    `HTML 导出失败。${error instanceof Error ? error.message : '请重试。'}`,
                  )
                } finally {
                  setExportingHtml(false)
                }
              }}
            >
              {exportingHtml ? '正在生成完整 HTML…' : '导出全部组件 HTML'}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                download(
                  'uiux-' + preset + '.theme.json',
                  JSON.stringify(
                    createThemeSnapshot(scheme.label, config),
                    null,
                    2,
                  ),
                  'application/json',
                )
                announce('已导出包含组件库版本的主题快照。')
              }}
            >
              导出主题快照
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                download(
                  `uiux-${preset}.json`,
                  JSON.stringify(config, null, 2),
                  'application/json',
                )
                announce('已生成当前方案的 JSON 配置下载。')
              }}
            >
              导出 JSON 配置
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                download(
                  `uiux-${preset}.css`,
                  exportCss(config, bindings),
                  'text/css',
                )
                announce('已生成当前方案的 CSS 下载。')
              }}
            >
              导出 CSS 主题
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button size="sm" onClick={save}>
          <IconDeviceFloppy aria-hidden="true" />
          保存方案
        </Button>
      </div>
    </div>
  )
}
