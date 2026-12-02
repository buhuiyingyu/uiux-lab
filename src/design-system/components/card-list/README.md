# 卡片列表

数据驱动的卡片集合，支持单选、禁用项和空状态。

## 接入

在应用入口加载 `src/design-system/styles.css`，将页面放在 `ThemeScope` 内。主题使用已确认的快照。导出名称：`CardListItem`、`CardList`。属性的准确类型以 [源码](./card-list.tsx) 为准。

## 交互约定

items 使用稳定且唯一的 id。selectedId 与 onSelect 组成受控选择；组件不加载数据、不保存选择。容器宽度达到 560/900px 时使用两列/三列。

## 示例与依赖

[examples.tsx](./examples.tsx) 是可运行用法；其中的演示文案、数据和反馈属于示例，不进入正式组件。依赖清单及资源路径见 [meta.json](./meta.json)，执行 `pnpm assets card-list` 可获取含传递依赖的文件清单。

专属参数见 [tokens.ts](./tokens.ts)，继承全局颜色、字体和尺寸。 专属样式见 [styles.css](./styles.css)。
