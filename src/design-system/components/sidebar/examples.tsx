import type { PreviewProps } from '../../examples/types'
import { useId, useState, type CSSProperties } from 'react'
import {
  IconBolt,
  IconChevronDown,
  IconDots,
  IconChartLine,
  IconCircleCheck,
  IconClock,
  IconFilePencil,
  IconFiles,
  IconFileText,
  IconFolder,
  IconHome,
  IconMail,
  IconMovie,
  IconMusic,
  IconPalette,
  IconPhoto,
  IconPlugConnected,
  IconSettings,
  IconSearch,
  IconShieldLock,
  IconSparkles,
  IconTemplate,
  IconUser,
  IconUsers,
} from '@tabler/icons-react'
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from './sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../dropdown-menu/dropdown-menu'
import { resolvedValue } from '@/design-system/foundations/config'
import { Badge } from '../badge/badge'
import { Card, CardContent } from '../card/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../table/table'

type MenuLink = {
  label: string
  icon: typeof IconHome
}

type NavigationItem = MenuLink & {
  children?: (MenuLink & { children?: MenuLink[] })[]
}

const navigation: NavigationItem[] = [
  { label: '首页', icon: IconHome },
  { label: 'AI 洞察 Insight', icon: IconSparkles },
  {
    label: 'AI SEO Blog',
    icon: IconFileText,
    children: [
      {
        label: '文章列表',
        icon: IconFiles,
        children: [
          { label: '全部文章', icon: IconFileText },
          { label: '草稿箱', icon: IconFilePencil },
          { label: '已发布', icon: IconCircleCheck },
        ],
      },
      {
        label: '关键词管理',
        icon: IconSearch,
        children: [
          { label: '关键词库', icon: IconSearch },
          { label: '排名追踪', icon: IconChartLine },
        ],
      },
    ],
  },
  {
    label: 'AI 短剧 Play',
    icon: IconMovie,
    children: [
      {
        label: '剧本创作',
        icon: IconFilePencil,
        children: [
          { label: '我的剧本', icon: IconFileText },
          { label: '剧本模板', icon: IconTemplate },
        ],
      },
      {
        label: '视频作品',
        icon: IconMovie,
        children: [
          { label: '全部视频', icon: IconMovie },
          { label: '待发布', icon: IconClock },
        ],
      },
    ],
  },
  {
    label: 'AI 素材 Muse',
    icon: IconPhoto,
    children: [
      {
        label: '素材库',
        icon: IconFolder,
        children: [
          { label: '图片素材', icon: IconPhoto },
          { label: '视频素材', icon: IconMovie },
          { label: '音频素材', icon: IconMusic },
        ],
      },
      {
        label: '品牌资产',
        icon: IconPalette,
        children: [
          { label: '品牌标识', icon: IconBolt },
          { label: '品牌配色', icon: IconPalette },
        ],
      },
    ],
  },
  {
    label: '成员管理',
    icon: IconUsers,
    children: [
      {
        label: '团队成员',
        icon: IconUsers,
        children: [
          { label: '成员列表', icon: IconUsers },
          { label: '邀请记录', icon: IconMail },
        ],
      },
      { label: '角色与权限', icon: IconShieldLock },
    ],
  },
  { label: '集成中心', icon: IconPlugConnected },
]
const projects = [
  '骨传导耳机产品推广',
  '餐边柜产品推广',
  '居家沙发选购指南',
  '手机壳产品推广',
  '奶茶品牌营销广告',
  '人脸识别广告审核',
  '夏日新品发布',
  '品牌视觉素材',
]

const projectRecords = projects.map((name, index) => ({
  name,
  status: index < 3 ? '进行中' : '已完成',
  owner: index % 2 === 0 ? 'ruyu.zhou' : '林一',
  updated: index < 2 ? '2026-12-02' : '2026-12-01',
}))

const projectStats = [
  { label: '全部项目', value: projectRecords.length, icon: IconFolder },
  {
    label: '进行中',
    value: projectRecords.filter((row) => row.status === '进行中').length,
    icon: IconClock,
  },
  {
    label: '已完成',
    value: projectRecords.filter((row) => row.status === '已完成').length,
    icon: IconCircleCheck,
  },
]

