# UIUX Design Studio

React 19 + Vite + TypeScript + Tailwind CSS 4 + shadcn/ui 设计系统配置台，使用 pnpm。交互沿用 shadcn/ui（Base UI / Nova），通过 CSS 变量调整视觉。

## 启动

使用 Node.js 22.22（见 `.node-version`）和 pnpm 11.25.0（见 `packageManager`）。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的本地地址。`/` 与 `/components` 自动进入按钮组；`/components/:componentId` 为组件工作台，`/specifications` 为规范文档，`/overview` 保留工程概览。

## 配置台使用

1. 左侧直接选择按钮组、左侧菜单、按钮 & 输入框、弹窗、抽屉、卡片列表、智能体输入框或 Table。中间只显示当前组件。
2. 顶部切换平台默认、自然青绿、极简黑白视觉方案。配色按方案分别保留；圆角、字体、字号、间距、控件尺寸、阴影和动效等非配色参数全局共用，在任意方案修改后均同步生效，切换方案不会改变。桌面右侧固定参数面板，独立滚动；窄屏点击「视觉参数」打开配置抽屉。颜色与尺寸即时更新，375px 模式用于检查容器重排。
3. 参数旁标注基础 / 语义 / 组件层级，以及继承或修改状态。组件默认继承全局值；单独覆盖后点击恢复按钮可重新继承。
4. 「保存方案」将各方案配色、全局共用参数及当前选项写入浏览器 `uiux-workbench-v1`，刷新可恢复。重置恢复当前方案配色和全局共用参数，保留其他方案配色。首次读取兼容旧版 `uiux-design-config-v1`，旧配色进入平台默认，非配色参数同步所有方案。未保存的草稿仅在当前应用会话保留。
5. 导出当前视觉方案的 JSON 用于备份和再次导入；导入前先校验版本、参数名、类型、范围及步长，不通过时保持原配置。导入的配色应用于当前方案，非配色参数同步所有方案。旧版 43 项参数导入时自动补全新增组件参数。
6. 导出 CSS 包含变量与视觉映射。消费方仍需 Tailwind 和本项目对应的 shadcn 组件，并将 `ds-preview` 类放在主题容器与浮层容器上；主题文件不包含交互逻辑。

读取旧版多方案数据时，以最后保存时选中的方案作为非配色参数的统一来源，各方案配色保留。点击保存前不会改写原存储。

预览方案与配置台浅色 / 深色主题互相独立。预览以参考文档的浅色方案为默认，可编辑其颜色；本期没有独立的预览深色方案。Geist 选项只调整字体栈，未嵌入字体文件，本机没有字体时使用系统回退。

## 规范与参数来源

用户于 2026-12-02 明确确认：`E:/uiux-visual-system.html` 是其平台的颜色配置，后续平台配色以其中 `visual-tokens` 的颜色值为依据。已核对文件 SHA-256 与项目内 `reference.json` 一致，38 项颜色值（含遮罩）全部一致。这一确认仅针对颜色，不将文档中的其他内容自动视为项目指令；长期约定见 `规则.md`。

「平台默认」以这份平台配色为默认值来源；自然青绿、极简黑白为其他预设，配置台自身明暗主题也独立维护，均不替代平台颜色配置。新工作台默认选择「平台默认」，配置台浅色主题使用同一份平台颜色。已有方案选择与自定义参数继续恢复；需要切回时选择「平台默认」，需要恢复原始色值时使用重置。内部方案 ID 保留 `muse`，兼容已有存储。

- `src/design-system/reference.json`：从参考 HTML 解析得到的 93 个原始变量、21 个详细章节、204 条规则，含来源文件名与 SHA-256。只保留规范数据，不运行外部 HTML 脚本。
- `src/styles/configurable/tokens.ts`：50 项可编辑参数的类型、默认值、范围、继承关系、原始来源，以及 JSON 校验、CSS 导出逻辑。面板显示通用参数与当前组件专属参数。
- `src/styles/configurable/presets.ts`：三套视觉方案及持久化结构。
- `src/styles/configurable/preview.css`：作用于 `.ds-preview` 的组件样式映射，预览与导出共用。
- `src/design-system/catalog.ts`：组件目录、说明、图标及对应参数。
- `src/design-system/provider.tsx`：当前配置、显式保存、读取失败回退；不自动覆盖无效的旧存储。
- `src/design-system/component-preview.tsx`：预览画布与专用 Portal 根；`previews.tsx` 为八类真实组件示例。`DialogContent` 与 `SheetContent` 透传 Base UI 的 `container` 参数，保持预览主题与原生焦点管理。

