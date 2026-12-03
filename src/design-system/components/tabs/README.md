# 页签

在同一上下文内切换内容区域。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`Tabs`、`TabsList`、`TabsTrigger`、`TabsContent`、`tabsListVariants`。属性的准确类型以 [源码](./tabs.tsx) 为准。

## 交互约定

TabsTrigger 的 value 与 TabsContent 对应，支持受控或 defaultValue 模式。方向键移动焦点，Home / End 跳转首尾，Enter / 空格确认选择；禁用项可聚焦但不可激活。`TabsList activateOnFocus` 可启用焦点跟随选择。焦点通过背景与文字下划线提示，不新增外圈或投影。支持 `orientation="vertical"`。

`TabsList` 的 `variant` 支持四种样式：`line`（下划线，指示线滑动）、`default`（分段，兼容原有用法）、`pill`（胶囊）、`browser`（横向浏览器页签）。Tab 内容可组合图标和数量，装饰图标使用 `aria-hidden`。长列表在容器内横向滚动。

浏览器样式使用灰色底栏、顶部圆角和底部反向圆角，选中页签与内容区相连。固定页签支持内容切换和横向滚动，不提供关闭或新增功能。普通 hover 不改变背景，胶囊选中不显示线框。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets tabs` 可获取含传递依赖的文件清单。

右侧参数支持未选中页签悬停文字色、页签高度、左右内边距、间距、分段圆角、指示线粗细和强调色。悬停文字色 `--tabs-hover-color` 默认 `#000000`，仅作用于未选中且可用的页签，不改变背景。其他参数默认继承全局控件高度、间距、圆角与品牌色；胶囊固定全圆角。旧方案缺少这些参数时自动补齐默认值。样式和参数随组件资产导出。