function SidebarDemo() {
  const [active, setActive] = useState('首页')
  const [expanded, setExpanded] = useState<string[]>([
    'AI SEO Blog',
    'AI SEO Blog/文章列表',
  ])
  const { state, setOpen, isMobile, openMobile, setOpenMobile } = useSidebar()
  const collapsed = state === 'collapsed' && !isMobile
  const menuId = useId()
  const select = (label: string) => {
    setActive(label)
    if (isMobile) setOpenMobile(false)
  }
  const toggle = (key: string) => {
    if (collapsed) setOpen(true)
    setExpanded((current) =>
      current.includes(key) && !collapsed
        ? current.filter((item) => item !== key)
        : [...new Set([...current, key])],
    )
  }

  return (
    <>
      <Sidebar collapsible="icon" className="relative! h-full!">
        <SidebarHeader className="shrink-0">
          <div className="relative flex min-h-12 items-center gap-2 px-0.5">
            <div
              className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground group-data-[collapsible=icon]:size-6"
              aria-label="Aideaon Logo"
            >
              <IconBolt className="size-5" aria-hidden="true" />
            </div>
            <span className="truncate text-base font-semibold group-data-[collapsible=icon]:hidden">
              Aideaon
            </span>
            <SidebarTrigger
              className={
                isMobile
                  ? 'ml-auto shrink-0'
                  : 'absolute top-1/2 -right-2 z-20 -translate-y-1/2 translate-x-1/2 bg-sidebar'
              }
              aria-label={collapsed ? '展开菜单' : '收起菜单'}
              aria-expanded={isMobile ? openMobile : !collapsed}
              title={collapsed ? '展开菜单' : '收起菜单'}
            />
          </div>
        </SidebarHeader>
        <SidebarContent className="group-data-[collapsible=icon]:overflow-y-auto">
          <nav aria-label="工作空间导航">
            <SidebarGroup>
              <SidebarMenu>
                {navigation.map(({ label, icon: Icon, children }, index) => {
                  const open = expanded.includes(label)
                  return (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        tooltip={label}
                        aria-label={label}
                        isActive={active === label}
                        data-current-ancestor={
                          active.startsWith(`${label}/`) || undefined
                        }
                        aria-current={active === label ? 'page' : undefined}
                        aria-expanded={
                          children ? open && !collapsed : undefined
                        }
                        aria-controls={
                          children ? `${menuId}-${index}` : undefined
                        }
                        onClick={() => {
                          if (!children) return select(label)
                          toggle(label)
                        }}
                      >
                        <Icon aria-hidden="true" />
                        <span className="min-w-0 flex-1 truncate">{label}</span>
                        {children && (
                          <IconChevronDown
                            aria-hidden="true"
                            className={`ml-auto transition-transform motion-reduce:transition-none group-data-[collapsible=icon]:hidden ${open ? 'rotate-180' : ''}`}
                          />
                        )}
                      </SidebarMenuButton>
                      {children && (
                        <div
                          id={`${menuId}-${index}`}
                          hidden={!open || collapsed}
                        >
                          <SidebarMenuSub className="mr-0 border-l-0 py-1">
                            {children.map((child, childIndex) => {
                              const key = `${label}/${child.label}`
                              const childOpen = expanded.includes(key)
                              const childId = `${menuId}-${index}-${childIndex}`
                              return (
                                <SidebarMenuSubItem key={key}>
                                  <SidebarMenuSubButton
                                    render={<button type="button" />}
                                    isActive={active === key}
                                    aria-current={
                                      active === key ? 'page' : undefined
                                    }
                                    aria-expanded={
                                      child.children ? childOpen : undefined
                                    }
                                    aria-controls={
                                      child.children ? childId : undefined
                                    }
                                    onClick={() =>
                                      child.children ? toggle(key) : select(key)
                                    }
                                    title={child.label}
                                    className="w-full text-left"
                                    data-current-ancestor={
                                      active.startsWith(`${key}/`) || undefined
                                    }
                                  >
                                    <child.icon
                                      className="text-current!"
                                      aria-hidden="true"
                                    />
                                    <span className="min-w-0 flex-1 truncate">
                                      {child.label}
                                    </span>
                                    {child.children && (
                                      <IconChevronDown
                                        aria-hidden="true"
                                        className={`ml-auto transition-transform motion-reduce:transition-none ${childOpen ? 'rotate-180' : ''}`}
                                      />
                                    )}
                                  </SidebarMenuSubButton>
                                  {child.children && (
                                    <div id={childId} hidden={!childOpen}>
                                      <SidebarMenuSub className="mr-0 ml-2 border-l-0 py-1 pr-0 pl-3">
                                        {child.children.map((leaf) => {
                                          const leafKey = `${key}/${leaf.label}`
                                          return (
                                            <SidebarMenuSubItem key={leafKey}>
                                              <SidebarMenuSubButton
                                                render={
                                                  <button type="button" />
                                                }
                                                isActive={active === leafKey}
                                                aria-current={
                                                  active === leafKey
                                                    ? 'page'
                                                    : undefined
                                                }
                                                onClick={() => select(leafKey)}
                                                title={leaf.label}
                                                className="w-full text-left"
                                              >
                                                <leaf.icon
                                                  className="text-current!"
                                                  aria-hidden="true"
                                                />
                                                <span>{leaf.label}</span>
                                              </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                          )
                                        })}
                                      </SidebarMenuSub>
                                    </div>
                                  )}
                                </SidebarMenuSubItem>
                              )
                            })}
                          </SidebarMenuSub>
                        </div>
                      )}
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroup>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>项目</SidebarGroupLabel>
              <SidebarMenu>
                {projects.map((project, index) => (
                  <SidebarMenuItem key={project}>
                    <SidebarMenuButton
                      tooltip={project}
                      aria-label={project}
                      title={project}
                      isActive={active === project}
                      aria-current={active === project ? 'page' : undefined}
                      onClick={() => select(project)}
                    >
                      {index % 3 === 2 ? (
                        <IconPhoto aria-hidden="true" />
                      ) : (
                        <IconMovie aria-hidden="true" />
                      )}
                      <span>{project}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </nav>
        </SidebarContent>
        <SidebarFooter className="shrink-0 border-t border-sidebar-border">
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <SidebarMenuButton
                      aria-label="个人信息：ruyu.zhou"
                      className="h-auto! min-h-10 group-data-[collapsible=icon]:min-h-8"
                    />
                  }
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sidebar-accent-foreground group-data-[collapsible=icon]:size-4">
                    <IconUser aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-left font-medium group-data-[collapsible=icon]:hidden">
                    ruyu.zhou
                  </span>
                  <IconDots
                    className="ml-auto group-data-[collapsible=icon]:hidden"
                    aria-hidden="true"
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side={collapsed ? 'right' : 'top'}
                  align="start"
                  className="min-w-44"
                >
                  <DropdownMenuItem onClick={() => select('个人资料')}>
                    <IconUser aria-hidden="true" />
                    个人资料
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => select('账号设置')}>
                    <IconSettings aria-hidden="true" />
                    账号设置
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <section
        data-slot="sidebar-page"
        aria-labelledby={`${menuId}-page-title`}
        className="@container/sidebar-page min-h-0 min-w-0 flex-1 overflow-y-auto"
      >
        <div className="mb-5 flex items-center gap-2 md:hidden">
          <span className="text-sm font-medium">Aideaon</span>
          <SidebarTrigger aria-label="展开菜单" aria-expanded={openMobile} />
        </div>
        <div
          data-slot="sidebar-page-content"
          className="mx-auto flex min-w-0 flex-col"
        >
          <header>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">
                {active === '首页'
                  ? '工作空间 / 项目概览'
                  : active.split('/').join(' / ')}
              </p>
              <Badge variant="outline">示例数据</Badge>
            </div>
            <h2 id={`${menuId}-page-title`} className="preview-heading">
              {active.split('/').at(-1)}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              查看项目进度与最近更新。
            </p>
          </header>
          <div
            data-slot="sidebar-page-cards"
            className="grid @md/sidebar-page:grid-cols-3"
          >
            {projectStats.map(({ label, value, icon: Icon }) => (
              <Card key={label} className="border shadow-none ring-0">
                <CardContent>
                  <div className="flex items-center justify-between gap-2 text-muted-foreground">
                    <span>{label}</span>
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-2xl font-semibold tabular-nums">
                    {value}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      个
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold">最近项目</h3>
              <span className="text-xs text-muted-foreground">
                最近更新的 5 个项目
              </span>
            </div>
            <div className="overflow-hidden rounded-lg border">
              <Table aria-label="最近项目">
                <TableHeader>
                  <TableRow>
                    <TableHead scope="col">项目名称</TableHead>
                    <TableHead scope="col">状态</TableHead>
                    <TableHead scope="col">负责人</TableHead>
                    <TableHead scope="col">更新时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projectRecords.slice(0, 5).map((row) => (
                    <TableRow key={row.name}>
                      <TableCell className="font-medium">{row.name}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            row.status === '进行中' ? 'secondary' : 'outline'
                          }
                        >
                          {row.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.owner}
                      </TableCell>
                      <TableCell className="text-muted-foreground tabular-nums">
                        {row.updated}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function SidebarPreview({ config }: PreviewProps) {
  return (
    <SidebarProvider
      className="preview-sidebar-layout min-h-0"
      style={
        {
          '--sidebar-width': `${resolvedValue(config, 'sidebar-width')}px`,
        } as CSSProperties
      }
    >
      <SidebarDemo />
    </SidebarProvider>
  )
}
