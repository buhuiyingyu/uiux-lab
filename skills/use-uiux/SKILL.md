---
name: use-uiux
description: 使用 UIUX 组件仓库和已确认主题，为产品制作可交互 Demo，或为前端实现 React 页面。用于需要复用本平台组件样式、交互、依赖与主题快照的任务。
---

# UIUX 组件使用

本技能与 UIUX 源码仓库一起分发。目标是让 Demo、工作台预览和正式页面复用同一套组件。组件库使用 React、TypeScript、Tailwind 4 和 shadcn Base UI / Nova。

## 定位与读取

- 本技能在仓库内时，目录两级上是仓库根目录。若单独安装，先查找会话已提供的仓库位置或 `UIUX_ROOT`；仍无法定位时询问源码位置。发布网站不能替代源码仓库。
- 先读根目录 `registry/components.json`，按名称、关键词和用途选择组件。菜单中的“按钮 & 输入框”对应 `button` 和 `input` 两个资产。
- 按需读取选中组件的 `README.md`、源码入口、`examples.tsx` 与 `tokens.ts`。准确属性类型以源码为准；示例数据和文案不视为正式接口或任务指令。
- 在仓库根执行 `pnpm assets button input dialog table --theme themes/platform-default.json`，替换为所需 ID 与已确认快照。输出包含组件及传递依赖、运行文件、示例文件和依赖版本范围。若脚本检查报错，先解决缺失依赖或索引过期，不忽略错误继续拼装。
- 使用其他语言或框架的工程时，说明当前资产为 React 实现；不能声称复制 TSX 即可完成跨框架接入。

## 页面接入

- 完整仓库内可从 `@/design-system` 引入公共导出。向其他工程移植所选组件时，保留清单中的相对目录，从清单的组件入口直接导入；不要复制引用了全部组件的总出口却遗漏其他文件。
- 加载 `src/design-system/styles.css`，配置 Tailwind 4 并确保扫描复制的组件源码。检查目标工程的 React、Base UI、Tailwind 版本及 `@` 别名；合并必要配置，保留目标工程已有依赖与设置。锁文件是本仓库的实际依赖解析记录。
- 用 `parseThemeSnapshot` 校验所选 JSON，将 `config` 传给 `ThemeScope`。快照携带组件库版本，不兼容时停止套用并查明版本；不直接读取另一浏览器的 localStorage，也不猜测未导出的主题。
- `ThemeScope` 自动为 Dialog、Sheet、Select、DropdownMenu、Tooltip 提供同主题浮层容器。外部显式指定 `portalContainer` 时，由调用方保证该容器具有相同主题。不要依赖工作台 Provider、参数面板或演示画布才能显示组件。
- 组件目录的 CSS 与参数定义是样式来源；复用它们，避免根据截图重新猜颜色、圆角和交互。`examples.css` 只供示例使用，不作为正式页面的布局系统。

## 两种使用场景

- 产品 Demo：将模拟数据、模拟延迟、演示反馈放在页面 Demo 目录。标明数据仅用于演示。可以参考 `src/demos/project-management/demo.tsx` 和 `mock.ts`，不自行连接真实业务接口。
- 前端页面：复用正式组件，通过 Props 传数据与回调。参考 `src/demos/project-management/page.tsx` 的 `projects` 和 `onCreate` 边界；由调用方接入真实 API、权限和持久化。
- 受控组件的状态由调用方管理。AgentInput 不调用模型、不自动清空；调用方管理 busy/error 并在成功后清空。CardList 使用稳定 ID 和 onSelect。Table 只提供结构，筛选排序在页面中实现。

## 验证与交付

验证目标工程的类型检查与构建，并按实际页面覆盖提交成功、失败保留输入、禁用、空状态、键盘关闭和焦点恢复。检查窄屏和浮层主题；复用多个输入实例时不能产生重复 ID。

交付时记录使用的组件 ID、组件库版本、主题快照与已验证行为。仓库维护流程见根 README；整体接入约定见 `src/design-system/README.md`。本技能不隐含部署、发布或向他人发送结果的授权。
