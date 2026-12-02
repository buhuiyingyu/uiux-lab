import { readFileSync } from 'node:fs'
import {
  buildRegistry,
  localFile,
  sourceClosure,
} from './component-registry.mjs'
import { parseThemeSnapshot } from '../src/design-system/foundations/theme-snapshot.ts'

const args = process.argv.slice(2).filter((arg) => arg !== '--')
const themeIndex = args.indexOf('--theme')
const themePath =
  themeIndex < 0 ? 'themes/platform-default.json' : args[themeIndex + 1]
if (themeIndex >= 0) {
  if (!themePath) throw new Error('--theme 需要仓库内主题快照路径。')
  args.splice(themeIndex, 2)
}
if (!args.length)
  throw new Error(
    '用法：pnpm assets button dialog input table [--theme themes/platform-default.json]',
  )
const registry = buildRegistry()
const theme = parseThemeSnapshot(
  JSON.parse(readFileSync(localFile(themePath), 'utf8')),
)
const selected = new Map()
function select(id) {
  if (selected.has(id)) return
  const component = registry.components.find((item) => item.id === id)
  if (!component)
    throw new Error(
      `未知组件：${id}。查看 registry/components.json 获取可用 ID。`,
    )
  selected.set(id, component)
  component.dependencies.forEach(select)
}
args.forEach(select)
const components = [...selected.values()]
const runtimeFiles = sourceClosure([
  registry.styles,
  registry.themeScope,
  'src/design-system/foundations/theme-snapshot.ts',
  ...components.map((component) => component.entry),
])
const exampleFiles = sourceClosure(
  components.map((component) => component.examples),
)
console.log(
  JSON.stringify(
    {
      libraryVersion: registry.libraryVersion,
      theme: {
        path: themePath,
        name: theme.name,
        libraryVersion: theme.libraryVersion,
      },
      components: components.map(({ id, entry, exports, docs, examples }) => ({
        id,
        entry,
        exports,
        docs,
        examples,
      })),
      runtimeFiles,
      exampleFiles: [
        ...new Set([
          ...exampleFiles,
          'src/design-system/examples/examples.css',
        ]),
      ].sort(),
      documentation: components.map((component) => component.docs),
      dependencies: registry.dependencies,
      buildDependencies: registry.buildDependencies,
      integration:
        '保留列出的相对目录；加载 styles.css；使用 ThemeScope 和主题快照。目标工程需 React、Tailwind 4、@ 路径别名；详见 src/design-system/README.md。',
    },
    null,
    2,
  ),
)
