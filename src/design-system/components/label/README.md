# 表单标签

为输入控件提供可见名称。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Label`。属性的准确类型以 [源码](./label.tsx) 为准。

## 交互约定

htmlFor 对应输入控件唯一 id；同一页面多个实例使用 useId。不要只用 placeholder 代替标签。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets label` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 专属样式见 [styles.css](./styles.css)。
