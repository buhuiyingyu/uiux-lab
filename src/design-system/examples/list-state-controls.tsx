import type { ReactNode } from 'react'
import { Button } from '../components/button/button'

const states = [
  { value: 'default', label: '默认' },
  { value: 'empty', label: '空状态' },
  { value: 'loading', label: '列表加载' },
  { value: 'loading-more', label: '加载更多' },
  { value: 'end', label: '没有更多数据' },
] as const

export type ListPreviewState = (typeof states)[number]['value']

export function ListStateControls({
  value,
  onValueChange,
  description,
  children,
}: {
  value: ListPreviewState
  onValueChange: (value: ListPreviewState) => void
  description: string
  children?: ReactNode
}) {
  return (
    <div className="space-y-3 border-b pb-5">
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="列表状态"
      >
        <span className="mr-2 text-sm font-medium">列表状态</span>
        {states.map((state) => (
          <Button
            key={state.value}
            variant={value === state.value ? 'secondary' : 'ghost'}
            aria-pressed={value === state.value}
            onClick={() => onValueChange(state.value)}
          >
            {state.label}
          </Button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">{description}</p>
      {children}
    </div>
  )
}
