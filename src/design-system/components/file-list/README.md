# 文件列表

展示文件图标、名称、描述、来源、创建者和图标操作。表格无外边框，保留表头和行分隔线。复用现有表格、按钮、菜单、Tooltip、骨架屏及列表空状态，跟随 ThemeScope 的颜色、字号、圆角和间距。

```tsx
<FileList
  items={files}
  onPreview={(file) => openPreview(file.id)}
  onDownload={(file) => downloadFile(file.id)}
  loading={loading}
  error={error}
  onRetry={reload}
/>
```

`FileListItem` 必填 `id`（唯一且稳定）、`name`、`type`、`source`、`creator`、`updatedAt`。类型为 `document`、`report`、`spreadsheet`、`image` 或 `other`。时间传入包含时区的 ISO 8601，用于列表的默认倒序排列，列表中不显示时间；示例预览抽屉仍按浏览器本地时间展示，无效日期显示「—」并排在列表末尾。

可选 `description`、装饰性 `icon`、`downloadUnavailableReason`、`actions`。描述为空时只展示文件名。名称和描述单行省略，完整内容由预览入口提供。图标通过形状与辅助色区分类型，同时提供类型文字给读屏软件。

操作常驻预览、下载、更多三个图标。未提供 `onDownload` 或指定 `downloadUnavailableReason` 时禁用下载，并通过悬停或键盘聚焦提示原因。更多菜单内置查看详情；`actions` 提供 `id`、`label`、`onSelect` 和可选 `icon`、`disabled`、`destructive`，危险操作自动排在菜单底部。调用方负责确认删除及处理业务操作。名称为普通文本，整行悬停时名称高亮；预览通过操作按钮打开，不给名称或整行绑定点击。

组件展示传入的完整 `items`，按更新时间倒序，每页 20 条。使用 shadcn Base Nova Pagination 显示页码与前后翻页，多页时折叠中间页码；边界翻页入口禁用。数据删除导致页数减少时自动使用有效页码。不修改传入数组。列表不提供排序切换、搜索与筛选控件；调用方可自行处理数据筛选。这里不是服务端分页接口，大规模数据需由调用方另行接入分页契约。

`loading` 优先展示骨架屏，`error` 展示错误与可选重试入口；这两种状态隐藏旧列表操作与分页。空数组展示暂无文件。加载与错误具有辅助技术提示；分页通过 aria-current 标识当前页，右对齐显示，不展示文件总数与当前范围文案。

桌面为名称、来源、创建者和操作四列；列表容器小于 720px 时改为纵向信息布局，保留这些信息和操作。每行默认 68px，至少容纳两行文字，并跟随更大的表格行高。复用全局字体、配色、控件及间距参数，不新增配置参数。

工作台入口 `/components/file-list`，示例包含 24 个文件、三种来源和四种文件类型，可验证分页、预览、重命名、编辑描述、下载、删除确认及状态切换。文档／报告下载 Markdown，表格下载 CSV；图片示例仅展示元信息，不提供虚构文件。修改仅存在于预览会话，未接入后端或持久化。静态 HTML 导出同样包含此列表。

应用入口加载 `src/design-system/styles.css`。通过 `pnpm assets file-list` 获取组件与依赖清单；正式组件不依赖工作台或演示数据。
