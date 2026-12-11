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
    const expected =
      {
        background: '#ffffff',
        success: '#00b42a',
        destructive: '#f53f3f',
        warning: '#f77234',
      }[key] ?? value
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

test('active background migrates old schemes and saves independent color overrides', () => {
  const legacy = presetConfig('forest')
  delete legacy.values.active
  const config = parseConfig(legacy)
  assert.equal(config.values.active, null)
  assert.equal(resolvedValue(config, 'active'), '#edf3f1')
  assert.equal(cssVariables(config)['--active'], 'var(--accent)')
  config.values.active = '#ddeeff'
  const saved = applyConfig(defaultWorkbench(), 'forest', config)
  const restored = parseWorkbench(JSON.parse(JSON.stringify(saved)))
  assert.equal(resolvedValue(restored.schemes.forest, 'active'), '#ddeeff')
  assert.equal(resolvedValue(restored.schemes.muse, 'active'), '#f0f1ff')
  assert.equal(resolvedValue(config, 'menu-active-background'), '#ddeeff')
  assert.equal(cssVariables(config)['--active'], '#ddeeff')
  assert.match(exportCss(config, ''), /--active: #ddeeff;/)
  config.values['menu-active-background'] = '#abcdef'
  assert.equal(resolvedValue(config, 'menu-active-background'), '#abcdef')
  config.values.active = null
  assert.equal(resolvedValue(config, 'active'), '#edf3f1')
})

test('defaults and JSON round-trip preserve inheritance', () => {
  const config = defaultConfig()
  assert.deepEqual(parseConfig(JSON.parse(JSON.stringify(config))), config)
  assert.equal(resolvedValue(config, 'radius'), 6)
  assert.equal(resolvedValue(config, 'button-radius'), 6)
  assert.equal(resolvedValue(config, 'input-radius'), 6)
  assert.equal(resolvedValue(config, 'card-radius'), 6)
  assert.equal(resolvedValue(config, 'dialog-radius'), 6)
  assert.equal(resolvedValue(config, 'control-default'), 32)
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

test('global dialog typography preserves defaults and supports legacy imports and edits', () => {
  const defaults = {
    'font-weight-bold': 700,
    'leading-heading': 1.4,
    'leading-description': 1.6,
  }
  const legacy = defaultConfig()
  for (const id of Object.keys(defaults)) delete legacy.values[id]
  const restored = parseConfig(legacy)
  for (const [id, value] of Object.entries(defaults)) {
    assert.equal(restored.values[id], value)
    assert.equal(cssVariables(restored)[`--${id}`], String(value))
  }
  Object.assign(restored.values, {
    'font-weight-bold': 800,
    'leading-heading': 1.5,
    'leading-description': 1.8,
  })
  const workbench = applyConfig(
    defaultWorkbench(),
    'muse',
    parseConfig(restored),
  )
  for (const { id } of presets) {
    const variables = cssVariables(workbench.schemes[id])
    assert.equal(variables['--font-weight-bold'], '800')
    assert.equal(variables['--leading-heading'], '1.5')
    assert.equal(variables['--leading-description'], '1.8')
  }
})

test('shared typography imports old schemes and exports live Tailwind aliases', () => {
  const legacy = defaultConfig()
  const added = [
    'text-heading-3',
    'text-control-small',
    'text-touch-min',
    'font-weight-regular',
    'font-weight-semibold',
    'leading-ui',
    'leading-caption',
    'leading-control',
    'leading-compact',
    'leading-base',
    'leading-none',
    'leading-snug',
  ]
  for (const id of added) delete legacy.values[id]
  const restored = parseConfig(legacy)
  assert.deepEqual(restored, defaultConfig())
  Object.assign(restored.values, {
    'text-ui': 18,
    'text-caption': 14,
    'font-weight-regular': 500,
    'font-weight-semibold': 700,
    'leading-control': 28,
    'leading-snug': 1.5,
  })
  const workbench = applyConfig(
    defaultWorkbench(),
    'muse',
    parseConfig(restored),
  )
  for (const { id } of presets) {
    const variables = cssVariables(workbench.schemes[id])
    assert.equal(variables['--text-sm'], 'var(--text-ui)')
    assert.equal(variables['--text-xs'], 'var(--text-caption)')
    assert.equal(variables['--text-ui'], '18px')
    assert.equal(variables['--text-caption'], '14px')
    assert.equal(variables['--leading-control'], '28px')
    assert.equal(variables['--leading-snug'], '1.5')
    assert.equal(variables['--font-weight-regular'], '500')
    assert.equal(variables['--font-weight-semibold'], '700')
    assert.equal(
      variables['--font-weight-normal'],
      'var(--font-weight-regular)',
    )
    const css = exportCss(workbench.schemes[id], '')
    assert.ok(css.includes('--text-sm: var(--text-ui);'))
    assert.ok(
      css.includes(
        '--text-sm--line-height: calc(var(--leading-control) / var(--text-ui));',
      ),
    )
  }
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

test('tabs parameters migrate old schemes and preserve inheritance in CSS exports', () => {
  const config = defaultConfig()
  assert.equal(cssVariables(config)['--tabs-text-color'], undefined)
  assert.equal(cssVariables(config)['--tabs-hover-color'], 'var(--foreground)')
  const previous = structuredClone(config)
  for (const key of Object.keys(previous.values)) {
    if (key.startsWith('tabs-')) delete previous.values[key]
  }
  assert.deepEqual(parseConfig(previous), config)
  for (const legacyHover of [null, '#18181b', '#cc3355']) {
    const legacy = structuredClone(config)
    legacy.values['tabs-text-color'] = '#667788'
    legacy.values['tabs-hover-color'] = legacyHover
    assert.deepEqual(parseConfig(legacy), config)
  }
  assert.throws(() =>
    parseConfig({
      ...config,
      values: { ...config.values, 'tabs-hover-color': 'red' },
    }),
  )
  config.values['control-default'] = 40
  config.values.radius = 12
  assert.equal(resolvedValue(config, 'tabs-height'), 40)
  assert.equal(resolvedValue(config, 'tabs-radius'), 12)
  config.values['tabs-active-color'] = '#6655cc'
  config.values['tabs-hover-color'] = 'var(--primary)'
  config.values['tabs-height'] = 36
  const css = cssVariables(parseConfig(config))
  assert.equal(css['--tabs-height'], '36px')
  assert.equal(css['--tabs-radius'], 'var(--radius)')
  assert.equal(css['--tabs-active-color'], '#6655cc')
  assert.equal(css['--tabs-hover-color'], 'var(--primary)')
  assert.equal(css['--tabs-text-color'], undefined)
})

test('retired font selection uses system fonts and preserves other saved settings', () => {
  const systemFont =
    '"Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
  assert.ok(!definitions.some((item) => item.id === 'font-sans'))
  for (const font of ['system', 'geist', 'malicious']) {
    const old = defaultWorkbench()
    old.active = 'forest'
    for (const config of Object.values(old.schemes))
      config.values['font-sans'] = font
    old.schemes.forest.values['brand-600'] = '#123456'
    old.schemes.forest.values['text-body'] = 18
    const restored = parseWorkbench(old)
    assert.equal(restored.active, 'forest')
    assert.equal(restored.schemes.forest.values['brand-600'], '#123456')
    for (const config of Object.values(restored.schemes)) {
      assert.equal(config.values['text-body'], 18)
      assert.ok(!Object.hasOwn(config.values, 'font-sans'))
      assert.equal(cssVariables(config)['--font-sans'], systemFont)
      assert.ok(exportCss(config, '').includes(`--font-sans: ${systemFont};`))
    }
    assert.equal(cssVariables(old.schemes.forest)['--font-sans'], systemFont)
  }
})

test('legacy action colors merge into editable brand colors without changing their appearance', () => {
  const legacy = defaultWorkbench()
  legacy.active = 'forest'
  Object.assign(legacy.schemes.forest.values, {
    primary: '#112233',
    'primary-hover': '#223344',
    'primary-active': '#334455',
    ring: '#445566',
    background: '#f0f0f0',
  })
  const restored = parseWorkbench(legacy)
  const config = restored.schemes.forest
  for (const [alias, brand] of [
    ['primary', 'brand-600'],
    ['primary-hover', 'brand-700'],
    ['primary-active', 'brand-800'],
  ]) {
    assert.equal(config.values[brand], legacy.schemes.forest.values[alias])
    assert.equal(config.values[alias], null)
    assert.equal(
      resolvedValue(config, alias),
      resolvedValue(legacy.schemes.forest, alias),
    )
    config.values[brand] = '#abcdef'
    assert.equal(resolvedValue(config, alias), '#abcdef')
    assert.equal(cssVariables(config)[`--${alias}`], `var(--${brand})`)
  }
  assert.equal(config.values.ring, '#445566')
  assert.equal(config.values.background, '#f0f0f0')
  assert.deepEqual(restored.schemes.muse, legacy.schemes.muse)
  assert.deepEqual(restored.schemes.mono, legacy.schemes.mono)
  assert.deepEqual(parseWorkbench(restored), restored)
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
  config.values['control-default'] = 48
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
  assert.equal(variables['--control-default'], '48px')
  assert.equal(variables['--button-height'], 'var(--control-default)')
  assert.equal(variables['--input-height'], 'var(--control-default)')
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

test('legacy height overrides migrate to the shared control height', () => {
  const legacy = defaultConfig()
  legacy.values['control-default'] = 40
  legacy.values['button-height'] = 52
  legacy.values['input-height'] = 36
  const config = parseConfig(legacy)
  assert.equal(config.values['control-default'], 40)
  for (const id of ['button-height', 'input-height']) {
    assert.ok(!Object.hasOwn(config.values, id))
    assert.equal(cssVariables(config)[`--${id}`], 'var(--control-default)')
  }
  assert.deepEqual(parseConfig(JSON.parse(JSON.stringify(config))), config)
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
    'card-shadow': 'none',
    'duration-base': 200,
    'button-radius': 20,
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
    values: { ...state.schemes.muse.values, 'button-radius': null },
  })
  for (const config of Object.values(inherited.schemes)) {
    assert.equal(config.values['button-radius'], null)
    assert.equal(resolvedValue(config, 'button-radius'), 24)
  }
  const reset = applyConfig(inherited, 'muse', presetConfig('muse'))
  for (const config of Object.values(reset.schemes))
    assert.equal(config.values.radius, 6)
  assert.equal(resolvedValue(reset.schemes.forest, 'primary'), '#123456')
  // Shared edits do not mutate prior state or defaults.
  assert.equal(state.schemes.muse.values['button-radius'], 20)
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
  original.values['font-sans'] = 'system'
  original.values.radius = 18
  original.values['button-height'] = null
  original.values['input-height'] = null
  for (const item of definitions.filter((item) => item.optionalImport))
    delete original.values[item.id]
  assert.equal(Object.keys(original.values).length, 43)
  const migrated = parseConfig(original)
  assert.equal(migrated.values.radius, 18)
  assert.equal(migrated.values['drawer-width'], 400)
  assert.equal(migrated.values['table-row-height'], 52)
  assert.equal(migrated.values['text-caption'], 12)
  assert.equal(migrated.values['text-small'], 10)
  assert.equal(Object.keys(migrated.values).length, definitions.length)
})

test('card parameters migrate old configs and round-trip through themes and CSS', () => {
  const old = defaultConfig()
  for (const key of Object.keys(old.values))
    if (key.startsWith('list-') && key !== 'list-gap') delete old.values[key]
  old.values['list-gap'] = 24
  old.values['card-radius'] = 12
  const config = parseConfig(old)
  assert.equal(resolvedValue(config, 'list-row-gap'), 24)
  assert.equal(resolvedValue(config, 'card-radius'), 12)
  assert.equal(resolvedValue(config, 'list-image-ratio'), '16 / 9')
  assert.equal(resolvedValue(config, 'list-columns'), '4')
  assert.equal(resolvedValue(config, 'list-image-text-gap'), 8)
  assert.equal(resolvedValue(config, 'list-check-radius'), '50%')
  assert.equal(resolvedValue(config, 'list-hover-lift'), '-4px')
  assert.equal(resolvedValue(config, 'list-image-hover-scale'), '1')
  assert.equal(
    parseConfig({
      ...config,
      values: { ...config.values, 'list-image-text-gap': null },
    }).values['list-image-text-gap'],
    8,
  )
  Object.assign(config.values, {
    'list-row-gap': 32,
    'list-image-ratio': '1 / 1',
    'list-columns': '4',
    'list-image-text-gap': 10,
    'list-check-radius': 'var(--radius)',
    'list-hover-lift': '0px',
    'list-image-hover-scale': '1.035',
  })
  const state = applyConfig(defaultWorkbench(), 'muse', config)
  assert.deepEqual(parseWorkbench(JSON.parse(JSON.stringify(state))), state)
  assert.equal(state.schemes.forest.values['list-row-gap'], 32)
  assert.equal(state.schemes.forest.values['list-hover-lift'], '0px')
  assert.equal(state.schemes.forest.values['list-image-hover-scale'], '1.035')
  assert.equal(
    state.schemes.forest.values['list-check-radius'],
    'var(--radius)',
  )
  assert.deepEqual(
    parseConfig({
      ...config,
      values: { ...config.values, 'list-check-radius': '0px' },
    }),
    config,
  )
  const css = cssVariables(config)
  assert.equal(css['--list-row-gap'], '32px')
  assert.equal(css['--list-image-ratio'], '1 / 1')
  assert.equal(css['--list-columns'], '4')
  assert.equal(css['--list-check-radius'], 'var(--radius)')
  assert.equal(css['--list-hover-lift'], '0px')
  assert.equal(css['--list-image-hover-scale'], '1.035')
  const retired = {
    'list-selected-border-color': '#123456',
    'list-selected-border-width': 4,
    'list-description-display': 'none',
    'list-detail-display': 'none',
    'list-title-lines': 3,
    'list-description-lines': 4,
  }
  const previous = { ...config, values: { ...config.values, ...retired } }
  assert.deepEqual(parseConfig(previous), config)
  for (const key of Object.keys(retired)) {
    assert.equal(css[`--${key}`], undefined)
    assert.ok(!definitions.some((item) => item.id === key))
    assert.equal(previous.values[key], retired[key])
  }
  const previousWorkbench = structuredClone(state)
  Object.assign(previousWorkbench.schemes.muse.values, retired)
  assert.deepEqual(parseWorkbench(previousWorkbench), state)
  for (const [key, value] of [
    ['list-columns', '7'],
    ['list-check-radius', '12px'],
    ['list-hover-lift', '-100px'],
    ['list-image-hover-scale', '2'],
    ['list-image-ratio', 'url(invalid)'],
    ['list-unknown-setting', 'none'],
  ])
    assert.throws(() =>
      parseConfig({ ...config, values: { ...config.values, [key]: value } }),
    )
})

test('menu and page settings preserve inheritance, saved overrides and preset isolation', () => {
  const config = defaultConfig()
  assert.equal(resolvedValue(config, 'menu-active-background'), '#f0f1ff')
  assert.equal(resolvedValue(config, 'menu-hover-background'), '#f0f1ff')
  assert.equal(
    resolvedValue(presetConfig('forest'), 'menu-active-background'),
    '#edf3f1',
  )
  config.values['brand-600'] = '#000000'
  assert.equal(resolvedValue(config, 'menu-active-background'), '#ebebeb')
  assert.equal(
    cssVariables(config)['--menu-active-background'],
    'var(--active)',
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
