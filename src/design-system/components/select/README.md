# 选择器

单选下拉框，支持分组、占位和禁用。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Select`、`SelectContent`、`SelectGroup`、`SelectItem`、`SelectLabel`、`SelectScrollDownButton`、`SelectScrollUpButton`、`SelectSeparator`、`SelectTrigger`、`SelectValue`。属性的准确类型以 [源码](./select.tsx) 为准。

## 交互约定

`SelectTrigger` 使用 `size="lg"`、`size="default"`（默认）、`size="sm"` 分别表示大、中、小尺寸，默认高度为 40、32、28px。与按钮、输入框共用 `--control-default`（标准控件高度）：中号使用该高度，大号 +8px，小号 -4px；未设置主题变量时按中号 32px 回退。

下拉浮层统一四周 4px 留白、选项间距 4px、选项上下内边距 4px。悬停使用 `accent` 背景，选中使用全局 `active` 背景，文字均使用 `accent-foreground`；选中项保留勾选标记，分组沿用同一间距。

配合 items/value/onValueChange 使用，处理清空时的 null 值；提供可访问名称。浮层在 ThemeScope 中继承当前主题。

单选和多选触发框聚焦时保持原底色，仅将边框改为主题 `--ring` 颜色，不显示外圈；错误状态保留错误色边框。实际交互、固定聚焦示例、配置台及导出样式一致。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets select` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 样式由组件源码中的 Tailwind 类与公共主题提供。
