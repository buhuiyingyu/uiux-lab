# 输入框

带原生输入语义的单行文本控件。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Input`。属性的准确类型以 [源码](./input.tsx) 为准。

## 交互约定

`size="lg"`、`size="default"`（默认）、`size="sm"` 分别为大、中、小尺寸，默认高度为 40、32、28px；主题内与按钮共用 `--control-default`（标准控件高度）作为中号高度，大号 +8px，小号 -4px。数字 `size` 仍作为原生输入宽度属性传递。

配合 Label 与唯一 id 使用；错误通过 aria-invalid 和 aria-describedby 关联说明。校验和异步保存由调用方负责。

聚焦仅改变原边框颜色，使用当前主题的 `--ring`，底色保持原样，不显示 ring 外圈；错误输入聚焦保留错误色边框，同样不显示外圈。实际交互、固定聚焦示例、配置台与导出样式保持一致。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets input` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
