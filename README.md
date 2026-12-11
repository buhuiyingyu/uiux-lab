# UIUX Design Studio

供产品制作交互 Demo、供前端复用组件的设计系统工作台。React 19 + TypeScript + Vite + Tailwind 4 + shadcn Base UI / Nova。组件库当前版本为 0.1.0。

## 启动与检查

使用 .node-version 指定的 Node 22.22.0 和 package.json 指定的 pnpm 11.25.0。

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm test
pnpm format:check
pnpm build
```

首页：`http://localhost:5173/uiux-lab/`。
工作台：`http://localhost:5173/uiux-lab/#/components/button`。
`/` 是视觉首页，切换方案后加载对应的独立 HTML；`/components` 进入按钮工作台；`/specifications` 是规范页；未知路径展示 404。路由使用 Hash 模式，可直接刷新子页面。

首页展示平台默认、自然青绿、极简黑白三套方案，提供配色、字体、尺寸及组件示例。点击“修改配置”，选择字体方案，调整标题、正文、控件、辅助和小字字号，以及行高、字重；配色可通过取色器或 6 位 HEX 输入修改。色板、字体样张、参数文字和组件同步更新，JSON、CSS 与 HTML 下载包含当前调整。首页与工作台共用配置，各方案保留自己的配色，字体与字号三套共用，点击“保存方案”后刷新可恢复。

「状态颜色」中的 `Active 选中背景`（`--active`）用于下拉选中项与菜单选中项，默认跟随品牌浅色；独立修改后也同步配置台导航及下拉选中背景。悬停色与按钮按下色保持各自配置，旧方案导入自动补齐该参数。

首页可下载当前 JSON 配置（可导回工作台）、CSS 主题（搭配组件源码使用）及离线 HTML；“独立打开”也包含当前调整。底层模板位于 `public/visual-previews/{muse,forest,mono}.html`，这些磁盘文件仍是内置基线，首页加载后应用当前配置。字体和尺寸三套共用，不嵌入外部字体文件。

修改内置方案或预览模板后运行 `pnpm previews:build`，从工作台同一份配置重新生成 HTML；构建会自动生成，`pnpm previews:check` 检查文件是否与配置一致。不要直接编辑生成的 HTML。

HTML 预览随内容与窗口宽度自动调整高度，首页由主内容区统一滚动。可在首页加载后执行 `scripts/home.browser-check.js` 中的函数，检查配色、参考链接与嵌套滚动回归。

## 目录与职责

| 目录                          | 职责                                                                     |
| ----------------------------- | ------------------------------------------------------------------------ |
| src/app                       | 启动、路由、配置台主题 Provider                                          |
| src/studio                    | 工作台导航、画布、参数面板、导入导出及本地编辑状态                       |
| src/design-system/foundations | 全局参数、配置校验与继承、内置方案、主题容器与快照协议                   |
| src/design-system/components  | 每个组件独立目录，包含正式实现、示例、说明、元数据及按需存在的样式与参数 |
| src/design-system/examples    | 演示反馈和预览布局，正式页面不依赖                                       |
| src/design-system/hooks       | 基础组件内部使用的 Hook                                                  |
| src/pages                     | 首页、工作台、规范和错误等路由页面                                       |
| src/styles                    | 配置台自身皮肤与样式入口                                                 |
| src/lib                       | 配置台主题上下文与通用工具                                               |
| references                    | 已提取的原始规范数据及来源                                               |
| themes                        | 产品与前端共享的主题快照                                                 |
| registry                      | 从组件 meta.json 生成的机器可读索引                                      |
| skills/use-uiux               | 查找与使用组件的 skill                                                   |
| scripts                       | 资产索引、依赖清单、规范提取和回归检查                                   |

基础控件和组合组件都只有一份正式实现。菜单中的“按钮 & 输入框”是展示分组；对应两个独立资产。CardList 和 AgentInput 通过 Props 传数据和事件。页面 Demo 直接使用正式组件，不依赖工作台 Provider。

「文件列表」入口为 `/components/file-list`，以无外边框的表格展示文件图标、名称与描述、来源、创建者和操作。`FileList` 按更新时间倒序排列，支持每页 20 条分页及加载／空／失败状态；示例提供预览抽屉、下载、重命名、编辑描述和删除确认，使用本地演示数据。接入方式见 [文件列表](src/design-system/components/file-list/README.md)。

## 工作台使用

左侧选择组件，右侧修改颜色、字体、尺寸、间距等参数，即时作用于当前画布及浮层；375px 模式检查窄容器布局。顶部可以切换平台默认、自然青绿和极简黑白方案。

预览栏的“下载 JSON / CSS / HTML”仅导出当前组件，文件名包含方案与组件标识。JSON 是组件参数摘录（含依赖的公共参数，不用于整套方案导入）；CSS 包含当前参数、组件及依赖样式，搭配组件源码和 Tailwind 使用；HTML 内嵌组件代码、React 运行时与样式，包含当前调整，可离线打开并操作弹窗、抽屉、Tab、表单等组件；示例图片仍使用原外部地址。单个组件和顶部“导出全部组件 HTML”均支持交互。在“参数映射”页签下也可下载。

