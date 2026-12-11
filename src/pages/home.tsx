import {
  IconCheck,
  IconDownload,
  IconExternalLink,
  IconMinus,
  IconPalette,
  IconRotate2,
  IconSettings,
} from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Button } from '@/design-system/components/button/button'
import { presets } from '@/design-system/foundations/presets'
import {
  cssVariables,
  definitions,
  exportCss,
  resolvedValue,
} from '@/design-system/foundations/config'
import { styleBindings } from '@/design-system/foundations/style-bindings'
import { useDesignSystem } from '@/studio/context'
import { ParameterField } from '@/studio/parameter-panel/parameter-panel'
import { download } from '@/studio/scheme-actions/download'
import { cn } from '@/lib/utils'

const descriptions = {
  muse: '清晰的蓝紫主色，为产品建立一致的视觉语言。',
  forest: '柔和的青绿与自然中性色，呈现安静、有序的界面。',
  mono: '克制的黑白与灰阶，让内容和信息层级成为主角。',
}

const editorGroups = [
  [
    '颜色配置',
    [
      'brand-600',
      'brand-700',
      'brand-800',
      'active',
      'success',
      'warning',
      'destructive',
      'ring',
    ],
  ],
  [
    '背景与文字',
    [
      'background',
      'card',
      'foreground',
      'muted-foreground',
      'border',
      'input',
      'primary-foreground',
    ],
  ],
  [
    '字体与字号',
    [
      'text-heading-2',
      'text-body',
      'text-ui',
      'text-caption',
      'text-small',
      'leading-body',
      'font-weight-medium',
    ],
  ],
] as const

