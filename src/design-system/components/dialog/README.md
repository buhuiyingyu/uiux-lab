# 弹窗

用于短任务、确认和聚焦表单的模态对话框。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Dialog`、`DialogClose`、`DialogContent`、`DialogDescription`、`DialogFooter`、`DialogHeader`、`DialogOverlay`、`DialogPortal`、`DialogTitle`、`DialogTrigger`。属性的准确类型以 [源码](./dialog.tsx) 为准。

## 交互约定

使用 DialogTitle 和 DialogDescription 提供名称与说明。保持 Base UI 的焦点限制、Escape/遮罩关闭和触发器焦点恢复。ThemeScope 自动为浮层提供主题，portalContainer 可显式覆盖。提交失败保留输入，由调用方管理 pending 与错误。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets dialog` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