桌面端视觉参数面板以悬浮卡片呈现，宽度保持 300px，四周留出 12px 间距并保留布局占位。面板与主内容独立滚动，标题和搜索框固定在面板顶部。标题栏右侧的减号按钮用于收起面板，收起后释放占位，并在页面右下角显示圆形参数按钮以重新展开；切换后键盘焦点跟随对应按钮。窄屏继续通过抽屉调整参数。

颜色按方案分别保留，非颜色参数全局共用。组件覆盖值设为 null 表示继承；恢复操作回到当前方案基线。配置台明暗主题与预览视觉方案分别维护。

“保存方案”显式写入浏览器 uiux-workbench-v1；未保存修改仅在应用会话内保留。读取兼容旧 uiux-design-config-v1；原存储无效时回退默认而不自动覆盖。原版本 43 项参数的导入继续补全新增参数。重置恢复当前配色与共用参数，保留其他方案配色。

导入在修改状态前校验格式、参数范围和步长，支持原参数 JSON 和新主题快照。导出菜单提供参数 JSON、主题快照与 CSS。CSS 只包含主题变量与组件视觉映射，仍需组件源码和 Tailwind。

## 产品与前端使用

1. 产品在工作台确认视觉，导出主题快照并保存在 themes；快照记录组件库版本。
2. 产品通过 skill 选择组件并组合 Demo，模拟数据只放在 Demo 中。
3. 前端使用同一组件版本与主题快照，将数据和事件接到真实接口。

详见 [组件库接入](src/design-system/README.md) 和 [主题快照](themes/README.md)。

## Skill 与资产获取

[use-uiux](skills/use-uiux/SKILL.md) 随仓库分发，本次未安装到全局技能目录。在支持技能的工具中引用该技能文件；如果单独安装，提供源码仓库路径或设置 UIUX_ROOT。组件源码必须可读，仅打开展示网站不足以获取资产。

```sh
pnpm registry:build
pnpm registry:check
pnpm assets button input dialog table --theme themes/platform-default.json
```

索引从每个组件的 meta.json 生成，校验真实导入依赖及运行时边界。assets 命令输出依赖闭包、源码、样式、示例、说明及主题版本；不自动覆盖其他工程文件。迁移部分资产时使用具体入口，完整仓库可使用 design-system/index.ts。

## 新增与维护组件

在 src/design-system/components 下创建组件目录，添加源码、meta.json、README.md 和可运行 examples.tsx。专属 styles.css 和 tokens.ts 按需添加，参数由 foundations/tokens.ts 聚合；纯函数与配置处理在 foundations/config.ts。

正式实现不能导入 studio、页面或模拟数据。新组件在 design-system/index.ts 导出，运行 registry:build 更新索引。需要工作台菜单时，在 studio/catalog.ts 添加展示项，在 studio/preview/previews.tsx 注册示例。

新增样式接入 design-system/styles.css 与 foundations/style-bindings.ts，保证浏览器与 CSS 导出一致。shadcn CLI 的输出目录已设为组件根；新增生成文件需要整理到对应组件文件夹、修正引用后再注册，不能覆盖现有定制组件。

## 规范与配色来源

用户于 2026-12-02 确认 E:/uiux-visual-system.html 为平台颜色配置；references/visual-system.json 保存 93 个原始变量、21 个章节和 204 条参考规则及来源 SHA-256。主色为 #4953F8。详见规则.md。

原文业务规则、字体、布局、脚本和路径不自动作为当前工程指令。默认控件高度 32px，元素间距 6px，模块间距 16px。平台默认内部方案 ID 保留 muse 兼容旧配置；默认值变化不会覆盖已保存自定义方案。

全局颜色、字体、间距在 foundations 中定义，组件专属参数和视觉映射就近维护。配置台皮肤在 src/styles/studio-theme.css；Tab 无投影是 foundations/common.css 的共用规则。

重新提取需显式提供文件路径，脚本只解析白名单字面量，不运行参考 HTML 脚本。提取后复核参数、主题快照、组件库版本与测试。

```sh
node scripts/extract-reference.mjs "C:/path/to/uiux-visual-system.html"
```

## 构建部署

.github/workflows/deploy-pages.yml 在推送 main 或手动触发时执行安装、Lint、测试、格式检查、索引检查与构建，通过后部署 GitHub Pages。Vite base 为 /uiux-lab/，构建产物在 dist。当前网站地址：https://buhuiyingyu.github.io/uiux-lab/ 。提交到本地不代表已发布；需要推送才触发部署。

可用 pnpm preview 本地检查生产构建。开发和发布都不依赖业务后端；组件库目前通过源码仓库交付，未发布 npm 包或远程组件 API。环境变量示例见 .env.example，VITE_APP_TITLE 控制配置台标题。

## 复用验收

`pnpm test:consumer` 从资产依赖闭包复制到被 Git 忽略的 .tmp/consumer，独立构建并做严格类型检查，禁止退回原工程源码。CI 同样执行。样例包含两个主题、多个输入实例、卡片和浮层。
