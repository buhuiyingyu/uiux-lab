import reference from '../../design-system/reference.json' with { type: 'json' }

export { reference }
export const groups = [
  {
    id: 'color',
    label: '颜色与角色',
    description: '品牌色和语义色；修改品牌色会同步到继承它的组件。',
  },
  {
    id: 'type',
    label: '字体与排版',
    description: '正文、组件文字和标题分别设置，保留阅读层级。',
  },
  {
    id: 'space',
    label: '空间与尺寸',
    description: '定义通用尺度，组件默认继承这些数值。',
  },
  {
    id: 'component',
    label: '组件覆盖',
    description: '单独调整组件；点击恢复按钮可重新继承全局参数。',
  },
  {
    id: 'effect',
    label: '阴影与动效',
    description: '统一层级、焦点和过渡时长。系统减少动效偏好优先。',
  },
] as const

export type TokenValue = string | number | null
export type TokenDefinition = {
  id: string
  label: string
  group: (typeof groups)[number]['id']
  layer: '基础' | '语义' | '组件'
  kind: 'color' | 'number' | 'select'
  default: TokenValue
  inherit?: string
  offset?: number
  min?: number
  max?: number
  step?: number
  unit?: string
  options?: { value: string; label: string }[]
  source: string
  optionalImport?: boolean
}
const original = reference.tokens as Record<string, string>
const novaDefaults: Record<string, number> = {
  'control-default': 32,
  'space-2': 6,
  'space-6': 16,
}
function numberDefault(id: string) {
  return (
    novaDefaults[id] ??
    parseFloat(original[id]) * (original[id].endsWith('rem') ? 16 : 1)
  )
}
function color(id: string, label: string, inherit?: string): TokenDefinition {
  return {
    id,
    label,
    group: 'color',
    layer: id.startsWith('brand-') ? '基础' : '语义',
    kind: 'color',
    default: inherit ? null : original[id],
    inherit,
    source: `原文 --${id}`,
  }
}
function number(
  id: string,
  label: string,
  group: TokenDefinition['group'],
  min: number,
  max: number,
  unit = 'px',
  step = 1,
): TokenDefinition {
  return {
    id,
    label,
    group,
    layer: '基础',
    kind: 'number',
    default: numberDefault(id),
    min,
    max,
    step,
    unit,
    source: id in novaDefaults ? `Nova 默认值：--${id}` : `原文 --${id}`,
  }
}
function component(
  id: string,
  label: string,
  inherit: string,
  min: number,
  max: number,
  offset = 0,
): TokenDefinition {
  return {
    id,
    label,
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: null,
    inherit,
    offset,
    min,
    max,
    step: 1,
    unit: 'px',
    source: `项目映射：继承 --${inherit}${offset ? ` + ${offset}px` : ''}`,
  }
}
const shadowOptions = ['none', 'xs', 'sm', 'md', 'lg'].map((value) => ({
  value,
  label: value === 'none' ? '无阴影' : `${value.toUpperCase()} 阴影`,
}))

