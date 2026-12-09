# 切换按钮组

采用 [shadcn/ui Base UI Toggle Group](https://ui.shadcn.com/docs/components/base/toggle-group) 的组件结构，主题样式只映射当前配色。加载 `src/design-system/styles.css` 并放在 `ThemeScope` 内使用。

默认单选，`multiple` 开启多选；`value` / `defaultValue` 使用字符串数组，`onValueChange` 接收当前选项。再次激活选中项可取消选择，方向键移动焦点，Space / Enter 切换状态，禁用项由 Base UI 处理，不手工设置 `aria-pressed` 或模拟点击逻辑。

`spacing={0}` 为连接式，保留官方边框合并、圆角、焦点顺序及横纵排列；默认间距为 2 个 Tailwind 间距单位。选中底色使用主色，未选中悬停与聚焦使用强调底色，边框保持原色。

导出 `ToggleGroup`、`ToggleGroupItem`。可运行用法见 [examples.tsx](./examples.tsx)，资源清单见 [meta.json](./meta.json)。
