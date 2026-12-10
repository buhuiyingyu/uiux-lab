# 分页

采用 [shadcn/ui Base Nova Pagination](https://ui.shadcn.com/docs/components/base/pagination) 官方组件，按项目约定使用相对路径导入 Button 和 Tabler 图标。保留官方组件结构、API 与样式。

通过 Pagination、PaginationContent、PaginationItem 组合 PaginationLink、PaginationPrevious、PaginationNext 和 PaginationEllipsis。PaginationLink 渲染链接，isActive 标记当前页；前后翻页通过 text 设置中文文案。

调用方提供 href 与切页逻辑。对于本地分页，应阻止默认导航；边界页设置 aria-disabled、tabIndex 和禁用样式，并在事件处理器阻止无效切页。文件列表提供完整使用示例。
