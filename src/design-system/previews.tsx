import { useState, type CSSProperties } from 'react'
import {
  IconSortAscendingLetters,
  IconArrowUp,
  IconRobot,
  IconCheck,
  IconFileText,
  IconFolder,
  IconHome,
  IconLayoutGrid,
  IconPlus,
  IconSettings,
  IconStar,
} from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '@/components/ui/sidebar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useDesignSystem } from './context'
import { resolvedValue } from '@/styles/configurable/tokens'
import type { ComponentId } from './catalog'

type PreviewProps = { portal: HTMLDivElement | null }
function Feedback({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="status"
      className="preview-label preview-muted mt-6 min-h-6 break-words"
    >
      {children}
    </p>
  )
}

function ButtonGroupPreview() {
  const [period, setPeriod] = useState('本周')
  const [message, setMessage] = useState('选择一个时间范围或尝试下方操作。')
  const { config } = useDesignSystem()
  const separated = Number(resolvedValue(config, 'group-gap')) > 0
  return (
    <>
      <section className="preview-section">
        <h3 className="preview-label mb-4">分段操作</h3>
        <ButtonGroup aria-label="时间范围" data-separated={separated}>
          {['今天', '本周', '本月'].map((item) => (
            <Button
              key={item}
              variant={item === period ? 'default' : 'outline'}
              aria-pressed={item === period}
              onClick={() => {
                setPeriod(item)
                setMessage(`已切换至${item}。`)
              }}
            >
              {item}
            </Button>
          ))}
        </ButtonGroup>
      </section>
      <section className="preview-section">
        <h3 className="preview-label mb-4">相关操作</h3>
        <ButtonGroup aria-label="内容操作" data-separated={separated}>
          <Button
            variant="outline"
            onClick={() => setMessage('已保存本地演示草稿。')}
          >
            <IconCheck />
            保存
          </Button>
          <Button
            variant="outline"
            onClick={() => setMessage('已收藏演示内容。')}
          >
            <IconStar />
            收藏
          </Button>
          <Button variant="outline" disabled>
            发布
          </Button>
        </ButtonGroup>
      </section>
      <Feedback>{message}</Feedback>
    </>
  )
}

