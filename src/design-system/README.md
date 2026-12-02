# UIUX 组件资产库

版本由 `version.ts` 维护。正式组件与基础视觉位于本目录，运行时代码不能依赖工作台 `studio`、页面、模拟数据或配置编辑 Provider。开发时使用 `pnpm registry:check` 检查文件和依赖完整性。

## 在当前仓库中使用

```tsx
import { ThemeScope, Button, parseThemeSnapshot } from '@/design-system'
import snapshot from '../../themes/platform-default.json'

const theme = parseThemeSnapshot(snapshot)

export function ExamplePage() {
  return (
    <ThemeScope config={theme.config}>
      <Button type="button">保存</Button>
    </ThemeScope>
  )
}
```

JSON 相对路径按页面位置调整。应用入口只加载一次 `src/design-system/styles.css`；工作台已通过 `globals.css` 加载。公共出口只包含正式组件与主题 API，不包含演示或工作台代码。

## 移植到另一个 React 工程

1. 使用 `pnpm assets button dialog input table --theme themes/platform-default.json` 获取清单；通过 skill 按需读取对应文档。
2. 复制 `runtimeFiles`，保留 `src/design-system` 与 `references` 的相对关系，再复制选中的主题 JSON。组件依赖采用相对路径，不要求工作台代码。
3. 从清单里的具体组件入口导入；仅迁移部分组件时不要引入总 `index.ts`。需要示例时再读取或复制 `exampleFiles`，示例使用 `@` 指向目标工程 `src`。
4. 对齐 React 19、Base UI、Tabler、Tailwind 4、cn 等清单依赖，参照本仓库锁文件选择兼容版本。不要直接覆盖目标 package.json。
5. 配置 Tailwind 4 的构建插件与源码扫描。当前工程使用 Vite 的 `@tailwindcss/vite`；从工作区外或包目录消费时，为 Tailwind 补充相应 `@source`。CSS 入口包含 Tailwind 基础层，目标已有统一入口时合并导入，避免重复加载。
6. 用 ThemeScope 包裹页面并传入已校验的主题 config。CSS 导出只含变量与视觉映射，仍需要 Tailwind 和组件源码，不能代替组件实现。

主题浮层默认挂载到 body 下的独立容器，避免画布裁剪，并保持 Base UI 的焦点管理。每个 ThemeScope 管理自己的容器，卸载时自动移除。显式指定浮层容器会覆盖默认选择。

## 资产维护约定

每个组件目录包含正式源码、meta.json、README.md 与 examples.tsx；专属 CSS 和 tokens 按需添加。Props 是对外契约，数据加载、业务接口和持久化由页面负责。全局参数在 foundations，专属参数在组件目录，配置校验与继承统一在 foundations/config.ts。

更新组件依赖或元数据后执行 `pnpm registry:build`，提交生成的 registry/components.json。索引包含版本、源码、导出名称、依赖、样式、参数、文档与示例位置；不要直接编辑索引。

新增样式同时接入 styles.css 和 foundations/style-bindings.ts，后者供 CSS 导出；资产测试会检查两处是否一致。新增参数接入 foundations/tokens.ts 的聚合列表，并覆盖兼容性测试。

组件库不包含工作台皮肤：`src/styles/studio-theme.css` 只影响配置台。`examples/examples.css` 包含预览布局和演示说明样式，正式页面不依赖它。

## 发布与确认

产品确认方案后导出“主题快照”，将其保存到 themes 并与对应组件库版本一同交付。快照是完整配置副本，后续调整工作台不会修改已有快照。格式版本与组件库版本分别校验；改变组件契约或默认视觉时更新组件库版本、检查旧快照兼容，并让使用方明确选择版本。当前版本策略要求快照与库版本一致。

本阶段通过仓库源码和快照交付，尚未发布 npm 包或远程组件服务。GitHub Pages 展示网站不承担源码分发接口。
