# 技能卡片

用于技能、工具和能力入口展示。`SkillCard` 渲染单张卡片；`SkillCardList` 提供响应式网格，直接展示传入的全部技能。

## 使用

在应用入口加载 `src/design-system/styles.css`，放在 `ThemeScope` 内使用。

```tsx
<SkillCardList
  items={[
    {
      id: 'blog',
      title: '文章创作',
      description: '根据主题与品牌信息生成文章。',
      category: '内容创作',
    },
  ]}
  onSelect={(item) => openDetails(item.id)}
/>
```

`items` 使用稳定且唯一的 `id`，支持 `title`、`description`、`category`、装饰性 `icon`、`tone` 和 `disabled`。点击整卡或更多菜单中的「查看详情」均调用 `onSelect`，可在业务中打开详情或跳转地址。图标插槽不应放置交互控件。

右下角默认常显纯「…」图标，不显示背景、边框或阴影；保留 24px 点击区域，距边缘 8px。悬停、聚焦和菜单展开时仅改变图标颜色。菜单与整卡按钮为同级元素，打开菜单不会触发详情；支持键盘操作、Esc 和点击外部关闭。禁用卡片同时禁用两个入口。

列表状态与图片卡片复用 `ListFeedback` 及其样式：

- 空数组且 `loading=false`：展示空状态，可通过 `emptyAction` 提供操作；示例提供「查看示例卡片」。
- 空数组且 `loading=true`：仅显示旋转图标和「正在加载列表…」，不显示骨架屏。
- 已有数据且 `loading=true`：保留所有卡片及交互，底部显示旋转图标和「正在加载更多…」。
- 已有数据且 `loading=false`：`hasMore=true`（默认）显示「加载更多数据」，`hasMore=false` 显示「没有更多数据」，两侧短分隔线与图片卡片一致。

数据请求由调用方处理，组件只根据 `items`、`loading`、`hasMore` 展示状态。预览顶部复用 `ListStateControls`，提供默认、空状态、列表加载、加载更多、没有更多数据五种状态。示例使用现有弹窗展示完整简介并恢复键盘焦点。

布局按容器宽度显示 4 / 3 / 2 / 1 列，末行左对齐。同一行等高、底部对齐，简介最多两行，长标题允许换行。支持 Tab 聚焦、Enter / 空格打开详情，禁用卡片不可激活。

复用 `card-padding`、`card-radius`、`card-shadow`、`space-6` 及全局文字和颜色参数；圆角默认继承全局 6px。焦点通过背景变化提示，不增加外圈。`tone` 的彩色图标仅作装饰，分类始终有文字说明。

卡片悬停时保留配置的 `card-shadow`，不清除或替换阴影；选择无阴影时悬停也不增加阴影。

工作台菜单、静态导出与正式组件使用同一实现。示例数据、详情弹窗和状态切换位于 [examples.tsx](./examples.tsx)。通过 `pnpm assets skill-card` 获取资产及依赖清单。
