# 按钮

基础操作，支持主要、次级、描边、透明、危险和禁用状态。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Button`、`buttonVariants`。属性的准确类型以 [源码](./button.tsx) 为准。

## 交互约定

表单提交明确指定 type="submit"；普通操作指定 type="button"。通过 disabled 阻止重复操作。链接使用 render 和 nativeButton={false}。

## 示例与依赖

尺寸使用 `size="lg"`（大）、`size="default"`（中，默认）、`size="sm"`（小）。主题内与输入框共用 `--control-default`（标准控件高度）作为中号高度，大按钮增加 8px，小按钮减少 4px；默认分别为 40px、32px、28px，并随标准控件高度联动。

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets button` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
