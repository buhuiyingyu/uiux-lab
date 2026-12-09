import { useState } from 'react'
import {
  IconDownload,
  IconEye,
  IconInfoCircle,
  IconLoader2,
  IconPlus,
  IconSearch,
  IconSettings,
  IconStar,
  IconTrash,
} from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { ButtonGroupPreview } from '@/design-system/components/button-group/examples'
import type { PreviewProps } from '@/design-system/examples/types'

const buttonTypes = [
  ['default', '主要按钮'],
  ['outline', '次要按钮'],
  ['secondary', '中性按钮'],
  ['ghost', '透明按钮'],
  ['destructive', '危险按钮'],
  ['link', '链接按钮'],
] as const

const buttonStates = [
  ['default', '默认'],
  ['hover', '悬停'],
  ['active', '按下'],
  ['focus', '聚焦'],
  ['disabled', '禁用'],
  ['loading', '加载中'],
] as const

export function ButtonsPreview({ config }: PreviewProps) {
  const [starred, setStarred] = useState(false)

  return (
    <>
      <section className="preview-section">
        <h2 className="preview-label mb-4">按钮类型</h2>
        <div className="preview-gap flex flex-wrap">
          {buttonTypes.map(([variant, label]) => (
            <Button key={variant} variant={variant}>
              {label}
            </Button>
          ))}
        </div>
      </section>

      <section className="preview-section">
        <h2 className="preview-label mb-4">按钮尺寸</h2>
        <div className="preview-gap flex flex-wrap items-center">
          {(
            [
              ['lg', '大按钮'],
              ['default', '中按钮'],
              ['sm', '小按钮'],
            ] as const
          ).map(([size, label]) => (
            <Button key={size} size={size}>
              {label}
            </Button>
          ))}
        </div>
      </section>

      <section className="preview-section">
        <h2 className="preview-label mb-2">按钮状态</h2>
        <p className="preview-label preview-muted mb-4">
          以下固定展示各状态；也可悬停、按下按钮或使用 Tab 体验实际交互。
        </p>
        <div className="flex flex-col gap-5">
          {buttonTypes.map(([variant, label]) => (
            <div key={variant} role="group" aria-label={`${label}状态`}>
              <h3 className="preview-label preview-muted mb-3">{label}</h3>
              <div className="preview-gap flex flex-wrap items-center">
                {buttonStates.map(([state, stateLabel]) => (
                  <Button
                    key={state}
                    variant={variant}
                    data-preview-state={state}
                    aria-label={`${label} · ${stateLabel}`}
                    disabled={state === 'disabled' || state === 'loading'}
                    aria-busy={state === 'loading' ? true : undefined}
                  >
                    {state === 'loading' && (
                      <IconLoader2
                        aria-hidden="true"
                        className="motion-safe:animate-spin"
                      />
                    )}
                    {stateLabel}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="preview-section">
        <h2 className="preview-label mb-4">按钮组</h2>
        <ButtonGroupPreview config={config} />
      </section>

      <section className="preview-section">
        <h2 className="preview-label mb-4">图标按钮</h2>
        <div className="preview-gap flex flex-wrap items-center">
          {(
            [
              ['default', '新建', IconPlus],
              ['outline', '下载', IconDownload],
              ['ghost', starred ? '取消收藏' : '收藏', IconStar],
              ['destructive', '删除', IconTrash],
            ] as const
          ).map(([variant, label, Icon]) => (
            <Button
              key={variant}
              variant={variant}
              size="icon"
              style={{ width: 'var(--button-height)', paddingInline: 0 }}
              aria-label={label}
              title={label}
              aria-pressed={variant === 'ghost' ? starred : undefined}
              onClick={() => {
                if (variant === 'ghost') setStarred(!starred)
              }}
            >
              <Icon
                aria-hidden="true"
                fill={variant === 'ghost' && starred ? 'currentColor' : 'none'}
              />
            </Button>
          ))}
          <Button
            variant="outline"
            size="icon"
            disabled
            aria-label="下载（禁用）"
            title="下载（禁用）"
            style={{ width: 'var(--button-height)', paddingInline: 0 }}
          >
            <IconDownload aria-hidden="true" />
          </Button>
          <Button variant="outline">
            <IconPlus aria-hidden="true" />
            新建项目
          </Button>
        </div>
      </section>
      <section className="preview-section">
        <h2 className="preview-label mb-2">图标 · 纯展示</h2>
        <p className="preview-label preview-muted mb-4">
          无背景静态图标，不响应悬停、点击或键盘聚焦。
        </p>
        <div className="preview-gap flex flex-wrap items-center">
          {(
            [
              ['下载', IconDownload],
              ['查看', IconEye],
              ['搜索', IconSearch],
              ['收藏', IconStar],
              ['设置', IconSettings],
              ['信息', IconInfoCircle],
            ] as const
          ).map(([label, Icon]) => (
            <span
              key={label}
              className="inline-flex size-[var(--button-height)] items-center justify-center text-foreground [&_svg]:size-[var(--icon-control)]"
              role="img"
              aria-label={`${label}图标`}
            >
              <Icon aria-hidden="true" />
            </span>
          ))}
        </div>
      </section>
    </>
  )
}
