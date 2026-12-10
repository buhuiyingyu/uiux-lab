import { useEffect, useId, useState, type ReactNode } from 'react'
import {
  IconCheck,
  IconCopy,
  IconRotate2,
  IconSearch,
} from '@tabler/icons-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/design-system/components/accordion/accordion'
import { Button } from '@/design-system/components/button/button'
import { Input } from '@/design-system/components/input/input'
import { Label } from '@/design-system/components/label/label'
import { Slider } from '@/design-system/components/slider/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/design-system/components/select/select'
import { useDesignSystem } from '../context'
import { componentDefinitions, type ComponentId } from '../catalog'
import {
  groups,
  resolvedValue,
  type TokenDefinition,
} from '@/design-system/foundations/config'

export function ParameterField({
  definition: item,
}: {
  definition: TokenDefinition
}) {
  const { config, baseline, setValue, announce } = useDesignSystem()
  const value = resolvedValue(config, item.id)
  const [copiedValue, setCopiedValue] = useState<string | null>(null)
  const [copying, setCopying] = useState(false)
  useEffect(() => {
    if (copiedValue === null) return
    const timer = window.setTimeout(() => setCopiedValue(null), 2000)
    return () => window.clearTimeout(timer)
  }, [copiedValue])
  const [draft, setDraft] = useState<{
    base: string | number
    text: string
  } | null>(null)
  const text = draft?.base === value ? draft.text : String(value)
  const inherited = config.values[item.id] === null
  const changed = config.values[item.id] !== baseline.values[item.id]
  const fieldId = useId()
  const inputId = `parameter-${item.id}-${fieldId}`
  async function copyColor() {
    setCopying(true)
    setCopiedValue(null)
    const color = String(value)
    try {
      await navigator.clipboard.writeText(color)
      setCopiedValue(color)
      announce('')
    } catch {
      announce(`无法复制「${item.label}」，请选中颜色值手动复制。`)
    } finally {
      setCopying(false)
    }
  }
  function edit(raw: string) {
    const valid =
      item.kind === 'color'
        ? /^#[\da-f]{6}$/i.test(raw)
        : raw.trim() !== '' &&
          Number.isFinite(Number(raw)) &&
          Number(raw) >= item.min! &&
          Number(raw) <= item.max! &&
          Math.abs(
            (Number(raw) - item.min!) / item.step! -
              Math.round((Number(raw) - item.min!) / item.step!),
          ) < 1e-6
    if (valid) {
      setValue(item.id, item.kind === 'number' ? Number(raw) : raw)
      setDraft(null)
    } else setDraft({ base: value, text: raw })
  }
  return (
    <div className="space-y-1.5 border-b py-2.5 last:border-0">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={inputId} className="text-sm">
          {item.label}
        </Label>
        <div className="flex items-center gap-1">
          <span className="text-[11px] text-muted-foreground">
            {inherited ? '继承' : changed ? '已修改' : item.layer}
          </span>
          <Button
            size="icon-xs"
            variant="ghost"
            disabled={!changed}
            aria-label={`恢复${item.label}${item.inherit ? '继承' : '默认值'}`}
            title={item.inherit ? '恢复继承' : '恢复默认值'}
            onClick={() => {
              setValue(item.id, baseline.values[item.id])
              setDraft(null)
            }}
          >
            <IconRotate2 className="size-3" aria-hidden="true" />
          </Button>
          {item.kind === 'color' && (
            <Button
              type="button"
              size="icon-xs"
              variant="ghost"
              disabled={copying}
              aria-label={`复制${item.label}颜色`}
              title={copiedValue === String(value) ? '已复制' : '复制当前颜色'}
              onClick={copyColor}
            >
              {copiedValue === String(value) ? (
                <IconCheck className="size-3 text-primary" aria-hidden="true" />
              ) : (
                <IconCopy className="size-3" aria-hidden="true" />
              )}
            </Button>
          )}
        </div>
      </div>
      {item.kind === 'select' ? (
        <Select
          items={item.options}
          value={String(value)}
          onValueChange={(next) => {
            if (next !== null) setValue(item.id, next)
          }}
        >
          <SelectTrigger id={inputId} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {item.options!.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <div className="flex items-center gap-2">
          {item.kind === 'color' ? (
            <Input
              type="color"
              aria-label={`${item.label}取色器`}
              value={String(value)}
              onChange={(event) => {
                setValue(item.id, event.target.value)
                setDraft(null)
              }}
              className="h-9 w-11 shrink-0 cursor-pointer p-1"
            />
          ) : (
            <Slider
              aria-label={`${item.label}滑块`}
              value={[Number(value)]}
              min={item.min}
              max={item.max}
              step={item.step}
              onValueChange={(next) => {
                setValue(item.id, typeof next === 'number' ? next : next[0])
                setDraft(null)
              }}
              className="min-w-0 flex-1"
            />
          )}
          <div
            className={
              item.kind === 'number'
                ? 'relative w-24 shrink-0'
                : 'min-w-0 flex-1'
            }
          >
            <Input
              id={inputId}
              data-parameter={item.id}
              type={item.kind === 'number' ? 'number' : 'text'}
              min={item.min}
              max={item.max}
              step={item.step}
              value={text}
              onChange={(event) => edit(event.target.value)}
              onBlur={() => {
                if (draft?.base === value) {
                  setDraft(null)
                  announce(`「${item.label}」输入无效，已恢复上一个有效值。`)
                }
              }}
              className={`font-mono text-xs ${item.unit ? 'pr-8' : ''}`}
            />
            {item.unit && (
              <span className="pointer-events-none absolute top-2.5 right-2 text-xs text-muted-foreground">
                {item.unit}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export function ParameterPanel({
  componentId,
  headerAction,
}: {
  componentId: ComponentId
  headerAction?: ReactNode
}) {
  const [search, setSearch] = useState('')
  const [openGroups, setOpenGroups] = useState([
    'menu',
    'page',
    'cards',
    'component',
  ])
  const relevant = componentDefinitions(componentId).filter(
    (item) => item.group !== 'color' && item.group !== 'type',
  )
  const panelGroups =
    componentId === 'sidebar'
      ? [
          {
            id: 'menu',
            label: '菜单配置',
            description: '调整菜单宽度、行高、间距、缩进、图标和各状态颜色。',
          },
          {
            id: 'page',
            label: '页面配置',
            description:
              '调整右侧页面留白、内容宽度、模块与卡片间距，以及表格行高。',
          },
          ...groups,
        ]
      : componentId === 'card-list'
        ? [
            {
              id: 'cards',
              label: '卡片配置',
              description:
                '图片放大与整卡浮动可分别控制。图片放大适用于三种卡片，浮动仅作用于有边框图文和纯图片卡片；桌面列数在窄屏自动减少。',
            },
            ...groups,
          ]
        : groups
  function groupFor(item: TokenDefinition) {
    if (
      componentId === 'card-list' &&
      (item.id.startsWith('list-') ||
        ['card-radius', 'card-padding'].includes(item.id))
    )
      return 'cards'
    if (componentId === 'sidebar') {
      if (item.id.startsWith('sidebar-') || item.id.startsWith('menu-'))
        return 'menu'
      if (item.id.startsWith('page-') || item.id === 'table-row-height')
        return 'page'
    }
    return item.group
  }
  const shownGroups = panelGroups
    .map((group) => ({
      ...group,
      items: relevant.filter(
        (item) =>
          groupFor(item) === group.id &&
          `${item.label} ${item.id} ${item.group} ${item.layer} ${group.label}`
            .toLowerCase()
            .includes(search.toLowerCase().trim()),
      ),
    }))
    .filter((group) => group.items.length > 0)
  return (
    <aside
      className="h-full min-h-0 min-w-0 overflow-y-auto bg-card"
      aria-label="视觉参数配置"
    >
      <div className="sticky top-0 z-10 space-y-2 border-b bg-card p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">视觉参数</h2>
          {headerAction ?? (
            <span className="font-mono text-xs text-muted-foreground">
              {relevant.length} TOKENS
            </span>
          )}
        </div>
        <div className="relative">
          <IconSearch
            className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            aria-label="查找参数"
            placeholder="查找颜色、圆角、尺寸…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>
      <Accordion
        multiple
        value={
          search.trim()
            ? shownGroups.map((group) => group.id)
            : openGroups.filter((id) =>
                shownGroups.some((group) => group.id === id),
              )
        }
        onValueChange={setOpenGroups}
        className="px-4"
      >
        {shownGroups.map((group) => (
          <AccordionItem key={group.id} value={group.id}>
            <AccordionTrigger className="py-2 text-sm">
              <span className="inline-flex items-center gap-2">
                {group.label}
                <span className="font-mono text-xs text-muted-foreground">
                  {group.items.length}
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="pb-1 text-xs leading-4 text-muted-foreground">
                {group.description}
              </div>
              {group.items.map((item) => (
                <ParameterField key={item.id} definition={item} />
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {!shownGroups.length && (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          没有匹配的参数，试试「圆角」或「高度」。
        </p>
      )}
    </aside>
  )
}
