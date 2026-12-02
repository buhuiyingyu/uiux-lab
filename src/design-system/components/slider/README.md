# 滑块

用于有上下限与步长的数字调节。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Slider`。属性的准确类型以 [源码](./slider.tsx) 为准。

## 交互约定

value 使用数组，onValueChange 可能返回数字或数组，参照源码签名。提供 aria-label，保持键盘调节能力。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets slider` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 样式由组件源码中的 Tailwind 类与公共主题提供。
