# 侧栏

提供可折叠菜单、分组、移动端抽屉和快捷键。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Sidebar`、`SidebarContent`、`SidebarFooter`、`SidebarGroup`、`SidebarGroupAction`、`SidebarGroupContent`、`SidebarGroupLabel`、`SidebarHeader`、`SidebarInput`、`SidebarInset`、`SidebarMenu`、`SidebarMenuAction`、`SidebarMenuBadge`、`SidebarMenuButton`、`SidebarMenuItem`、`SidebarMenuSkeleton`、`SidebarMenuSub`、`SidebarMenuSubButton`、`SidebarMenuSubItem`、`SidebarProvider`、`SidebarRail`、`SidebarSeparator`、`SidebarTrigger`、`useSidebar`。属性的准确类型以 [源码](./sidebar.tsx) 为准。

## 交互约定

由 SidebarProvider 包裹。onOpenChange 可控制展开状态；导航目标由调用方提供。组件保留 Ctrl/Meta+B 快捷键和侧栏 cookie 行为，多实例场景要避免快捷键冲突。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets sidebar` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。

菜单参数覆盖展开与收起宽度、统一行高、项间距、层级缩进、图标尺寸，以及默认、悬停、选中与禁用文字颜色。`data-current-ancestor` 标记当前页面的上级菜单，仅应用选中文字颜色，不设置选中背景。菜单选中背景默认继承全局 Active 选中背景，悬停背景默认继承选中背景；颜色可分别覆盖并恢复继承。

右侧页面通过 `data-slot="sidebar-page"`、`sidebar-page-content`、`sidebar-page-cards` 应用页面内边距、内容最大宽度、模块间距和卡片间距；表格继续复用 `table-row-height`。这些样式与 CSS 导出共用同一份映射。新增参数兼容旧配置导入，未提供的值自动补齐默认值。
