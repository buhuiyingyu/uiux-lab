# 徽标

呈现状态或简短分类。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Badge`、`badgeVariants`。属性的准确类型以 [源码](./badge.tsx) 为准。

## 交互约定

使用文字表达状态，避免只依赖颜色；Badge 不承担按钮或筛选交互。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets badge` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 样式由组件源码中的 Tailwind 类与公共主题提供。
