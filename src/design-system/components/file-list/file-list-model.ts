import type { ReactNode } from 'react'

export const fileTypeLabels = {
  document: '文档',
  report: '报告',
  spreadsheet: '表格',
  image: '图片',
  other: '其他',
} as const

export type FileListAction = {
  id: string
  label: string
  icon?: ReactNode
  onSelect: () => void
  disabled?: boolean
  destructive?: boolean
}

export type FileListItem = {
  id: string
  name: string
  description?: string
  type: keyof typeof fileTypeLabels
  source: string
  creator: string
  /** ISO 8601 with an explicit timezone. Invalid dates display as —. */
  updatedAt: string
  icon?: ReactNode
  downloadUnavailableReason?: string
  actions?: readonly FileListAction[]
}

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export function formatFileDate(value: string) {
  return Number.isFinite(Date.parse(value))
    ? dateFormatter.format(new Date(value)).replaceAll('/', '-')
    : '—'
}

export function filePageNumbers(page: number, pageCount: number) {
  if (pageCount <= 5)
    return Array.from({ length: pageCount }, (_, index) => index + 1)
  return [...new Set([1, page - 1, page, page + 1, pageCount])]
    .filter((number) => number >= 1 && number <= pageCount)
    .sort((a, b) => a - b)
}

export function selectFiles(
  items: readonly FileListItem[],
  { page }: { page: number },
) {
  const sorted = [...items].sort((a, b) => {
    const first = Date.parse(a.updatedAt)
    const second = Date.parse(b.updatedAt)
    if (!Number.isFinite(first)) return Number.isFinite(second) ? 1 : 0
    if (!Number.isFinite(second)) return -1
    return second - first
  })
  const pageCount = Math.max(1, Math.ceil(sorted.length / 20))
  const currentPage = Math.max(1, Math.min(page, pageCount))
  return {
    items: sorted.slice((currentPage - 1) * 20, currentPage * 20),
    total: sorted.length,
    page: currentPage,
    pageCount,
  }
}
