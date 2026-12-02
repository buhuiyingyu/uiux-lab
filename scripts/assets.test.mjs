import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import {
  buildRegistry,
  localFile,
  sourceClosure,
} from './component-registry.mjs'
import {
  defaultConfig,
  definitions,
  exportCss,
  resolvedValue,
} from '../src/design-system/foundations/config.ts'
import {
  createThemeSnapshot,
  parseThemeFile,
  parseThemeSnapshot,
} from '../src/design-system/foundations/theme-snapshot.ts'

test('registry entries and dependency closures are complete and independent of the studio', () => {
  const registry = buildRegistry()
  assert.deepEqual(
    JSON.parse(readFileSync(localFile('registry/components.json'), 'utf8')),
    registry,
  )
  assert.ok(registry.components.length >= 21)
  const composer = registry.components.find(
    (component) => component.id === 'agent-input',
  )
  assert.deepEqual(composer.dependencies, ['button', 'label', 'textarea'])
  const dialog = registry.components.find(
    (component) => component.id === 'dialog',
  )
  assert.ok(
    dialog.files.includes('src/design-system/foundations/theme-context.ts'),
  )
  const files = sourceClosure([
    registry.themeScope,
    registry.styles,
    ...registry.components.map((component) => component.entry),
  ])
  assert.ok(
    files.every(
      (file) =>
        file.startsWith('src/design-system/') || file.startsWith('references/'),
    ),
  )
  for (const component of registry.components) {
    const exampleFiles = sourceClosure([component.examples])
    assert.ok(
      exampleFiles.every((file) => !file.startsWith('src/studio/')),
      component.id,
    )
  }
})

test('theme snapshots preserve configuration, reject mismatches and still import old config files', () => {
  const config = defaultConfig()
  config.values['brand-600'] = '#123456'
  config.values.radius = 18
  const snapshot = createThemeSnapshot('已确认方案', config)
  config.values.radius = 10
  assert.equal(snapshot.config.values.radius, 18)
  const restored = parseThemeSnapshot(JSON.parse(JSON.stringify(snapshot)))
  assert.equal(resolvedValue(restored.config, 'primary'), '#123456')
  assert.deepEqual(parseThemeFile(snapshot), restored.config)
  assert.deepEqual(parseThemeFile(config), config)
  for (const invalid of [
    { ...snapshot, schemaVersion: 2 },
    { ...snapshot, libraryVersion: '99.0.0' },
    { ...snapshot, name: '' },
    { ...snapshot, config: { version: 1, values: {} } },
  ])
    assert.throws(() => parseThemeSnapshot(invalid))
  const platform = parseThemeSnapshot(
    JSON.parse(readFileSync(localFile('themes/platform-default.json'), 'utf8')),
  )
  assert.deepEqual(platform.config, defaultConfig())
})

test('component token ownership and CSS exports cover the same visual mappings as the library', () => {
  const registry = buildRegistry()
  const owned = []
  for (const component of registry.components.filter(
    (component) => component.tokens,
  )) {
    const text = readFileSync(localFile(component.tokens), 'utf8')
    for (const match of text.matchAll(/(?:"id"|id):\s*['"]([^'"]+)['"]/g))
      owned.push(match[1])
  }
  assert.deepEqual(
    owned.sort(),
    definitions
      .filter((definition) => definition.layer === '组件')
      .map((definition) => definition.id)
      .sort(),
  )
  const entry = readFileSync(localFile('src/design-system/styles.css'), 'utf8')
  const bindingSource = readFileSync(
    localFile('src/design-system/foundations/style-bindings.ts'),
    'utf8',
  )
  const bindingFiles = [
    ...bindingSource.matchAll(/from ['"]\.\.\/([^'"]+)\?raw['"]/g),
  ].map((match) => `src/design-system/${match[1]}`)
  const cssFiles = registry.components.flatMap((component) => component.styles)
  for (const file of cssFiles) {
    assert.ok(bindingFiles.includes(file), `CSS export misses ${file}`)
    assert.ok(
      entry.includes(file.replace('src/design-system/', './')),
      `CSS entry misses ${file}`,
    )
  }
  const bindings = bindingFiles
    .map((file) => readFileSync(localFile(file), 'utf8'))
    .join('\n')
  const css = exportCss(defaultConfig(), bindings)
  assert.ok(css.includes('.uiux-theme'))
  assert.ok(css.includes("[data-slot='dialog-content']"))
  assert.ok(!css.includes('preview-stage') && !css.includes('preview-launcher'))
  assert.ok(
    !css.includes('@import'),
    'Export must be self-contained visual mappings',
  )
})
