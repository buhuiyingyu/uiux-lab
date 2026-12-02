# 折叠面板

组织可展开内容，支持单项或多项展开。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Accordion`、`AccordionItem`、`AccordionTrigger`、`AccordionContent`。属性的准确类型以 [源码](./accordion.tsx) 为准。

## 交互约定

multiple 开启多项模式；value 与 onValueChange 控制展开项。触发器保留默认键盘语义。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets accordion` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 样式由组件源码中的 Tailwind 类与公共主题提供。