function SidebarPreview() {
  const [active, setActive] = useState('概览')
  const { config } = useDesignSystem()
  const items = [
    { label: '概览', icon: IconHome },
    { label: '项目空间', icon: IconLayoutGrid },
    { label: '我的文档', icon: IconFileText },
    { label: '收藏', icon: IconStar },
  ]
  return (
    <>
      <SidebarProvider
        className="preview-sidebar-layout min-h-0 overflow-hidden rounded-lg border"
        style={
          {
            '--sidebar-width': `${resolvedValue(config, 'sidebar-width')}px`,
          } as CSSProperties
        }
      >
        <Sidebar collapsible="none" className="max-w-full border-r">
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-2 font-semibold">
              <div className="rounded-md bg-primary p-1.5 text-primary-foreground">
                <LayersIcon />
              </div>
              创意工作空间
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>工作台</SidebarGroupLabel>
              <SidebarMenu>
                {items.map(({ label, icon: Icon }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton
                      isActive={active === label}
                      aria-current={active === label ? 'page' : undefined}
                      onClick={() => setActive(label)}
                    >
                      <Icon />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={active === '设置'}
                  onClick={() => setActive('设置')}
                >
                  <IconSettings />
                  <span>设置</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <div className="preview-sidebar-detail min-w-0 flex-1 p-6">
          <p className="preview-label preview-muted">工作空间</p>
          <h3 className="preview-heading mt-3">{active}</h3>
          <p className="preview-copy preview-muted mt-3">
            选择左侧菜单，查看当前选中状态。
          </p>
          <div className="mt-6 space-y-3" aria-hidden="true">
            <div className="h-3 w-3/4 rounded bg-border" />
            <div className="h-3 w-full rounded bg-border" />
            <div className="h-3 w-1/2 rounded bg-border" />
          </div>
        </div>
      </SidebarProvider>
      <Feedback>当前栏目：{active}</Feedback>
    </>
  )
}
function LayersIcon() {
  return <IconLayoutGrid className="size-4" aria-hidden="true" />
}

function ButtonInputPreview() {
  const [message, setMessage] = useState('填写表单，体验输入与提交。')
  return (
    <>
      <section className="preview-section">
        <h3 className="preview-label mb-4">按钮变体</h3>
        <div className="preview-gap flex flex-wrap">
          {(
            ['default', 'secondary', 'outline', 'ghost', 'destructive'] as const
          ).map((variant, index) => (
            <Button
              key={variant}
              variant={variant}
              onClick={() =>
                setMessage(
                  `已触发${['主要', '次级', '描边', '透明', '危险'][index]}操作。`,
                )
              }
            >
              {
                ['主要操作', '次级操作', '描边按钮', '透明按钮', '危险操作'][
                  index
                ]
              }
            </Button>
          ))}
          <Button disabled>禁用状态</Button>
        </div>
      </section>
      <section className="preview-section preview-columns">
        <form
          className="preview-stack"
          onSubmit={(event) => {
            event.preventDefault()
            const value = String(
              new FormData(event.currentTarget).get('name'),
            ).trim()
            setMessage(
              value
                ? `已提交「${value}」，仅保留在本次演示中。`
                : '名称不能只包含空格。',
            )
          }}
        >
          <Label htmlFor="demo-name">项目名称</Label>
          <Input
            id="demo-name"
            name="name"
            required
            maxLength={60}
            placeholder="为你的灵感命名"
          />
          <p className="preview-label preview-muted">
            清晰的名称，让内容更易查找。
          </p>
          <Button type="submit" className="mt-2 self-start">
            <IconPlus />
            创建项目
          </Button>
        </form>
        <div className="preview-stack">
          <Label htmlFor="demo-error">错误状态</Label>
          <Input
            id="demo-error"
            aria-invalid="true"
            aria-describedby="demo-error-help"
            placeholder="请输入名称"
          />
          <p id="demo-error-help" className="preview-label preview-error">
            此项仅展示错误样式。
          </p>
          <Label htmlFor="demo-disabled">禁用状态</Label>
          <Input id="demo-disabled" disabled value="不可编辑的字段" />
        </div>
      </section>
      <Feedback>{message}</Feedback>
    </>
  )
}

function DialogPreview({ portal }: PreviewProps) {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState(
    '打开弹窗查看尺寸、圆角、阴影与表单样式。',
  )
  const [error, setError] = useState('')
  return (
    <div className="preview-launcher">
      <div className="preview-launch-icon">
        <IconFileText aria-hidden="true" />
      </div>
      <h3 className="preview-heading">创建新的创意空间</h3>
      <p className="preview-copy preview-muted">
        让一个简短任务，在独立的弹窗中完成。
      </p>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          setError('')
        }}
      >
        <DialogTrigger render={<Button />}>打开弹窗</DialogTrigger>
        <DialogContent portalContainer={portal}>
          <DialogHeader>
            <DialogTitle>创建创意空间</DialogTitle>
            <DialogDescription>
              填写一个名称。此表单仅用于本地交互演示。
            </DialogDescription>
          </DialogHeader>
          <form
            className="preview-stack"
            onSubmit={(event) => {
              event.preventDefault()
              const name = String(
                new FormData(event.currentTarget).get('name'),
              ).trim()
              if (!name) {
                setError('名称不能只包含空格。')
                return
              }
              setMessage(`已完成「${name}」的创建演示。`)
              setOpen(false)
            }}
          >
            <Label htmlFor="dialog-name">空间名称</Label>
            <Input
              id="dialog-name"
              name="name"
              required
              maxLength={40}
              placeholder="例如：夏日灵感"
              aria-invalid={!!error}
              aria-describedby={error ? 'dialog-error' : undefined}
              onChange={() => setError('')}
            />
            {error && (
              <p
                id="dialog-error"
                role="alert"
                className="preview-error preview-label"
              >
                {error}
              </p>
            )}
            <DialogFooter className="mt-4">
              <DialogClose render={<Button type="button" variant="outline" />}>
                取消
              </DialogClose>
              <Button type="submit">完成演示</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Feedback>{message}</Feedback>
    </div>
  )
}

function DrawerPreview({ portal }: PreviewProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('设计系统工作台')
  const [message, setMessage] = useState(
    '抽屉从页面右侧展开，按 Esc 或点击遮罩即可关闭。',
  )
  return (
    <div className="preview-launcher">
      <div className="preview-launch-icon">
        <IconFolder aria-hidden="true" />
      </div>
      <h3 className="preview-heading">项目详情</h3>
      <p className="preview-copy preview-muted">
        保留上下文，在侧边查看并编辑项目资料。
      </p>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button />}>打开抽屉</SheetTrigger>
        <SheetContent portalContainer={portal}>
          <SheetHeader>
            <SheetTitle>项目详情</SheetTitle>
            <SheetDescription>
              修改名称后保存，结果仅用于本地预览。
            </SheetDescription>
          </SheetHeader>
          <form
            className="flex min-h-0 flex-1 flex-col overflow-y-auto"
            onSubmit={(event) => {
              event.preventDefault()
              const next = String(
                new FormData(event.currentTarget).get('name'),
              ).trim()
              if (!next) {
                ;(
                  event.currentTarget.elements.namedItem(
                    'name',
                  ) as HTMLInputElement
                ).setCustomValidity('名称不能只包含空格。')
                event.currentTarget.reportValidity()
                return
              }
              setName(next)
              setMessage(`已保存「${next}」的演示资料。`)
              setOpen(false)
            }}
          >
            <div className="preview-stack p-4">
              <Label htmlFor="drawer-name">项目名称</Label>
              <Input
                id="drawer-name"
                name="name"
                required
                maxLength={60}
                defaultValue={name}
                onInput={(event) => event.currentTarget.setCustomValidity('')}
              />
              <Label htmlFor="drawer-owner" className="mt-4">
                所属空间
              </Label>
              <Input id="drawer-owner" value="设计团队" readOnly />
              <p className="preview-label preview-muted mt-4">
                当前视觉方案会同步应用到抽屉内的所有组件。
              </p>
            </div>
            <SheetFooter>
              <Button type="submit">保存详情</Button>
              <SheetClose render={<Button type="button" variant="outline" />}>
                取消
              </SheetClose>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <Feedback>{message}</Feedback>
    </div>
  )
}

