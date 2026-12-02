# 卡片

可组合标题、描述、内容、底部操作的内容容器。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Card`、`CardHeader`、`CardFooter`、`CardTitle`、`CardAction`、`CardDescription`、`CardContent`。属性的准确类型以 [源码](./card.tsx) 为准。

## 交互约定

Card 本身不承担点击行为；需要操作时使用 Button 或链接。普通卡片默认无阴影。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets card` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