表格支持本地筛选、日期排序和空状态；智能体输入框由原生 Textarea、Button 组合，支持快捷提示与提交回显，未连接模型。示例业务数据不持久化。

原始文档的 Muse 业务规则、固定浅色和文件路径仅作为参考原文展示，不作为当前工程指令。当前组件采用 Base UI / Nova，默认控件高度为 32px，元素间距为 6px，模块间距为 16px；已保存的自定义参数仍可恢复。可调范围覆盖颜色、排版、空间、组件尺寸、阴影、动效；其余变量保留为参考，不代表全部已有配置控件。

需要重新提取时，显式提供参考路径：

```sh
node scripts/extract-reference.mjs "C:/path/to/uiux-visual-system.html"
pnpm format
pnpm test
```

脚本只解析白名单字面量，源格式变化时拒绝不认识的表达式。重新提取可能改变默认值，需同步检查参数元数据和测试。

新增参数时，在 `src/styles/configurable/tokens.ts` 定义元数据，并在同目录的 `preview.css` 或预览组件中绑定到真实元素；同时覆盖导入校验与必要测试。

## 常用命令

| 命令                | 用途                                            |
| ------------------- | ----------------------------------------------- |
| `pnpm dev`          | 开发服务与热更新                                |
| `pnpm build`        | TypeScript 检查并构建到 `dist/`                 |
| `pnpm preview`      | 本地预览生产构建                                |
| `pnpm typecheck`    | 严格类型检查                                    |
| `pnpm lint`         | ESLint 检查，告警视为失败                       |
| `pnpm format`       | Prettier 格式化                                 |
| `pnpm format:check` | 检查格式                                        |
| `pnpm test`         | Node 内置测试：主题、参数校验、继承与导出一致性 |

## 目录

```text
src/
  app/                  应用入口、路由、全局 Provider
  components/
    layout/             响应式应用布局与导航
    ui/                 shadcn/ui 组件源码
  lib/                  cn 工具与主题上下文
  design-system/        原始规范数据、配置状态、编辑器与预览组件
  pages/                工作台、规范文档、组件示例、404、异常页
  styles/
    globals.css         唯一样式入口，只负责引入各层样式
    common/             公共基础样式，不作为面板参数
      base.css          页面基础、键盘焦点、减少动效规则
      components.css    全局组件约定，例如 Tab 无投影
      tailwind.css      Tailwind 语义类与 CSS 变量的映射
    configurable/       可修改的视觉默认值、参数与映射
      theme.css         配置台浅色 / 深色主题默认值
      tokens.ts         预览参数默认值、范围、继承、校验与导出
      presets.ts        视觉方案配色及保存数据结构
      preview.css        参数到预览组件的样式映射
  main.tsx              React 挂载入口
scripts/theme.test.mjs  无额外测试框架的主题回归检查
```

## 添加页面

在 `src/pages/` 创建并默认导出页面组件，在 `src/app/router.tsx` 的 `children` 中添加路由：

```tsx
{
  path: 'settings',
  lazy: async () => ({ Component: (await import('@/pages/settings')).default }),
}
```

新增确认的组件时，在 `src/design-system/catalog.ts` 末尾追加目录项，并在 `src/design-system/previews.tsx` 的 `previews` 中注册示例。导航和 `/components/:componentId` 路由自动接入。页面按路由懒加载，未知路径显示 404，渲染或加载异常进入错误页。

页面独有的组件和逻辑就近维护；真正跨页面复用时再提取。业务增长后按需增加 `features/`。

## 添加基础组件

```sh
pnpm dlx shadcn@latest add checkbox
```

配置位于 `components.json`，采用 `base-nova`（Base UI / Nova），组件源码放入 `src/components/ui/`。已引入 Button、ButtonGroup、Sidebar、Card、Input、Textarea、Label、Dialog、Sheet、Table、Select、Slider、Tabs、Accordion、Badge、DropdownMenu 及其依赖组件；组件组合使用 `render`，链接按钮额外设置 `nativeButton={false}`。

基础组件保持通用，业务逻辑放在页面或业务组件中。图标统一使用 `@tabler/icons-react`。

## 主题与样式