export const definitions: TokenDefinition[] = [
  color('brand-600', '品牌主色'),
  color('brand-700', '品牌悬停色'),
  color('brand-800', '品牌按下色'),
  color('primary', '主要操作', 'brand-600'),
  color('primary-hover', '主要操作 · 悬停', 'brand-700'),
  color('primary-active', '主要操作 · 按下', 'brand-800'),
  color('primary-foreground', '主要操作文字'),
  color('ring', '焦点颜色', 'primary'),
  color('background', '页面背景'),
  color('card', '卡片背景'),
  color('foreground', '正文颜色'),
  color('muted-foreground', '辅助文字'),
  color('border', '分隔边界'),
  color('input', '输入框边界'),
  color('destructive', '错误颜色'),
  color('success', '成功颜色'),
  color('warning', '警告颜色'),
  {
    id: 'font-sans',
    label: '字体方案',
    group: 'type',
    layer: '基础',
    kind: 'select',
    default: 'system',
    options: [
      { value: 'system', label: '系统无衬线' },
      { value: 'geist', label: 'Geist 优先 / 系统回退' },
    ],
    source: '参考字体栈；未嵌入字体文件，使用本机可用字体',
  },
  number('text-heading-2', '模块标题', 'type', 18, 36),
  number('text-body', '正文字号', 'type', 14, 22),
  number('leading-body', '正文行高', 'type', 24, 40),
  number('text-ui', '控件字号', 'type', 12, 18),
  number('font-weight-medium', '控件字重', 'type', 400, 700, '', 100),
  number('radius', '基础圆角', 'space', 0, 24),
  number('space-2', '元素间距', 'space', 4, 16),
  number('space-4', '标准间距', 'space', 8, 32),
  number('space-6', '模块间距', 'space', 16, 40),
  number('control-default', '标准控件高度', 'space', 32, 56),
  number('icon-control', '控件图标', 'space', 14, 24),
  component('button-height', '按钮高度', 'control-default', 32, 64),
  component('button-radius', '按钮圆角', 'radius', 0, 32),
  component('button-padding-x', '按钮水平内边距', 'space-2', 8, 40, 4),
  component('input-height', '输入框高度', 'control-default', 32, 64),
  component('input-radius', '输入框圆角', 'radius', 0, 32),
  component('card-padding', '卡片内边距', 'space-6', 8, 48),
  component('card-radius', '卡片圆角', 'radius', 0, 40, 4),
  component('dialog-radius', '弹窗圆角', 'radius', 0, 40, 8),
  {
    id: 'dialog-width',
    label: '弹窗宽度',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 480,
    min: 320,
    max: 640,
    step: 8,
    unit: 'px',
    source: '项目预览默认值；窄屏自动限制在视口内',
  },
  {
    id: 'card-shadow',
    label: '卡片阴影',
    group: 'effect',
    layer: '组件',
    kind: 'select',
    default: 'none',
    options: shadowOptions,
    source: '原文：普通卡片默认无阴影；阴影取自 --shadow-*',
  },
  {
    id: 'dialog-shadow',
    label: '弹窗阴影',
    group: 'effect',
    layer: '组件',
    kind: 'select',
    default: 'lg',
    options: shadowOptions,
    source: '原文：对话框使用 lg 层级',
  },
  number('duration-base', '过渡时长', 'effect', 0, 400, 'ms', 10),
  number('focus-width', '焦点宽度', 'effect', 2, 4),
  number('focus-offset', '焦点偏移', 'effect', 2, 6),
  ...[
    ['group-gap', '按钮组间距', 0, 0, 16, 1],
    ['sidebar-width', '菜单宽度', 208, 160, 280, 8],
    ['menu-row-height', '菜单行高', 40, 32, 56, 1],
    ['drawer-width', '抽屉宽度', 400, 280, 640, 8],
    ['list-gap', '卡片列表间距', 16, 8, 40, 1],
    ['composer-height', '智能体输入高度', 140, 96, 280, 4],
    ['table-row-height', '表格行高', 52, 36, 72, 1],
  ].map(([id, label, value, min, max, step]): TokenDefinition => ({
    id: String(id),
    label: String(label),
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: Number(value),
    min: Number(min),
    max: Number(max),
    step: Number(step),
    unit: 'px',
    source: '当前组件预览的尺寸映射',
    optionalImport: true,
  })),
]

export type DesignConfig = { version: 1; values: Record<string, TokenValue> }
export const storageKey = 'uiux-design-config-v1'
export function defaultConfig(): DesignConfig {
  return {
    version: 1,
    values: Object.fromEntries(
      definitions.map((item) => [item.id, item.default]),
    ),
  }
}

