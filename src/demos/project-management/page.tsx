import { useId, useRef, useState } from 'react'
import { IconPlus, IconSortDescending } from '@tabler/icons-react'
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/design-system'
import type { NewProject, Project } from './types'

/** Data and mutations are supplied by the host page; no mock or studio dependency. */
export function ProjectManagementPage({
  projects,
  onCreate,
}: {
  projects: readonly Project[]
  onCreate: (input: NewProject) => Promise<void>
}) {
  const id = useId()
  const [query, setQuery] = useState('')
  const [ascending, setAscending] = useState(false)
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [owner, setOwner] = useState('')
  const [pending, setPending] = useState(false)
  const submitting = useRef(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const visible = projects
    .filter((project) =>
      `${project.name} ${project.owner} ${project.status}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      ascending
        ? a.updatedAt.localeCompare(b.updatedAt)
        : b.updatedAt.localeCompare(a.updatedAt),
    )

  return (
    <section className="space-y-6" aria-labelledby={`${id}-title`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium tracking-widest text-muted-foreground">
            WORKSPACE
          </p>
          <h1 id={`${id}-title`} className="text-2xl font-semibold">
            项目空间
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            集中管理团队项目，让每一步进展清晰可见。
          </p>
        </div>
        <Dialog
          open={open}
          onOpenChange={(next) => {
            if (submitting.current) return
            setOpen(next)
            setError('')
            if (next) {
              setName('')
              setOwner('')
            }
          }}
        >
          <DialogTrigger render={<Button />}>
            <IconPlus aria-hidden="true" />
            创建项目
          </DialogTrigger>
          <DialogContent showCloseButton={!pending}>
            <DialogHeader>
              <DialogTitle>创建项目</DialogTitle>
              <DialogDescription>
                填写项目名称和负责人，开始组织团队工作。
              </DialogDescription>
            </DialogHeader>
            <form
              className="space-y-4"
              aria-busy={pending}
              onSubmit={async (event) => {
                event.preventDefault()
                if (submitting.current) return
                if (!name.trim() || !owner.trim()) {
                  setError('项目名称和负责人不能只包含空格。')
                  return
                }
                submitting.current = true
                setPending(true)
                setError('')
                try {
                  await onCreate({ name: name.trim(), owner: owner.trim() })
                  setOpen(false)
                  setQuery('')
                  setMessage(`已创建「${name.trim()}」。`)
                } catch (cause) {
                  setError(
                    cause instanceof Error
                      ? cause.message
                      : '创建失败，请重试。',
                  )
                } finally {
                  submitting.current = false
                  setPending(false)
                }
              }}
            >
              <div className="space-y-2">
                <Label htmlFor={`${id}-name`}>项目名称</Label>
                <Input
                  id={`${id}-name`}
                  name="name"
                  value={name}
                  maxLength={60}
                  required
                  disabled={pending}
                  placeholder="例如：客户体验优化"
                  aria-invalid={!!error}
                  aria-describedby={error ? `${id}-error` : undefined}
                  onChange={(event) => {
                    setName(event.target.value)
                    setError('')
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`${id}-owner`}>负责人</Label>
                <Input
                  id={`${id}-owner`}
                  name="owner"
                  value={owner}
                  maxLength={30}
                  required
                  disabled={pending}
                  placeholder="填写负责人姓名"
                  aria-describedby={error ? `${id}-error` : undefined}
                  onChange={(event) => {
                    setOwner(event.target.value)
                    setError('')
                  }}
                />
              </div>
              {error && (
                <p
                  id={`${id}-error`}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {error}
                </p>
              )}
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  disabled={pending}
                  onClick={() => setOpen(false)}
                >
                  取消
                </Button>
                <Button type="submit" disabled={pending}>
                  {pending ? '创建中…' : '确认创建'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {(['全部项目', '进行中', '已完成'] as const).map((status) => (
          <div key={status} className="rounded-xl border bg-card p-4">
            <p className="text-sm text-muted-foreground">{status}</p>
            <p className="mt-2 text-2xl font-semibold">
              {status === '全部项目'
                ? projects.length
                : projects.filter((project) => project.status === status)
                    .length}
            </p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <div className="w-full sm:w-72">
            <Label htmlFor={`${id}-search`} className="sr-only">
              搜索项目
            </Label>
            <Input
              id={`${id}-search`}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索项目、负责人或状态…"
            />
          </div>
          <p
            className="text-sm text-muted-foreground"
            role="status"
            aria-atomic="true"
          >
            找到 {visible.length} 个项目
          </p>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>项目名称</TableHead>
              <TableHead>负责人</TableHead>
              <TableHead>状态</TableHead>
              <TableHead aria-sort={ascending ? 'ascending' : 'descending'}>
                <Button
                  variant="ghost"
                  onClick={() => setAscending(!ascending)}
                >
                  更新日期
                  <IconSortDescending aria-hidden="true" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.name}</TableCell>
                <TableCell>{project.owner}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      project.status === '已完成' ? 'secondary' : 'outline'
                    }
                  >
                    {project.status}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {project.updatedAt}
                </TableCell>
              </TableRow>
            ))}
            {!visible.length && (
              <TableRow>
                <TableCell colSpan={4} className="py-12 text-center">
                  <p className="mb-3 text-muted-foreground">
                    {query
                      ? '没有匹配的项目'
                      : '还没有项目，创建第一个项目吧。'}
                  </p>
                  {query && (
                    <Button variant="outline" onClick={() => setQuery('')}>
                      清空筛选
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {message}
      </p>
    </section>
  )
}