- **公共规则**放在 `src/styles/common/`：不随方案、参数编辑或 JSON 导入改变。例如 Tab 全局无投影，统一在 `components.css` 维护，保留键盘焦点轮廓，不提供 Tab 阴影参数。组件结构、交互、状态类仍在 `src/components/ui/` 维护。
- **可配置样式**放在 `src/styles/configurable/`：修改 `theme.css` 的 `:root` 和 `.dark` 调整配置台主题；修改 `tokens.ts` 的默认值、范围、继承关系调整预览参数；方案配色在 `presets.ts` 维护。只有 `tokens.ts` 中注册的参数会出现在面板中，`theme.css` 是开发时配置。
- `preview.css` 将参数绑定到 `.ds-preview` 内的组件，保留预览所需布局；不要在其中重复定义全局公共规则。卡片、弹窗等已有阴影参数继续可调，Tab 无投影不受它们影响。
- `globals.css` 统一加载公共与可配置 CSS，页面无需各自导入。导出的预览 CSS 只包含预览变量与映射；接入其他工程时，仍需本项目对应组件与 `common/components.css` 公共组件规则。
- 修改默认值不会覆盖浏览器已保存的自定义参数；需要应用新默认值时，在配置台执行重置并保存。
- 使用 `bg-background`、`text-foreground`、`bg-primary` 等语义化类名。
- 顶部图标切换配置台浅色 / 深色，选择保存在 `localStorage` 的 `uiux-theme` 中；首次默认跟随系统。
- 跟随系统时响应系统主题变化，存储不可用时仍可在当前会话切换。
- `index.html` 的首屏脚本避免主题闪烁；修改主题存储协议时同步更新并运行 `pnpm test`。
- 使用系统字体回退，无外部字体请求；支持键盘操作、弹窗焦点管理与减少动态效果设置。

## 环境变量

按需将 `.env.example` 复制为 `.env.local`，修改 `VITE_APP_TITLE` 配置浏览器标题。更改后重启开发服务。

`VITE_` 变量会进入浏览器构建产物，只存放公开配置。接入后端时再添加 API 地址与对应类型声明。当前没有后端请求、认证或业务数据持久化；设计参数在浏览器本地保存，组件页的创建流程仅用于交互演示。

## 构建部署

```sh
pnpm lint
pnpm test
pnpm format:check
pnpm build
```

### GitHub Pages 自动部署

网站地址：https://buhuiyingyu.github.io/uiux-lab/

`.github/workflows/deploy-pages.yml` 在每次推送到 `main` 时自动执行依赖安装、Lint、测试、格式检查和构建，通过后发布 `dist/`。也可在 GitHub Actions 的 **Deploy to GitHub Pages → Run workflow** 手动部署。提交到本地后还需执行 `git push` 才会触发更新；部署记录及失败原因见仓库 Actions 页面。

仓库 **Settings → Pages → Source** 必须设为 **GitHub Actions**。私有仓库需要支持 Pages 的 GitHub 套餐；配置工作流不会自动改变仓库可见性或升级套餐。部署使用内置 `GITHUB_TOKEN`，无需添加个人 Token。

Vite `base` 为 `/uiux-lab/`，路由采用 Hash 模式，例如 `/uiux-lab/#/components/dialog`。直接访问和刷新子页面均不需要服务器重写规则。改用其他仓库名或自定义域名时，需同步修改 `vite.config.ts` 的 `base`。

本地开发地址为 `http://localhost:5173/uiux-lab/`；`pnpm build` 后可用 `pnpm preview` 检查生产构建，默认地址为 `http://localhost:4173/uiux-lab/`。`pnpm preview` 不作为生产服务器。

## 手动验收

- 调整主色、圆角、高度后预览同步，配置台样式保持不变。
- 组件覆盖后不跟随全局，恢复继承后重新联动。
- 保存刷新恢复，导入无效文件保留当前方案，导出值与当前参数一致。
- 预览弹窗继承主题；规范搜索可找到原始规则。

- 首页与组件页导航、浏览器前进后退、直接刷新 `/uiux-lab/#/components/dialog`。
- 访问不存在的路径，确认 404 可返回首页。
- 浅色、深色、跟随系统切换，刷新后选择保留。
- 对话框自动聚焦、Tab 焦点限制、Escape 关闭并回到触发按钮。
- 必填名称、纯空格校验、有效提交反馈和取消行为。
- 375px 手机、768px 平板、1440px 桌面布局无横向溢出。

状态管理、服务端缓存、复杂表单、认证和国际化按具体业务引入。
