import registry from '../../../registry/components.json'
import {
  cssVariables,
  definitions,
  type DesignConfig,
} from '@/design-system/foundations/config'
import { componentDefinitions, type ComponentId } from '../catalog'
import common from '@/design-system/foundations/common.css?raw'
import base from '@/design-system/foundations/base.css?raw'

const styles = import.meta.glob<string>(
  '/src/design-system/components/*/styles.css',
  { query: '?raw', import: 'default', eager: true },
)

// Studio entries can show several library assets and their example controls.
const assets: Record<ComponentId, string[]> = {
  button: ['button', 'button-group'],
  sidebar: ['sidebar', 'card', 'table', 'dropdown-menu'],
  'button-input': ['input', 'select', 'slider', 'textarea'],
  dialog: ['dialog', 'button', 'input', 'label'],
  drawer: ['drawer', 'button', 'input', 'label'],
  'card-list': ['card-list', 'button'],
  'skill-card': ['skill-card', 'button', 'dialog'],
  'file-list': ['file-list', 'input', 'label', 'textarea', 'drawer', 'dialog'],
  'agent-input': ['agent-input'],
  table: ['table', 'button', 'input'],
  tabs: ['tabs'],
}

export function componentAssets(
  config: DesignConfig,
  componentId: ComponentId,
) {
  const included = new Set<string>()
  const files = new Set<string>()
  function include(id: string) {
    if (included.has(id)) return
    included.add(id)
    const asset = registry.components.find((item) => item.id === id)
    if (!asset) throw new Error(`未找到组件：${id}`)
    asset.styles.forEach((file) => files.add(file))
    asset.dependencies.forEach(include)
  }
  assets[componentId].forEach(include)
  const bindings = [
    common,
    base,
    ...Array.from(files, (file) => styles[`/${file}`]),
  ].join('\n')
  const variables = cssVariables(config)
  const selected = new Set(
    componentDefinitions(componentId).map((item) => `--${item.id}`),
  )
  // Keep shared aliases and recursively include variables referenced by CSS.
  const componentTokens = new Set(
    definitions
      .filter((item) => item.layer === '组件')
      .map((item) => `--${item.id}`),
  )
  Object.keys(variables).forEach((name) => {
    const references = Array.from(
      variables[name].matchAll(/var\(\s*(--[\w-]+)/g),
    )
    if (
      !componentTokens.has(name) &&
      references.every(
        ([, reference]) =>
          !componentTokens.has(reference) || selected.has(reference),
      )
    )
      selected.add(name)
  })
  function includeReferences(css: string) {
    for (const match of css.matchAll(/var\(\s*(--[\w-]+)/g)) {
      selected.add(match[1])
    }
  }
  includeReferences(bindings)
  for (const name of selected) includeReferences(variables[name] ?? '')
  const values = Object.fromEntries(
    Object.entries(config.values).filter(([id]) => selected.has(`--${id}`)),
  )
  const css = `/* UIUX · ${componentId} · 搭配组件源码和 Tailwind 使用，将 uiux-theme 类添加到主题容器。 */\n.uiux-theme {\n${Object.entries(
    variables,
  )
    .filter(([name]) => selected.has(name))
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n')}\n}\n\n${bindings}`
  return {
    json: JSON.stringify(
      { kind: 'uiux-component', version: 1, componentId, values },
      null,
      2,
    ),
    css,
  }
}
