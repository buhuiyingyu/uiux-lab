import type { PreviewProps } from '../../examples/types'
import { useState, type CSSProperties } from 'react'
import {
  IconFileText,
  IconHome,
  IconLayoutGrid,
  IconSettings,
  IconStar,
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
  SidebarProvider,
} from '@/design-system/components/sidebar/sidebar'
import { resolvedValue } from '@/design-system/foundations/config'
import { Feedback } from '@/design-system/examples/feedback'

export function SidebarPreview({ config }: PreviewProps) {
  const [active, setActive] = useState('概览')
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
                <IconLayoutGrid className="size-4" aria-hidden="true" />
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
