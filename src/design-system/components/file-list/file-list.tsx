import { Fragment, useRef, useState, type ComponentProps } from 'react'
import {
  IconChartBar,
  IconDots,
  IconDownload,
  IconEye,
  IconFile,
  IconFileText,
  IconFiles,
  IconPhoto,
  IconTable,
} from '@tabler/icons-react'
import { Button } from '../button/button'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../pagination/pagination'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../table/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../dropdown-menu/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip/tooltip'
import { Skeleton } from '../skeleton/skeleton'
import { ListFeedback } from '../list-feedback/list-feedback'
import {
  fileTypeLabels,
  filePageNumbers,
  selectFiles,
  type FileListItem,
} from './file-list-model'

export type { FileListItem, FileListAction } from './file-list-model'

const fileIcons = {
  document: IconFileText,
  report: IconChartBar,
  spreadsheet: IconTable,
  image: IconPhoto,
  other: IconFile,
}

function IconAction({
  label,
  children,
  ...props
}: ComponentProps<typeof Button> & { label: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={label}
            {...props}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function FileActions({
  item,
  onPreview,
  onDownload,
}: {
  item: FileListItem
  onPreview: (item: FileListItem) => void
  onDownload?: (item: FileListItem) => void
}) {
  const trigger = useRef<HTMLButtonElement>(null)
  const reason =
    item.downloadUnavailableReason || (!onDownload ? '此文件暂不支持下载' : '')
  const actions = [...(item.actions ?? [])].sort(
    (a, b) => Number(!!a.destructive) - Number(!!b.destructive),
  )
  return (
    <div data-slot="file-list-actions">
      <IconAction label={`预览：${item.name}`} onClick={() => onPreview(item)}>
        <IconEye aria-hidden="true" />
      </IconAction>
      <IconAction
        label={reason ? `无法下载：${reason}` : `下载：${item.name}`}
        disabled={!!reason}
        focusableWhenDisabled
        onClick={() => {
          if (!reason) onDownload?.(item)
        }}
      >
        <IconDownload aria-hidden="true" />
      </IconAction>
      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger
            render={
              <DropdownMenuTrigger
                ref={trigger}
                render={<Button type="button" variant="ghost" size="icon" />}
                aria-label={`更多操作：${item.name}`}
              />
            }
          >
            <IconDots aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>更多操作</TooltipContent>
        </Tooltip>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() => {
              trigger.current?.focus()
              onPreview(item)
            }}
          >
            <IconEye aria-hidden="true" />
            查看详情
          </DropdownMenuItem>
          {actions.map((action, index) => (
            <div key={action.id}>
              {action.destructive && !actions[index - 1]?.destructive && (
                <DropdownMenuSeparator />
              )}
              <DropdownMenuItem
                disabled={action.disabled}
                variant={action.destructive ? 'destructive' : 'default'}
                onClick={() => {
                  if (!action.disabled) {
                    trigger.current?.focus()
                    action.onSelect()
                  }
                }}
              >
                {action.icon}
                <span>{action.label}</span>
              </DropdownMenuItem>
            </div>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export type FileListProps = {
  items: readonly FileListItem[]
  onPreview: (item: FileListItem) => void
  onDownload?: (item: FileListItem) => void
  loading?: boolean
  error?: string
  onRetry?: () => void
}

export function FileList({
  items,
  onPreview,
  onDownload,
  loading = false,
  error,
  onRetry,
}: FileListProps) {
  const [page, setPage] = useState(1)
  const result = selectFiles(items, { page })
  const unavailable = loading || !!error
  const pageNumbers = filePageNumbers(result.page, result.pageCount)
  function pageLink(target: number) {
    const disabled =
      unavailable || target < 1 || target > result.pageCount || !result.total
    return {
      href: '#',
      'aria-disabled': disabled || undefined,
      tabIndex: disabled ? -1 : undefined,
      className: disabled ? 'pointer-events-none opacity-50' : undefined,
      onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault()
        if (!disabled) setPage(target)
      },
    }
  }

  return (
    <section data-slot="file-list" aria-label="文件列表">
      <div data-slot="file-list-surface" aria-busy={loading}>
        {unavailable ? (
          loading ? (
            <>
              <p className="sr-only" role="status">
                正在加载文件列表…
              </p>
              <div data-slot="file-list-skeleton" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} data-slot="file-list-skeleton-row">
                    <Skeleton className="size-8 shrink-0" />
                    <div className="flex flex-1 flex-col gap-2">
                      <Skeleton className="h-4 w-3/5" />
                      <Skeleton className="h-3 w-2/5" />
                    </div>
                    <Skeleton className="h-4 w-16" />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div data-slot="file-list-error" role="alert">
              <IconFiles aria-hidden="true" />
              <p>文件加载失败</p>
              <p>{error}</p>
              {onRetry && (
                <Button variant="outline" onClick={onRetry}>
                  重新加载
                </Button>
              )}
            </div>
          )
        ) : (
          <>
            <Table aria-label="文件列表" role="table">
              <colgroup>
                <col />
                <col className="file-source-column" />
                <col className="file-creator-column" />
                <col className="file-actions-column" />
              </colgroup>
              <TableHeader role="rowgroup">
                <TableRow role="row">
                  <TableHead scope="col" role="columnheader">
                    名称
                  </TableHead>
                  <TableHead scope="col" role="columnheader">
                    来源
                  </TableHead>
                  <TableHead scope="col" role="columnheader">
                    创建者
                  </TableHead>
                  <TableHead
                    scope="col"
                    role="columnheader"
                    className="text-right"
                  >
                    操作
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody role="rowgroup">
                {result.items.map((item) => {
                  const Icon = fileIcons[item.type]
                  return (
                    <TableRow key={item.id} role="row" data-file-id={item.id}>
                      <TableCell role="cell" className="file-name-cell">
                        <div data-slot="file-list-info">
                          <span
                            data-slot="file-list-icon"
                            data-type={item.type}
                            aria-hidden="true"
                          >
                            {item.icon ?? <Icon />}
                          </span>
                          <div data-slot="file-list-text">
                            <span data-slot="file-list-name" title={item.name}>
                              {item.name}
                            </span>
                            <span className="sr-only">
                              {fileTypeLabels[item.type]}
                            </span>
                            {item.description && (
                              <p
                                data-slot="file-list-description"
                                title={item.description}
                              >
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell role="cell" className="file-source-cell">
                        <span className="file-mobile-label">来源：</span>
                        <span title={item.source}>{item.source || '—'}</span>
                      </TableCell>
                      <TableCell role="cell" className="file-creator-cell">
                        <span className="file-mobile-label">创建者：</span>
                        <span title={item.creator}>{item.creator || '—'}</span>
                      </TableCell>
                      <TableCell role="cell" className="file-actions-cell">
                        <FileActions
                          item={item}
                          onPreview={onPreview}
                          onDownload={onDownload}
                        />
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
            {!result.total && (
              <ListFeedback
                itemCount={0}
                emptyIcon={<IconFiles className="size-8" />}
                emptyMessage="暂无文件"
                emptyDescription="创建或添加文件后，将在这里展示。"
              />
            )}
          </>
        )}
      </div>
      {!unavailable && (
        <footer data-slot="file-list-pagination">
          <Pagination aria-label="文件分页" className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  {...pageLink(result.page - 1)}
                  text="上一页"
                  aria-label="上一页"
                />
              </PaginationItem>
              {pageNumbers.map((number, index) => (
                <Fragment key={number}>
                  {index > 0 && number - pageNumbers[index - 1] > 1 && (
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                  )}
                  <PaginationItem>
                    <PaginationLink
                      {...pageLink(number)}
                      isActive={result.page === number}
                      aria-label={`第 ${number} 页`}
                    >
                      {number}
                    </PaginationLink>
                  </PaginationItem>
                </Fragment>
              ))}
              <PaginationItem>
                <PaginationNext
                  {...pageLink(result.page + 1)}
                  text="下一页"
                  aria-label="下一页"
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </footer>
      )}
    </section>
  )
}
