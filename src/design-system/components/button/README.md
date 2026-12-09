# 按钮

基础操作，支持主要、次要、中性、透明、危险和链接按钮，以及禁用状态。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Button`、`buttonVariants`。属性的准确类型以 [源码](./button.tsx) 为准。

## 交互约定

表单提交明确指定 type="submit"；普通操作指定 type="button"。通过 disabled 阻止重复操作。链接使用 render 和 nativeButton={false}。

次要按钮（`variant="outline"`）悬停、聚焦和按下时保持原底色，仅改变边框与文字颜色：悬停及聚焦使用主题悬停主色，按下使用主题按下主色。尺寸、位置和边框宽度不变，不增加聚焦外圈；禁用及加载中不响应这些交互。

在 `ButtonGroup` 内采用按钮组原生的边框合并规则，交互时边框保持原色，使用强调底色和文字色反馈，避免连接处缺边。分段选中操作使用 `ToggleGroup`。

中性和透明按钮（`secondary`、`ghost`）在预览、配置台及导出组件中共用交互配色：悬停与键盘聚焦底色使用 `--accent`，按下底色为 `--accent` 混入 6% 的 `--primary`；这些状态的文字均使用 `--accent-foreground`，随所在主题变化。禁用按钮不响应这些交互配色。

## 示例与依赖

尺寸使用 `size="lg"`（大）、`size="default"`（中，默认）、`size="sm"`（小）。主题内与输入框共用 `--control-default`（标准控件高度）作为中号高度，大按钮增加 8px，小按钮减少 4px；默认分别为 40px、32px、28px，并随标准控件高度联动。

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets button` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
