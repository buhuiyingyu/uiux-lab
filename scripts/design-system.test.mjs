import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import {
  applyConfig,
  defaultWorkbench,
  parseWorkbench,
  presetConfig,
  presets,
} from '../src/design-system/foundations/presets.ts'
import {
  defaultConfig,
  parseConfig,
  resolvedValue,
  cssVariables,
  exportCss,
  contrastRatio,
  definitions,
  reference,
} from '../src/design-system/foundations/config.ts'

test('platform palette is the default in the workbench, preview and light theme', () => {
  const workbench = defaultWorkbench()
  assert.equal(workbench.active, 'muse')
  assert.equal(presets.find((preset) => preset.id === 'muse').label, '平台默认')
  const variables = cssVariables(workbench.schemes.muse)
  const theme = readFileSync(
    new URL('../src/styles/studio-theme.css', import.meta.url),
    'utf8',
  ).split('.dark {')[0]
  const resolve = (value) =>
    value.replace(/var\((--[\w-]+)\)/g, (_, key) => resolve(variables[key]))
  for (const [key, value] of Object.entries(reference.tokens)) {
    if (!/^(#|rgba?\()/.test(value)) continue
    const expected = key === 'background' ? '#ffffff' : value
    assert.equal(resolve(variables[`--${key}`]), expected, key)
    assert.ok(theme.includes(`--${key}: ${expected};`), `light theme: ${key}`)
  }
  const custom = presetConfig('muse')
  custom.values['brand-600'] = '#112233'
  custom.values.foreground = '#334455'
  const changed = cssVariables(custom)
  assert.equal(
    changed['--accent'],
    'color-mix(in srgb, var(--primary) 8%, white)',
  )
  assert.equal(
    changed['--secondary'],
    'color-mix(in srgb, var(--foreground) 5%, white)',
  )
  const saved = applyConfig(workbench, 'muse', custom)
  assert.deepEqual(parseWorkbench(JSON.parse(JSON.stringify(saved))), saved)
})

test('defaults and JSON round-trip preserve inheritance', () => {
  const config = defaultConfig()
  assert.deepEqual(parseConfig(JSON.parse(JSON.stringify(config))), config)
  assert.equal(resolvedValue(config, 'radius'), 6)
  assert.equal(resolvedValue(config, 'button-radius'), 6)
  assert.equal(resolvedValue(config, 'input-radius'), 6)
  assert.equal(resolvedValue(config, 'card-radius'), 6)
  assert.equal(resolvedValue(config, 'dialog-radius'), 6)
  assert.equal(resolvedValue(config, 'button-height'), 32)
  assert.equal(resolvedValue(config, 'input-height'), 32)
  assert.equal(resolvedValue(config, 'button-padding-x'), 10)
  assert.equal(resolvedValue(config, 'card-padding'), 16)
  config.values['brand-600'] = '#112233'
  assert.equal(resolvedValue(config, 'primary'), '#112233')
  assert.equal(resolvedValue(config, 'ring'), '#112233')
  config.values.radius = 20
  assert.equal(resolvedValue(config, 'card-radius'), 20)
  config.values['card-radius'] = 8
  config.values.radius = 4
  assert.equal(resolvedValue(config, 'card-radius'), 8)
  config.values['card-radius'] = null
  assert.equal(resolvedValue(config, 'card-radius'), 4)
  config.values.radius = 10
  assert.equal(resolvedValue(config, 'card-radius'), 10)
})

test('all presets share a white default background without changing button colors', () => {
  const primaryColors = { muse: '#4953f8', forest: '#216b50', mono: '#27272a' }
  for (const { id } of presets) {
    const config = presetConfig(id)
    const variables = cssVariables(config)
    assert.equal(variables['--background'], '#ffffff', id)
    assert.equal(resolvedValue(config, 'primary'), primaryColors[id], id)
    assert.equal(
      variables['--secondary'],
      id === 'forest'
        ? 'color-mix(in srgb, var(--foreground) 5%, white)'
        : '#f4f4f5',
      id,
    )
  }
})

test('invalid imports are rejected without modifying defaults', () => {
  for (const input of [null, [], {}, { version: 2, values: {} }])
    assert.throws(() => parseConfig(input))
  for (const [key, value] of [
    ['radius', -1],
    ['radius', '10'],
    ['radius', 10.5],
    ['radius', null],
    ['duration-base', Infinity],
    ['primary', 'red; } body { display:none'],
    ['card-shadow', 'url(https://example.com)'],
    ['unknown', 3],
    ['font-sans', 'malicious'],
  ]) {
    const config = defaultConfig()
    config.values[key] = value
    assert.throws(() => parseConfig(config), key)
  }
  const incomplete = defaultConfig()
  delete incomplete.values.radius
  assert.throws(() => parseConfig(incomplete))
  assert.equal(defaultConfig().values.radius, 6)
})

test('CSS export uses the same variables and scoped bindings as the preview', () => {
  const config = defaultConfig()
  config.values['button-height'] = 48
  const variables = cssVariables(config)
  const bindingSource = readFileSync(
    new URL(
      '../src/design-system/foundations/style-bindings.ts',
      import.meta.url,
    ),
    'utf8',
  )
  const bindings = [
    ...bindingSource.matchAll(/from ['"]\.\.\/([^'"]+)\?raw['"]/g),
  ]
    .map((match) =>
      readFileSync(
        new URL('../src/design-system/' + match[1], import.meta.url),
        'utf8',
      ),
    )
    .join('\n')
  const css = exportCss(config, bindings)
  for (const [key, value] of Object.entries(variables))
    assert.ok(css.includes(`${key}: ${value};`))
  assert.equal(variables['--button-height'], '48px')
  assert.equal(variables['--primary'], 'var(--brand-600)')
  assert.equal(variables['--card-radius'], 'var(--radius)')
  assert.equal(variables['--dialog-radius'], 'var(--radius)')
  for (const size of ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'])
    assert.equal(variables[`--radius-${size}`], 'var(--radius)')
  assert.ok(css.includes("[data-slot='dialog-content']"))
  assert.ok(!css.includes(':root {'))
  assert.equal(
    new Set(definitions.map((item) => item.id)).size,
    definitions.length,
  )
  assert.equal(Object.keys(reference.tokens).length, 93)
  assert.equal(
    reference.sections.reduce((sum, section) => sum + section.rows.length, 0),
    204,
  )
})

test('contrast computation has known black/white and same-color endpoints', () => {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21)
  assert.equal(contrastRatio('#4953f8', '#4953f8'), 1)
  assert.ok(contrastRatio('#ffffff', '#4953f8') > 4.5)
})

test('visual schemes share non-color parameters while preserving separate colors', () => {
  let state = defaultWorkbench()
  const baseline = defaultConfig()
  for (const config of Object.values(state.schemes)) {
    for (const item of definitions.filter((item) => item.kind !== 'color')) {
      assert.equal(config.values[item.id], baseline.values[item.id], item.id)
      assert.equal(
        resolvedValue(config, item.id),
        resolvedValue(baseline, item.id),
        item.id,
      )
    }
  }
  state.active = 'forest'
  const edited = presetConfig('forest')
  Object.assign(edited.values, {
    radius: 24,
    'space-6': 32,
    'control-default': 48,
    'font-sans': 'geist',
    'card-shadow': 'none',
    'duration-base': 200,
    'button-height': 52,
    'brand-600': '#123456',
  })
  state = applyConfig(state, 'forest', edited)
  for (const config of Object.values(state.schemes)) {
    for (const item of definitions.filter((item) => item.kind !== 'color')) {
      assert.equal(config.values[item.id], edited.values[item.id], item.id)
      assert.equal(
        resolvedValue(config, item.id),
        resolvedValue(edited, item.id),
        item.id,
      )
    }
  }
  assert.deepEqual(parseWorkbench(JSON.parse(JSON.stringify(state))), state)
  assert.equal(resolvedValue(state.schemes.forest, 'primary'), '#123456')
  assert.equal(resolvedValue(state.schemes.muse, 'primary'), '#4953f8')
  assert.equal(resolvedValue(state.schemes.mono, 'primary'), '#27272a')
  const inherited = applyConfig(state, 'muse', {
    ...state.schemes.muse,
    values: { ...state.schemes.muse.values, 'button-height': null },
  })
  for (const config of Object.values(inherited.schemes)) {
    assert.equal(config.values['button-height'], null)
    assert.equal(resolvedValue(config, 'button-height'), 48)
  }
  const reset = applyConfig(inherited, 'muse', presetConfig('muse'))
  for (const config of Object.values(reset.schemes))
    assert.equal(config.values.radius, 6)
  assert.equal(resolvedValue(reset.schemes.forest, 'primary'), '#123456')
  // Shared edits do not mutate prior state or defaults.
  assert.equal(state.schemes.muse.values['button-height'], 52)
  assert.equal(defaultWorkbench().schemes.forest.values.radius, 6)
  assert.throws(() => parseWorkbench({ ...state, active: 'unknown' }))
  assert.throws(() =>
    parseWorkbench({ ...state, schemes: { muse: state.schemes.muse } }),
  )
})

test('old saved schemes use the active scheme for shared values and retain all colors', () => {
  const old = defaultWorkbench()
  old.active = 'forest'
  old.schemes.muse.values.radius = 12
  old.schemes.forest.values.radius = 20
  old.schemes.mono.values.radius = 4
  old.schemes.mono.values['brand-600'] = '#111111'
  const migrated = parseWorkbench(JSON.parse(JSON.stringify(old)))
  for (const config of Object.values(migrated.schemes))
    assert.equal(config.values.radius, 20)
  assert.equal(resolvedValue(migrated.schemes.mono, 'primary'), '#111111')
  assert.equal(old.schemes.mono.values.radius, 4)
  assert.deepEqual(
    parseWorkbench(JSON.parse(JSON.stringify(migrated))),
    migrated,
  )
})

test('existing 43-token exports gain defaults for new component parameters', () => {
  const original = defaultConfig()
  original.values.radius = 18
  for (const item of definitions.filter((item) => item.optionalImport))
    delete original.values[item.id]
  assert.equal(Object.keys(original.values).length, 43)
  const migrated = parseConfig(original)
  assert.equal(migrated.values.radius, 18)
  assert.equal(migrated.values['drawer-width'], 400)
  assert.equal(migrated.values['table-row-height'], 52)
  assert.equal(Object.keys(migrated.values).length, definitions.length)
})

test('menu and page settings preserve inheritance, saved overrides and preset isolation', () => {
  const config = defaultConfig()
  assert.equal(resolvedValue(config, 'menu-active-background'), '#f0f1ff')
  assert.equal(resolvedValue(config, 'menu-hover-background'), '#f0f1ff')
  assert.equal(
    resolvedValue(presetConfig('forest'), 'menu-active-background'),
    '#edf3f1',
  )
  config.values.primary = '#000000'
  assert.equal(resolvedValue(config, 'menu-active-background'), '#ebebeb')
  assert.equal(
    cssVariables(config)['--menu-active-background'],
    'var(--accent)',
  )
  Object.assign(config.values, {
    'sidebar-width': 256,
    'sidebar-collapsed-width': 64,
    'menu-row-height': 48,
    'menu-item-gap': 8,
    'menu-indent': 28,
    'menu-icon-size': 20,
    'menu-active-background': '#ddeeff',
    'menu-active-foreground': '#123456',
    'page-padding': 32,
    'page-max-width': 800,
    'page-section-gap': 36,
    'page-card-gap': 20,
    'table-row-height': 60,
  })
  assert.equal(resolvedValue(config, 'menu-hover-background'), '#ddeeff')
  assert.equal(resolvedValue(config, 'menu-hover-foreground'), '#123456')
  const state = applyConfig(defaultWorkbench(), 'muse', config)
  assert.deepEqual(parseWorkbench(JSON.parse(JSON.stringify(state))), state)
  assert.equal(state.schemes.forest.values['page-padding'], 32)
  assert.equal(
    resolvedValue(state.schemes.forest, 'menu-active-background'),
    '#edf3f1',
  )
  assert.equal(cssVariables(config)['--uiux-sidebar-collapsed-width'], '64px')
  assert.equal(cssVariables(config)['--page-max-width'], '800px')
  assert.equal(
    cssVariables(config)['--menu-hover-background'],
    'var(--menu-active-background)',
  )
  const restored = applyConfig(state, 'muse', presetConfig('muse'))
  assert.equal(restored.schemes.muse.values['page-padding'], 24)
  assert.equal(
    resolvedValue(restored.schemes.muse, 'menu-active-background'),
    '#f0f1ff',
  )
  for (const [key, value] of [
    ['page-max-width', 801],
    ['menu-icon-size', 50],
    ['menu-active-background', 'transparent'],
  ]) {
    assert.throws(() =>
      parseConfig({ ...config, values: { ...config.values, [key]: value } }),
    )
  }
})
