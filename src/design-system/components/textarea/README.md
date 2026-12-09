# 多行输入

支持多行文本、禁用和原生长度限制。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Textarea`。属性的准确类型以 [源码](./textarea.tsx) 为准。

## 交互约定

Enter 默认换行，不擅自绑定为提交；通过 maxLength 限制长度。独立使用时保留输入框边界，智能体组合样式只在 AgentInput 内生效。

独立多行输入框聚焦时保持原底色，仅将边框改为主题 `--ring` 颜色，不显示外圈；错误状态保留错误色边框。实际交互、固定聚焦示例、配置台及导出样式一致。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets textarea` 可获取含传递依赖的文件清单。

本组件沿用全局参数或所依赖基础控件的参数。 样式由组件源码中的 Tailwind 类与公共主题提供。