// 输入来自导入文件或本地存储时，先校验完整 schema，再进入预览。
export function parseConfig(input: unknown): DesignConfig {
  if (!input || typeof input !== 'object' || Array.isArray(input))
    throw new Error('配置必须是 JSON 对象。')
  const data = input as Record<string, unknown>
  if (data.version !== 1)
    throw new Error('不支持的配置版本，请导入 version 为 1 的配置。')
  if (
    !data.values ||
    typeof data.values !== 'object' ||
    Array.isArray(data.values)
  )
    throw new Error('缺少 values 参数对象。')
  const values = data.values as Record<string, unknown>
  if (
    Object.keys(values).some(
      (key) => !definitions.some((item) => item.id === key),
    )
  )
    throw new Error('配置包含未知参数。')
  const clean = defaultConfig()
  for (const item of definitions) {
    if (!Object.hasOwn(values, item.id) && item.optionalImport) continue
    const value = values[item.id]
    const valid =
      value === null
        ? !!item.inherit
        : item.kind === 'color'
          ? typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)
          : item.kind === 'number'
            ? typeof value === 'number' &&
              Number.isFinite(value) &&
              value >= item.min! &&
              value <= item.max! &&
              Math.abs(
                (value - item.min!) / item.step! -
                  Math.round((value - item.min!) / item.step!),
              ) < 1e-6
            : typeof value === 'string' &&
              item.options!.some((option) => option.value === value)
    if (!valid) throw new Error(`「${item.label}」的值无效，请检查类型或范围。`)
    clean.values[item.id] = value as TokenValue
  }
  return clean
}

export function resolvedValue(
  config: DesignConfig,
  id: string,
): string | number {
  const item = definitions.find((entry) => entry.id === id)!
  const value = config.values[id]
  if (value !== null) return value
  const inherited = resolvedValue(config, item.inherit!)
  return typeof inherited === 'number'
    ? inherited + (item.offset ?? 0)
    : inherited
}

// CSS 变量保留继承关系；预览与导出使用同一份映射。
export function cssVariables(config: DesignConfig): Record<string, string> {
  const values: Record<string, string> = Object.fromEntries(
    Object.entries(original).map(([key, value]) => [`--${key}`, value]),
  )
  for (const item of definitions) {
    const value = config.values[item.id]
    let css: string
    if (value === null)
      css = item.offset
        ? `calc(var(--${item.inherit}) + ${item.offset}px)`
        : `var(--${item.inherit})`
    else if (item.id === 'font-sans')
      css =
        value === 'geist'
          ? '"Geist Variable", "Segoe UI", "Microsoft YaHei", system-ui, sans-serif'
          : '"Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
    else if (item.id.endsWith('-shadow'))
      css = value === 'none' ? 'none' : `var(--shadow-${value})`
    else css = `${value}${item.unit ?? ''}`
    values[`--${item.id}`] = css
  }
  Object.assign(values, {
    '--card-foreground': 'var(--foreground)',
    '--popover': 'var(--card)',
    '--popover-foreground': 'var(--foreground)',
    // 平台默认使用原始色值；自定义配色继续派生对应背景色。
    '--accent':
      resolvedValue(config, 'primary') === original.primary
        ? original.accent
        : 'color-mix(in srgb, var(--primary) 8%, white)',
    '--accent-foreground': 'var(--primary-hover)',
    '--secondary':
      resolvedValue(config, 'foreground') === original.foreground
        ? original.secondary
        : 'color-mix(in srgb, var(--foreground) 5%, white)',
    '--secondary-foreground': 'var(--foreground)',
    '--sidebar': 'var(--card)',
    '--sidebar-foreground': 'var(--foreground)',
    '--sidebar-accent': 'var(--accent)',
    '--sidebar-accent-foreground': 'var(--accent-foreground)',
    '--sidebar-border': 'var(--border)',
    '--sidebar-ring': 'var(--ring)',
    '--radius-sm': 'max(0px, calc(var(--radius) - 4px))',
    '--radius-md': 'max(0px, calc(var(--radius) - 2px))',
    '--radius-lg': 'var(--radius)',
    '--radius-xl': 'calc(var(--radius) + 4px)',
  })
  return values
}

export function exportCss(config: DesignConfig, bindings: string) {
  return `/* UIUX · 将 ds-preview 类添加到主题容器；浮层容器也需同样的类。 */\n.ds-preview {\n${Object.entries(
    cssVariables(config),
  )
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n')}\n}\n\n${bindings}`
}

export function contrastRatio(foreground: string, background: string) {
  const luminance = (hex: string) => {
    const channels = [1, 3, 5]
      .map((index) => parseInt(hex.slice(index, index + 2), 16) / 255)
      .map((value) =>
        value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
      )
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
  }
  const a = luminance(foreground),
    b = luminance(background)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}
