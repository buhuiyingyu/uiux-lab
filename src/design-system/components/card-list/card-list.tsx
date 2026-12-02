import type { ReactNode } from 'react'
import { Button } from '../button/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../card/card'

export type CardListItem = {
  id: string
  title: string
  description?: string
  detail?: ReactNode
  icon?: ReactNode
  disabled?: boolean
}

export function CardList({
  items,
  selectedId,
  onSelect,
  emptyMessage = '暂无内容',
  actionLabel = '选择',
}: {
  items: readonly CardListItem[]
  selectedId?: string
  onSelect: (id: string) => void
  emptyMessage?: string
  actionLabel?: string
}) {
  if (!items.length)
    return (
      <p role="status" className="py-8 text-center text-muted-foreground">
        {emptyMessage}
      </p>
    )
  return (
    <div data-slot="card-list">
      {items.map((item) => (
        <Card key={item.id}>
          <CardHeader>
            {item.icon && (
              <div className="mb-3 text-primary" aria-hidden="true">
                {item.icon}
              </div>
            )}
            <CardTitle>{item.title}</CardTitle>
            {item.description && (
              <CardDescription>{item.description}</CardDescription>
            )}
          </CardHeader>
          {item.detail && (
            <CardContent>
              <span className="text-xs text-muted-foreground">
                {item.detail}
              </span>
            </CardContent>
          )}
          <CardFooter>
            <Button
              variant={selectedId === item.id ? 'default' : 'outline'}
              disabled={item.disabled}
              aria-pressed={selectedId === item.id}
              onClick={() => onSelect(item.id)}
            >
              {selectedId === item.id ? '已选中' : actionLabel}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
