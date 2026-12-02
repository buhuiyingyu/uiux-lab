# 页签

在同一上下文内切换内容区域。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Tabs`、`TabsList`、`TabsTrigger`、`TabsContent`、`tabsListVariants`。属性的准确类型以 [源码](./tabs.tsx) 为准。

## 交互约定

TabsTrigger 的 value 与 TabsContent 对应，支持受控或 defaultValue 模式；保留键盘导航与焦点轮廓。页签全局不使用投影。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets tabs` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 样式由组件源码中的 Tailwind 类与公共主题提供。
