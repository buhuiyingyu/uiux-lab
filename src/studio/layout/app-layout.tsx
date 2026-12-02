import { useEffect, useRef, useState } from 'react'
import {
  IconBook,
  IconBox,
  IconChevronLeft,
  IconChevronRight,
  IconMenu2,
  IconMoon,
  IconPalette,
  IconSun,
} from '@tabler/icons-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { Button } from '@/design-system/components/button/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/design-system/components/select/select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/design-system/components/drawer/drawer'
import {
  componentCatalog,
  componentDefinitions,
  findComponent,
} from '@/studio/catalog'
import { useDesignSystem } from '@/studio/context'
import { SchemeActions } from '@/studio/scheme-actions/scheme-actions'
import { isPresetId, presets } from '@/design-system/foundations/presets'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

function ComponentMenu({
  onNavigate,
  collapsed = false,
}: {
  onNavigate?: () => void
  collapsed?: boolean
}) {
  const { pathname } = useLocation()
  return (
    <nav
      aria-label="组件列表"
      className={cn('space-y-1', collapsed ? 'p-2' : 'p-3')}
    >
      {componentCatalog.map(({ id, label, icon: Icon }) => (
        <Button
          render={<NavLink to={`/components/${id}`} onClick={onNavigate} />}
          nativeButton={false}
          key={id}
          variant="ghost"
          title={collapsed ? label : undefined}
          className={cn(
            'min-h-11 h-auto w-full justify-start gap-3 rounded-lg px-3 py-2.5',
            collapsed && 'justify-center px-0',
            pathname === `/components/${id}`
              ? 'bg-accent text-accent-foreground'
              : 'text-muted-foreground',
          )}
        >
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          <span className={collapsed ? 'sr-only' : undefined}>{label}</span>
        </Button>
      ))}
    </nav>
  )
}

function ShadcnPresetLink({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Button
      variant="ghost"
      className={cn(
        'w-full justify-start text-muted-foreground',
        collapsed && 'justify-center px-0',
      )}
      title={collapsed ? 'shadcn 预设（新标签页打开）' : undefined}
      nativeButton={false}
      render={
        <a
          href="https://ui.shadcn.com/create?item=preview&preset=b1YozUMT2"
          target="_blank"
          rel="noopener noreferrer"
        />
      }
    >
      <IconPalette aria-hidden="true" />
      <span className={collapsed ? 'sr-only' : undefined}>shadcn 预设</span>
      <span className="sr-only">（新标签页打开）</span>
    </Button>
  )
}

