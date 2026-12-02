import { useState } from 'react'
import { IconSortAscendingLetters } from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { Input } from '@/design-system/components/input/input'
import { Badge } from '@/design-system/components/badge/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/design-system/components/table/table'
import { Feedback } from '@/design-system/examples/feedback'

const records = [
  { name: '设计规范整理', owner: '林一', status: '进行中', date: '2026-11-30' },
  { name: '组件交互评审', owner: '陈晨', status: '待开始', date: '2026-11-28' },
  { name: '首页视觉优化', owner: '周可', status: '已完成', date: '2026-11-26' },
  { name: '移动端适配', owner: '林一', status: '进行中', date: '2026-11-24' },
  { name: '主题参数验证', owner: '陈晨', status: '已完成', date: '2026-11-22' },
]

export function TablePreview() {
  const [query, setQuery] = useState('')
  const [ascending, setAscending] = useState(false)
  const filtered = records
    .filter((row) =>
      `${row.name} ${row.owner} ${row.status}`.includes(query.trim()),
    )
    .sort((a, b) =>
      ascending ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date),
    )
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Input
          aria-label="筛选表格"
          className="max-w-72"
          placeholder="搜索任务、负责人或状态…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <span className="preview-label preview-muted">
          {filtered.length} 条记录
        </span>
      </div>
      <div className="overflow-hidden rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>任务名称</TableHead>
              <TableHead>负责人</TableHead>
              <TableHead>状态</TableHead>
              <TableHead aria-sort={ascending ? 'ascending' : 'descending'}>
                <Button
                  variant="ghost"
                  onClick={() => setAscending(!ascending)}
                >
                  更新日期
                  <IconSortAscendingLetters aria-hidden="true" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((row) => (
              <TableRow key={row.name}>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell>{row.owner}</TableCell>
                <TableCell>
                  <Badge
                    variant={row.status === '已完成' ? 'secondary' : 'outline'}
                  >
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-xs">{row.date}</TableCell>
              </TableRow>
            ))}
            {!filtered.length && (
              <TableRow>
                <TableCell colSpan={4} className="py-10 text-center">
                  <p className="preview-muted mb-3">没有匹配的记录</p>
                  <Button variant="outline" onClick={() => setQuery('')}>
                    清空筛选
                  </Button>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <Feedback>
        示例数据 · 点击更新日期切换排序，当前为
        {ascending ? '从早到晚' : '从晚到早'}。
      </Feedback>
    </>
  )
}
