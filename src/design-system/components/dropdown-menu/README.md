# 下拉菜单

展示上下文操作、选择项及子菜单。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`DropdownMenu`、`DropdownMenuPortal`、`DropdownMenuTrigger`、`DropdownMenuContent`、`DropdownMenuGroup`、`DropdownMenuLabel`、`DropdownMenuItem`、`DropdownMenuCheckboxItem`、`DropdownMenuRadioGroup`、`DropdownMenuRadioItem`、`DropdownMenuSeparator`、`DropdownMenuShortcut`、`DropdownMenuSub`、`DropdownMenuSubTrigger`、`DropdownMenuSubContent`。属性的准确类型以 [源码](./dropdown-menu.tsx) 为准。

## 交互约定

浮层与 Select 统一：四周 4px 留白、选项间距 4px、选项上下内边距 4px，相同圆角与阴影。悬停、勾选及展开的子菜单使用 `accent` 高亮；危险操作保留错误色，禁用项不可操作。分组及子菜单遵循相同规则。

用于操作而非替代表单 Select。事件由菜单项回调触发。浮层自动继承 ThemeScope，保留键盘与关闭行为。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets dropdown-menu` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 样式由组件源码中的 Tailwind 类与公共主题提供。