export default function Home() {
  const {
    config,
    schemes,
    preset,
    switchPreset,
    save,
    restoreDefaults,
    dirty,
    announce,
  } = useDesignSystem()
  const [editing, setEditing] = useState(false)
  const collapseButton = useRef<HTMLButtonElement>(null)
  const expandButton = useRef<HTMLButtonElement>(null)
  const previousEditing = useRef(editing)
  const [loadedPreset, setLoadedPreset] = useState<string>()
  const scheme = presets.find((item) => item.id === preset)!
  const previewUrl = `${import.meta.env.BASE_URL}visual-previews/${preset}.html`
  const previewRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (previousEditing.current !== editing) {
      const button = editing ? collapseButton.current : expandButton.current
      button?.focus()
      previousEditing.current = editing
    }
  }, [editing])

  useEffect(() => {
    const frame = previewRef.current!
    let observer: ResizeObserver | undefined
    const observeDocument = () => {
      observer?.disconnect()
      const doc = frame.contentDocument
      const body = doc?.body
      if (!body || body.dataset.preset !== preset) return
      const variables = cssVariables(config)
      for (const [name, value] of Object.entries(variables)) {
        doc.documentElement.style.setProperty(name, value)
      }
      doc
        .querySelectorAll<HTMLElement>('[data-token-value]')
        .forEach((element) => {
          const id = element.dataset.tokenValue!
          const definition = definitions.find((item) => item.id === id)!
          const value = resolvedValue(config, id)
          element.textContent =
            definition.kind === 'color'
              ? String(value).toUpperCase()
              : definition.kind === 'select'
                ? definition.options!.find((item) => item.value === value)!
                    .label
                : `${value}${definition.unit ?? ''}`
        })
      const fontStack = doc.querySelector('.font-stack')
      if (fontStack) fontStack.textContent = variables['--font-sans']
      const resize = () => {
        frame.style.height = `${Math.ceil(body.getBoundingClientRect().height)}px`
      }
      observer = new ResizeObserver(resize)
      observer.observe(body)
      resize()
    }
    frame.addEventListener('load', observeDocument)
    if (frame.contentDocument?.readyState === 'complete') observeDocument()
    return () => {
      frame.removeEventListener('load', observeDocument)
      observer?.disconnect()
    }
  }, [config, preset])

  function currentHtml() {
    const doc = previewRef.current?.contentDocument
    if (doc?.body?.dataset.preset !== preset) {
      announce('预览尚未加载完成，请稍后重试。')
      return null
    }
    return `<!doctype html>\n${doc.documentElement.outerHTML}`
  }

  return (
    <div className={editing ? 'lg:pr-84' : undefined}>
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs tracking-widest text-muted-foreground">
              UIUX / VISUAL LIBRARY
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              为你的界面，选择一种风格。
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              本 UIUX 基于{' '}
              <a
                href="https://ui.shadcn.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:bg-accent"
              >
                shadcn/ui
                <span className="sr-only">（新标签页打开）</span>
              </a>{' '}
              的 Nova 风格组件（Base UI）开发，采用{' '}
              <a
                href="https://tabler.io/icons"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:bg-accent"
              >
                Tabler Icons
                <span className="sr-only">（新标签页打开）</span>
              </a>{' '}
              图标库，并在此基础上扩展配色、字体与组件配置，支持实时预览与导出复用。
            </p>
          </div>
          <Button
            render={<Link to="/components/button" />}
            nativeButton={false}
          >
            进入组件工作台
          </Button>
        </header>

        <section
          aria-label="选择视觉风格"
          className="grid gap-3 md:grid-cols-3"
        >
          {presets.map((item) => {
            const palette = schemes[item.id]
            const selected = preset === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                aria-controls="visual-preview"
                onClick={() => switchPreset(item.id)}
                className={cn(
                  'rounded-lg border p-4 text-left transition-colors hover:bg-accent/40 focus-visible:bg-accent',
                  selected ? 'border-primary bg-accent/40' : 'bg-card',
                )}
              >
                <span
                  className="mb-4 flex h-10 overflow-hidden rounded"
                  aria-hidden="true"
                >
                  {[
                    'primary',
                    'primary-hover',
                    'foreground',
                    'border',
                    'background',
                  ].map((token) => (
                    <span
                      key={token}
                      className="flex-1 border-y border-black/5 first:rounded-l last:rounded-r last:border-r"
                      style={{
                        backgroundColor: String(resolvedValue(palette, token)),
                      }}
                    />
                  ))}
                </span>
                <span className="flex items-center justify-between gap-2 font-medium">
                  {item.label}
                  {selected && (
                    <IconCheck
                      className="size-4 text-primary"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="mt-2 block text-sm leading-6 text-muted-foreground">
                  {descriptions[item.id]}
                </span>
              </button>
            )
          })}
        </section>

        <section
          aria-labelledby="preview-title"
          className="overflow-hidden rounded-lg border bg-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
            <div>
              <h2 id="preview-title" className="font-medium" aria-live="polite">
                {scheme.label} · HTML 预览
              </h2>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                实时预览当前方案 · 修改同步到工作台及下载文件
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                title="清除本地保存的配置，还原所有方案与共用参数"
                onClick={restoreDefaults}
              >
                <IconRotate2 aria-hidden="true" />
                还原配置
              </Button>
              <Button
                variant={editing ? 'secondary' : 'outline'}
                aria-expanded={editing}
                aria-controls="home-colors"
                onClick={() => setEditing((value) => !value)}
              >
                <IconPalette aria-hidden="true" />
                {editing ? '收起编辑' : '修改颜色与字体'}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  download(
                    `uiux-${preset}.json`,
                    JSON.stringify(config, null, 2),
                    'application/json',
                  )
                  announce(
                    `已下载「${scheme.label}」当前 JSON 配置，可导回工作台。`,
                  )
                }}
              >
                下载 JSON
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  download(
                    `uiux-${preset}.css`,
                    exportCss(config, styleBindings),
                    'text/css',
                  )
                  announce(
                    `已下载「${scheme.label}」当前 CSS 主题，搭配组件源码使用。`,
                  )
                }}
              >
                下载 CSS
              </Button>
              <Button
                variant="outline"
                disabled={loadedPreset !== preset}
                onClick={() => {
                  const html = currentHtml()
                  if (!html) return
                  const url = URL.createObjectURL(
                    new Blob([html], { type: 'text/html' }),
                  )
                  window.open(url, '_blank', 'noopener,noreferrer')
                  setTimeout(() => URL.revokeObjectURL(url), 60_000)
                }}
              >
                <IconExternalLink aria-hidden="true" />
                独立打开<span className="sr-only">（新标签页）</span>
              </Button>
              <Button
                variant="outline"
                disabled={loadedPreset !== preset}
                onClick={() => {
                  const html = currentHtml()
                  if (!html) return
                  download(`uiux-${preset}.html`, html, 'text/html')
                  announce(`已下载「${scheme.label}」当前 HTML 预览。`)
                }}
              >
                <IconDownload aria-hidden="true" />
                下载 HTML
              </Button>
            </div>
          </div>
          <div className="min-w-0">
            <iframe
              ref={previewRef}
              id="visual-preview"
              key={preset}
              src={previewUrl}
              title={`${scheme.label}配色、字体与组件视觉规范`}
              className="block w-full border-0 bg-white"
              height={980}
              sandbox="allow-same-origin"
              onLoad={() => {
                if (
                  previewRef.current?.contentDocument?.body.dataset.preset ===
                  preset
                )
                  setLoadedPreset(preset)
                else announce('HTML 预览加载失败，请刷新后重试。')
              }}
            />
          </div>
        </section>

        {editing ? (
          <aside
            id="home-colors"
            aria-label="视觉编辑"
            className="order-first flex max-h-[60svh] w-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm lg:fixed lg:top-20 lg:right-6 lg:bottom-6 lg:z-30 lg:max-h-none lg:w-80"
          >
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b p-4">
              <h3 className="font-medium">视觉编辑</h3>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  title="清除本地保存的配置，还原所有方案与共用参数"
                  onClick={restoreDefaults}
                >
                  还原配置
                </Button>
                <Button
                  size="sm"
                  onClick={save}
                  title={dirty ? '保存未保存的调整' : '保存当前方案选择'}
                >
                  保存方案
                </Button>
                <Button
                  ref={collapseButton}
                  variant="ghost"
                  size="icon-sm"
                  aria-label="收起视觉编辑面板"
                  title="收起视觉编辑面板"
                  aria-expanded
                  aria-controls="home-colors"
                  onClick={() => setEditing(false)}
                >
                  <IconMinus aria-hidden="true" />
                </Button>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
              {editorGroups.map(([label, ids], index) => (
                <details
                  key={label}
                  open={index === 0}
                  className="mt-3 border-t pt-3 first:mt-0 first:border-t-0 first:pt-0"
                >
                  <summary className="cursor-pointer text-sm font-medium">
                    {label}
                  </summary>
                  {ids.map((id) => (
                    <ParameterField
                      key={`${preset}-${id}`}
                      definition={definitions.find((item) => item.id === id)!}
                    />
                  ))}
                </details>
              ))}
            </div>
          </aside>
        ) : (
          <Button
            ref={expandButton}
            variant="outline"
            size="icon-lg"
            className="studio-parameter-fab fixed right-6 bottom-6 z-30 size-12 rounded-full bg-card"
            aria-label="展开视觉编辑面板"
            title="展开视觉编辑面板"
            aria-expanded={false}
            aria-controls="home-colors"
            onClick={() => setEditing(true)}
          >
            <IconSettings className="size-5" aria-hidden="true" />
          </Button>
        )}

        <div className="grid gap-8 xl:grid-cols-[1.6fr_1fr]">
          <section aria-labelledby="usage-title">
            <h2 id="usage-title" className="text-lg font-semibold">
              如何使用本平台
            </h2>
            <ol className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                [
                  '选择风格',
                  '比较三套配色；点击修改颜色与字体，实时查看配色、排版和组件效果。',
                ],
                [
                  '调整组件',
                  '进入工作台选择组件，修改参数，即时预览；主动保存后，下次打开可恢复。',
                ],
                [
                  '导出与复用',
                  '下载当前 JSON、CSS 或 HTML；JSON 可导回工作台，CSS 搭配组件源码使用。',
                ],
              ].map(([title, description], index) => (
                <li key={title} className="border-t pt-4">
                  <span className="font-mono text-xs text-muted-foreground">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 text-sm font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="references-title">
            <h2 id="references-title" className="text-lg font-semibold">
              参考与资源
            </h2>
            <div className="mt-4 divide-y border-y">
              {[
                ['shadcn/ui', '组件与设计系统', 'https://ui.shadcn.com/'],
                [
                  'shadcn/ui Create',
                  '官方项目创建入口',
                  'https://ui.shadcn.com/create',
                ],
                [
                  'Arco Design Palette',
                  '色板与颜色参考',
                  'https://arco.design/palette/list',
                ],
                ['Tabler Icons', '图标库', 'https://tabler.io/icons'],
              ].map(([label, description, href]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 py-3 text-sm hover:text-primary"
                >
                  <span>
                    {label}
                    <span className="ml-3 text-xs text-muted-foreground">
                      {description}
                    </span>
                  </span>
                  <IconExternalLink
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="sr-only">（新标签页）</span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
