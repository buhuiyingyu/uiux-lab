# 抽屉

沿用 Sheet 导出名称，支持四个方向展开的上下文面板。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Sheet`、`SheetTrigger`、`SheetClose`、`SheetContent`、`SheetHeader`、`SheetFooter`、`SheetTitle`、`SheetDescription`。属性的准确类型以 [源码](./drawer.tsx) 为准。

## 交互约定

侧边抽屉默认从右侧展开；使用 SheetTitle 与 SheetDescription。ThemeScope 自动继承主题。保存与取消由页面负责，关闭不应自动提交。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets drawer` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
