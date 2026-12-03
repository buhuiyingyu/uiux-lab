import type { ReactNode } from 'react'
import { Button } from '../button/button'
import {
  IconCheck,
  IconPhoto,
  IconPhotoOff,
  IconLoader2,
  IconDots,
} from '@tabler/icons-react'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '../dropdown-menu/dropdown-menu'

export type CardListAction = {
  id: string
  label: string
  onSelect: () => void
  disabled?: boolean
  destructive?: boolean
}

export type CardListItem = {
  id: string
  title: string
  image?: string
  description?: string
  detail?: ReactNode
  icon?: ReactNode
  disabled?: boolean
  actions?: readonly CardListAction[]
}

export function CardList({
  items,
  selectedIds = [],
  onSelectionChange,
  variant = 'borderless',
  loading = false,
  hasMore = true,
  emptyMessage = '暂无内容',
  emptyDescription = '添加内容后，将在这里展示。',
  emptyAction,
  actionLabel = '选择',
}: {
  items: readonly CardListItem[]
  selectedIds?: readonly string[]
  onSelectionChange: (ids: string[]) => void
  variant?: 'borderless' | 'bordered' | 'image'
  loading?: boolean
  hasMore?: boolean
  emptyMessage?: string
  emptyDescription?: string
  emptyAction?: ReactNode
  actionLabel?: string
}) {
  const empty = !items.length && !loading
  const selected = new Set(selectedIds)
  return (
    <div data-slot="card-list" data-variant={variant}>
      <div data-slot="card-list-grid" aria-busy={loading}>
        {items.map((item) => (
          <div
            key={item.id}
            data-slot="card-list-item"
            data-selected={selected.has(item.id)}
            data-disabled={item.disabled || undefined}
          >
            <button
              type="button"
              data-slot="card-list-select"
              aria-label={`${actionLabel}：${item.title}`}
              aria-pressed={selected.has(item.id)}
              disabled={item.disabled}
              onClick={() =>
                onSelectionChange(
                  selected.has(item.id)
                    ? selectedIds.filter((id) => id !== item.id)
                    : [...selectedIds, item.id],
                )
              }
            />
            <span data-slot="card-list-cover">
              <span data-slot="card-list-image-fallback" aria-hidden="true">
                {item.icon || <IconPhoto className="size-8" />}
              </span>
              {item.image && (
                <img
                  key={item.image}
                  src={item.image}
                  alt=""
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.hidden = true
                  }}
                />
              )}
              <span data-slot="card-list-check" aria-hidden="true">
                <IconCheck className="size-4" />
              </span>
              {!!item.actions?.length && (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    data-slot="card-list-more"
                    aria-label={`更多操作：${item.title}`}
                    disabled={item.disabled}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <IconDots className="size-4" aria-hidden="true" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {item.actions.map((action) => (
                      <DropdownMenuItem
                        key={action.id}
                        disabled={action.disabled || item.disabled}
                        variant={action.destructive ? 'destructive' : 'default'}
                        onClick={(event) => {
                          event.stopPropagation()
                          if (!item.disabled && !action.disabled)
                            action.onSelect()
                        }}
                      >
                        {action.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </span>
            {variant !== 'image' && (
              <span data-slot="card-list-body">
                <span data-slot="card-list-title">{item.title}</span>
                <span data-slot="card-list-description">
                  {item.description}
                </span>
                {item.detail && (
                  <span data-slot="card-list-detail">{item.detail}</span>
                )}
              </span>
            )}
          </div>
        ))}
      </div>
      {empty && (
        <div data-slot="card-list-empty">
          <span data-slot="card-list-empty-icon" aria-hidden="true">
            <IconPhotoOff className="size-8" />
          </span>
          <p role="status">{emptyMessage}</p>
          <p className="text-sm text-muted-foreground">{emptyDescription}</p>
          {emptyAction}
        </div>
      )}
      <div role="status" aria-live="polite" data-slot="card-list-status">
        {loading ? (
          <>
            <IconLoader2 className="size-4 animate-spin" aria-hidden="true" />
            {items.length ? '正在加载更多…' : '正在加载列表…'}
          </>
        ) : !empty ? (
          <>
            <span />
            {hasMore ? '加载更多数据' : '没有更多数据'}
            <span />
          </>
        ) : null}
      </div>
    </div>
  )
}

export function CardListSelectionBar({
  selectedCount,
  onClear,
  onSelectAll,
  allSelected = false,
  actions,
}: {
  selectedCount: number
  onClear: () => void
  onSelectAll: () => void
  allSelected?: boolean
  actions?: ReactNode
}) {
  if (!selectedCount) return null
  return (
    <div
      data-slot="card-list-selection-bar"
      role="region"
      aria-label="卡片批量操作"
    >
      <div data-slot="card-list-selection-controls">
        <Button variant="ghost" onClick={onClear}>
          清空
        </Button>
        <span role="status" aria-live="polite">
          已选 <strong>{selectedCount}</strong> 项
        </span>
        <Button variant="ghost" disabled={allSelected} onClick={onSelectAll}>
          全选
        </Button>
      </div>
      <div data-slot="card-list-selection-actions">{actions}</div>
    </div>
  )
}