export function AppLayout() {
  const { pathname } = useLocation()
  const { config, baseline, preset, switchPreset, dirty } = useDesignSystem()
  const { theme, setTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)
  const component = findComponent(pathname.split('/')[2])
  const title =
    component?.label ??
    (pathname === '/specifications'
      ? '规范文档'
      : pathname === '/overview'
        ? '工程概览'
        : '组件工作台')
  const studio = pathname.startsWith('/components/')
  const modified = component
    ? componentDefinitions(component.id).filter(
        (item) => config.values[item.id] !== baseline.values[item.id],
      ).length
    : 0
  useEffect(() => {
    document.title = `${title} · ${import.meta.env.VITE_APP_TITLE || 'UIUX Studio'}`
    if (previousPath.current !== pathname) {
      mainRef.current?.focus()
      mainRef.current?.scrollTo(0, 0)
      previousPath.current = pathname
    }
  }, [pathname, title])
  return (
    <div className="flex h-svh min-h-0 overflow-hidden bg-background">
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
        }}
        className="sr-only fixed top-2 left-2 z-50 rounded bg-primary p-3 text-primary-foreground focus:not-sr-only"
      >
        跳到主要内容
      </a>
      <aside
        id="desktop-sidebar"
        aria-label="主导航"
        className={cn(
          'relative hidden h-full shrink-0 flex-col border-r bg-card lg:flex',
          sidebarCollapsed ? 'w-16' : 'w-56',
        )}
      >
        <Button
          variant="outline"
          size="icon-xs"
          className="absolute top-20 -right-3 z-30 rounded-full bg-card shadow-sm aria-expanded:bg-card"
          aria-label={sidebarCollapsed ? '展开左侧菜单' : '收起左侧菜单'}
          title={sidebarCollapsed ? '展开左侧菜单' : '收起左侧菜单'}
          aria-expanded={!sidebarCollapsed}
          aria-controls="desktop-sidebar"
          onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
        >
          {sidebarCollapsed ? (
            <IconChevronRight aria-hidden="true" />
          ) : (
            <IconChevronLeft aria-hidden="true" />
          )}
        </Button>
        <Link
          to="/"
          aria-label="UIUX 组件工作台"
          className={cn(
            'flex h-16 shrink-0 items-center gap-3 border-b',
            sidebarCollapsed ? 'justify-center px-2' : 'px-5',
          )}
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <IconBox className="size-4" aria-hidden="true" />
          </span>
          <span
            className={cn(
              'text-lg font-semibold tracking-tight',
              sidebarCollapsed && 'sr-only',
            )}
          >
            uiux<span className="text-primary">.</span>
          </span>
          <span
            className={cn(
              'ml-auto font-mono text-[10px] tracking-widest text-muted-foreground',
              sidebarCollapsed && 'hidden',
            )}
          >
            STUDIO
          </span>
        </Link>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <ComponentMenu collapsed={sidebarCollapsed} />
        </div>
        <div className={cn('border-t', sidebarCollapsed ? 'p-2' : 'p-4')}>
          <Button
            variant="ghost"
            render={<Link to="/specifications" />}
            nativeButton={false}
            className={cn(
              'w-full justify-start text-muted-foreground',
              sidebarCollapsed && 'justify-center px-0',
            )}
            title={sidebarCollapsed ? '查看规范文档' : undefined}
          >
            <IconBook aria-hidden="true" />
            <span className={sidebarCollapsed ? 'sr-only' : undefined}>
              查看规范文档
            </span>
          </Button>
          <Button
            variant="ghost"
            nativeButton={false}
            render={<Link to="/demos/project-management" />}
            className={cn(
              'mt-2 w-full justify-start text-muted-foreground',
              sidebarCollapsed && 'justify-center px-0',
            )}
            title={sidebarCollapsed ? '项目管理 Demo' : undefined}
          >
            <IconBox aria-hidden="true" />
            <span className={sidebarCollapsed ? 'sr-only' : undefined}>
              项目管理 Demo
            </span>
          </Button>
          <div className="mt-2">
            <ShadcnPresetLink collapsed={sidebarCollapsed} />
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="z-20 flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-3 border-b bg-card px-4 py-3 lg:px-6">
          <div className="flex items-center gap-2">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    aria-label="打开组件列表"
                  />
                }
              >
                <IconMenu2 aria-hidden="true" />
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <SheetHeader>
                  <SheetTitle>组件列表</SheetTitle>
                  <SheetDescription>选择要预览的组件。</SheetDescription>
                </SheetHeader>
                <ComponentMenu onNavigate={() => setMenuOpen(false)} />
                <Button
                  render={
                    <Link
                      to="/specifications"
                      onClick={() => setMenuOpen(false)}
                    />
                  }
                  nativeButton={false}
                  variant="ghost"
                  className="mx-4"
                >
                  规范文档
                </Button>
                <Button
                  variant="ghost"
                  nativeButton={false}
                  render={
                    <Link
                      to="/demos/project-management"
                      onClick={() => setMenuOpen(false)}
                    />
                  }
                  className="mx-4"
                >
                  项目管理 Demo
                </Button>
                <div className="px-4">
                  <ShadcnPresetLink />
                </div>
              </SheetContent>
            </Sheet>
            <span className="hidden text-sm text-muted-foreground sm:inline">
              组件实验室
            </span>
            <IconChevronRight
              className="hidden size-3 text-muted-foreground sm:block"
              aria-hidden="true"
            />
            <span className="text-sm font-medium">{title}</span>
          </div>
          <div className="contents xl:flex xl:min-w-0 xl:items-center xl:gap-3">
            {studio && component && <SchemeActions />}
            <div className="flex items-center gap-3">
              <span
                className="text-xs whitespace-nowrap text-muted-foreground"
                title={dirty ? '有未保存调整' : '当前方案已保存'}
              >
                {studio && component ? `已调整 ${modified} 项配置` : '视觉方案'}
              </span>
              <Select
                items={presets.map((item) => ({
                  value: item.id,
                  label: item.label,
                }))}
                value={preset}
                onValueChange={(value) => {
                  if (isPresetId(value)) switchPreset(value)
                }}
              >
                <SelectTrigger
                  aria-label="切换视觉效果"
                  className="min-w-36 bg-background"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  {presets.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      <span className="flex items-center gap-2">
                        <span
                          className="size-3 rounded-full"
                          style={{ background: item.color }}
                          aria-hidden="true"
                        />
                        {item.label}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="icon"
                aria-label="切换配置台明暗主题"
                title="仅切换配置台明暗"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? (
                  <IconSun aria-hidden="true" />
                ) : (
                  <IconMoon aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        </header>
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className={cn(
            'min-h-0 min-w-0 flex-1 outline-none',
            studio ? 'overflow-hidden' : 'overflow-y-auto p-5 lg:p-8',
          )}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
