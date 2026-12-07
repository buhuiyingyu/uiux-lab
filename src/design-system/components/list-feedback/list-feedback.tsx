import type { ReactNode } from 'react'
import { IconLoader2 } from '@tabler/icons-react'

export type ListFeedbackProps = {
  itemCount: number
  loading?: boolean
  hasMore?: boolean
  emptyIcon?: ReactNode
  emptyMessage?: string
  emptyDescription?: string
  emptyAction?: ReactNode
}

export function ListFeedback({
  itemCount,
  loading = false,
  hasMore = true,
  emptyIcon,
  emptyMessage = '暂无内容',
  emptyDescription = '添加内容后，将在这里展示。',
  emptyAction,
}: ListFeedbackProps) {
  const empty = itemCount === 0 && !loading
  return (
    <>
      {empty && (
        <div data-slot="list-empty">
          {emptyIcon && (
            <span data-slot="list-empty-icon" aria-hidden="true">
              {emptyIcon}
            </span>
          )}
          <p role="status">{emptyMessage}</p>
          <p className="text-sm text-muted-foreground">{emptyDescription}</p>
          {emptyAction}
        </div>
      )}
      <div role="status" aria-live="polite" data-slot="list-status">
        {loading ? (
          <>
            <IconLoader2 className="size-4 animate-spin" aria-hidden="true" />
            {itemCount ? '正在加载更多…' : '正在加载列表…'}
          </>
        ) : !empty ? (
          <>
            <span />
            {hasMore ? '加载更多数据' : '没有更多数据'}
            <span />
          </>
        ) : null}
      </div>
    </>
  )
}
