# 悬浮提示

为控件提供补充说明。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Tooltip`、`TooltipTrigger`、`TooltipContent`、`TooltipProvider`。属性的准确类型以 [源码](./tooltip.tsx) 为准。

## 交互约定

由 TooltipProvider 包裹；触发元素应可聚焦。必要信息放在页面或标签中，不能仅放在 Tooltip。浮层自动继承 ThemeScope。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets tooltip` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 样式由组件源码中的 Tailwind 类与公共主题提供。
