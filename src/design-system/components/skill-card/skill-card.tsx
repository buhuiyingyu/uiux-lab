import { useId, useRef, type ReactNode } from 'react'
import {
  IconChartBar,
  IconDots,
  IconInfoCircle,
  IconSparkles,
} from '@tabler/icons-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip/tooltip'
import { ListFeedback } from '../list-feedback/list-feedback'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '../dropdown-menu/dropdown-menu'

export type SkillCardItem = {
  id: string
  title: string
  description: string
  category: string
  icon?: ReactNode
  tone?: 'primary' | 'teal' | 'orange' | 'pink' | 'blue' | 'violet'
  disabled?: boolean
}

export function SkillCard({
  item,
  onSelect,
}: {
  item: SkillCardItem
  onSelect: (item: SkillCardItem) => void
}) {
  const moreTrigger = useRef<HTMLButtonElement>(null)
  return (
    <div
      data-slot="skill-card"
      data-tone={item.tone ?? 'primary'}
      data-disabled={item.disabled || undefined}
    >
      <button
        type="button"
        data-slot="skill-card-open"
        disabled={item.disabled}
        aria-label={`查看详情：${item.title}`}
        onClick={() => onSelect(item)}
      />
      <span data-slot="skill-card-icon" aria-hidden="true">
        {item.icon ?? <IconSparkles />}
      </span>
      <span data-slot="skill-card-body">
        <span data-slot="skill-card-title">{item.title}</span>
        <span data-slot="skill-card-description">{item.description}</span>
        <span data-slot="skill-card-footer">
          <span>{item.category}</span>
        </span>
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger
          ref={moreTrigger}
          data-slot="skill-card-more"
          aria-label={`更多操作：${item.title}`}
          disabled={item.disabled}
        >
          <IconDots className="size-4" aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            disabled={item.disabled}
            onClick={() => {
              moreTrigger.current?.focus()
              onSelect(item)
            }}
          >
            查看详情
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function SkillCardList({
  items,
  onSelect,
  loading = false,
  hasMore = true,
  emptyAction,
}: {
  items: readonly SkillCardItem[]
  onSelect: (item: SkillCardItem) => void
  loading?: boolean
  hasMore?: boolean
  emptyAction?: ReactNode
}) {
  return (
    <div data-slot="skill-card-list">
      <div data-slot="skill-card-grid" aria-busy={loading}>
        {items.map((item) => (
          <SkillCard key={item.id} item={item} onSelect={onSelect} />
        ))}
      </div>
      <ListFeedback
        itemCount={items.length}
        loading={loading}
        hasMore={hasMore}
        emptyIcon={<IconSparkles className="size-8" />}
        emptyMessage="暂无技能"
        emptyDescription="还没有可展示的技能，添加后即可查看。"
        emptyAction={emptyAction}
      />
    </div>
  )
}

export type MetricCardItem = {
  id: string
  title: string
  value: string
  description: string
  info: string
  icon?: ReactNode
}

export function MetricCard({
  item,
  selected = false,
  onSelect,
}: {
  item: MetricCardItem
  selected?: boolean
  onSelect: (item: MetricCardItem) => void
}) {
  const infoId = useId()
  return (
    <div data-slot="metric-card" data-selected={selected || undefined}>
      <button
        type="button"
        data-slot="metric-card-select"
        aria-label={`${item.title}：${item.value}`}
        aria-pressed={selected}
        onClick={() => onSelect(item)}
      />
      <div data-slot="metric-card-header">
        <span data-slot="metric-card-icon" aria-hidden="true">
          {item.icon ?? <IconChartBar />}
        </span>
        <span data-slot="metric-card-title">{item.title}</span>
        <Tooltip>
          <TooltipTrigger
            data-slot="metric-card-info"
            aria-label={`${item.title}说明`}
            aria-describedby={infoId}
          >
            <IconInfoCircle aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent id={infoId} role="tooltip">
            {item.info}
          </TooltipContent>
        </Tooltip>
      </div>
      <span data-slot="metric-card-value">{item.value}</span>
      <span data-slot="metric-card-description">{item.description}</span>
    </div>
  )
}

export function MetricCardList({
  items,
  selectedId,
  onSelect,
  loading = false,
  hasMore = true,
  emptyAction,
}: {
  items: readonly MetricCardItem[]
  selectedId: string
  onSelect: (item: MetricCardItem) => void
  loading?: boolean
  hasMore?: boolean
  emptyAction?: ReactNode
}) {
  return (
    <div data-slot="metric-card-list">
      <div
        data-slot="metric-card-grid"
        role="group"
        aria-label="数据指标"
        aria-busy={loading}
      >
        {items.map((item) => (
          <MetricCard
            key={item.id}
            item={item}
            selected={item.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </div>
      <ListFeedback
        itemCount={items.length}
        loading={loading}
        hasMore={hasMore}
        emptyIcon={<IconChartBar className="size-8" />}
        emptyMessage="暂无数据指标"
        emptyDescription="还没有可展示的数据指标，添加后即可查看。"
        emptyAction={emptyAction}
      />
    </div>
  )
}
