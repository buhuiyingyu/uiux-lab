# 按钮组

组合相关按钮，支持横向或纵向排列。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`ButtonGroup`、`ButtonGroupSeparator`、`ButtonGroupText`、`buttonGroupVariants`。属性的准确类型以 [源码](./button-group.tsx) 为准。

## 交互约定

选中状态由调用方管理，并设置 aria-pressed。时间筛选示例在 examples.tsx；连接式按钮使用 data-separated=false，独立间距使用 true 并配置 group-gap。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets button-group` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
