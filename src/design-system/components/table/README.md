# 表格

提供表头、行、单元格等语义化表格结构。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Table`、`TableHeader`、`TableBody`、`TableFooter`、`TableHead`、`TableRow`、`TableCell`、`TableCaption`。属性的准确类型以 [源码](./table.tsx) 为准。

## 交互约定

筛选、排序和分页属于调用方，示例展示本地筛选与日期排序。排序列设置 aria-sort。空状态使用 colSpan。窄屏允许表格容器内部滚动。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets table` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
