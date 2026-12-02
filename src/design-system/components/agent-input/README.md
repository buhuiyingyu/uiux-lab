# 智能体输入框

受控文本输入、快捷提示、字数限制和发送操作。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`AgentInputProps`、`AgentInput`。属性的准确类型以 [源码](./agent-input.tsx) 为准。

## 交互约定

value 与 onValueChange 管理输入；onSubmit 收到去除首尾空白的内容。空白、超长、disabled 或 busy 时不提交。Enter 换行，点击发送提交。调用方连接模型、设置 busy/error，并决定何时清空；失败时建议保留文本。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets agent-input` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