function CardListPreview() {
  const [selected, setSelected] = useState('')
  return (
    <>
      <div className="preview-card-list">
        {[
          {
            title: '产品设计',
            icon: IconLayoutGrid,
            description: '从需求到界面，记录每一步设计决策。',
            count: '12 个文档',
          },
          {
            title: '灵感收藏',
            icon: IconStar,
            description: '将日常灵感整理为可复用的创意素材。',
            count: '24 个素材',
          },
          {
            title: '团队协作',
            icon: IconFolder,
            description: '汇聚团队资料，让每一次协作更清晰。',
            count: '8 位成员',
          },
        ].map(({ title, icon: Icon, description, count }) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="mb-3 size-7 text-primary" aria-hidden="true" />
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
              <span className="preview-label preview-muted">{count}</span>
            </CardContent>
            <CardFooter>
              <Button
                variant={selected === title ? 'default' : 'outline'}
                aria-pressed={selected === title}
                onClick={() => setSelected(title)}
              >
                {selected === title ? '已选中' : '选择空间'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <Feedback>
        {selected
          ? `已选择「${selected}」。`
          : '选择任意卡片，查看按钮的选中反馈。'}
      </Feedback>
    </>
  )
}

function AgentInputPreview() {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState('')
  return (
    <>
      <div className="mb-6 flex items-center gap-3">
        <div className="preview-launch-icon">
          <IconRobot aria-hidden="true" />
        </div>
        <div>
          <h3 className="preview-heading">有什么想法？</h3>
          <p className="preview-copy preview-muted">从一个问题开始。</p>
        </div>
      </div>
      <form
        className="preview-composer"
        onSubmit={(event) => {
          event.preventDefault()
          if (!value.trim()) return
          setSubmitted(value.trim())
          setValue('')
        }}
      >
        <Label htmlFor="agent-prompt" className="sr-only">
          发送给智能体的内容
        </Label>
        <Textarea
          id="agent-prompt"
          value={value}
          maxLength={4000}
          onChange={(event) => setValue(event.target.value)}
          placeholder="输入问题，或描述你想完成的任务…"
        />
        <div className="flex items-center justify-between gap-3 border-t p-3">
          <span className="preview-label preview-muted">
            {value.length} / 4000
          </span>
          <Button type="submit" disabled={!value.trim()}>
            <IconArrowUp aria-hidden="true" />
            发送
          </Button>
        </div>
      </form>
      <div className="preview-gap mt-4 flex flex-wrap">
        {['整理一份项目计划', '帮我优化这段文案', '总结设计规范'].map(
          (prompt) => (
            <Button
              key={prompt}
              variant="outline"
              onClick={() => {
                setValue(prompt)
                document.getElementById('agent-prompt')?.focus()
              }}
            >
              {prompt}
            </Button>
          ),
        )}
      </div>
      <Feedback>
        {submitted
          ? `已提交：${submitted}`
          : '本地交互预览，尚未连接模型。Enter 换行，点击发送提交。'}
      </Feedback>
      {submitted && (
        <p className="preview-label preview-muted mt-2">
          仅展示提交内容，尚未连接模型。
        </p>
      )}
    </>
  )
}

const records = [
  { name: '设计规范整理', owner: '林一', status: '进行中', date: '2026-11-30' },
  { name: '组件交互评审', owner: '陈晨', status: '待开始', date: '2026-11-28' },
  { name: '首页视觉优化', owner: '周可', status: '已完成', date: '2026-11-26' },
  { name: '移动端适配', owner: '林一', status: '进行中', date: '2026-11-24' },
  { name: '主题参数验证', owner: '陈晨', status: '已完成', date: '2026-11-22' },
]
function TablePreview() {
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

const previews: Record<ComponentId, React.ComponentType<PreviewProps>> = {
  'button-group': ButtonGroupPreview,
  sidebar: SidebarPreview,
  'button-input': ButtonInputPreview,
  dialog: DialogPreview,
  drawer: DrawerPreview,
  'card-list': CardListPreview,
  'agent-input': AgentInputPreview,
  table: TablePreview,
}

export function PreviewContent({
  componentId,
  portal,
}: PreviewProps & { componentId: ComponentId }) {
  const Component = previews[componentId]
  return <Component portal={portal} />
}
