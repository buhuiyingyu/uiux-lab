# 项目管理 Demo

访问 `/uiux-lab/#/demos/project-management`。页面使用平台默认主题快照，并与工作台共用正式 Button、Input、Dialog、Table、Badge 等组件。

- `page.tsx`：页面主体，仅接收 projects 和异步 onCreate；不依赖 mock、工作台状态或 localStorage。
- `types.ts`：项目数据与创建输入类型。
- `demo.tsx`：组合主题、页面状态和模拟创建逻辑。
- `mock.ts`：模拟数据、350ms 延迟与同名项目错误。刷新后恢复示例数据，不发送业务网络请求。

产品可验证搜索、日期排序、空状态、创建成功、同名失败、纯空白校验、取消及键盘关闭。创建中禁止重复提交；失败保留输入并显示错误；成功更新列表与统计。

前端接入时保留 page.tsx 和 types.ts，用真实查询结果传入 projects，用调用接口并更新列表的异步函数作为 onCreate。Promise resolve 表示成功，reject 表示失败；权限、后端校验与刷新策略由业务页面负责。不要将 mock.ts 带入正式接口层。
