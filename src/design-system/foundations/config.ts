import { definitions, reference } from './tokens.ts'
import type { DesignConfig, TokenValue } from './types'
export { definitions, groups, reference } from './tokens.ts'
export type { DesignConfig, TokenDefinition, TokenValue } from './types'
const original = reference.tokens as Record<string, string>
// 已统一为公共样式的旧参数仅在读取旧方案时忽略，不再保存或导出。
const retiredParameters = [
  'font-sans',
  'button-height',
  'input-height',
  'tabs-text-color',
  'list-selected-border-color',
  'list-selected-border-width',
  'list-description-display',
  'list-detail-display',
  'list-title-lines',
  'list-description-lines',
]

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
      (key) =>
        !retiredParameters.includes(key) &&
        !definitions.some((item) => item.id === key),
    )
  )
    throw new Error('配置包含未知参数。')
  const clean = defaultConfig()
  for (const item of definitions) {
    if (!Object.hasOwn(values, item.id) && item.optionalImport) continue
    // 兼容旧版方形选项，圆角改为跟随全局样式。
    const value =
      item.id === 'list-check-radius' && values[item.id] === '0px'
        ? 'var(--radius)'
        : values[item.id]
    // 旧版图文间距为 null（继承内边距），迁移为新的紧凑默认值。
    if (item.id === 'list-image-text-gap' && value === null) continue
    // 旧版自由颜色统一迁移到主要文字颜色，保留其他方案参数。
    if (
      item.id === 'tabs-hover-color' &&
      (value === null ||
        (typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)))
    )
      continue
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
  // 合并旧版操作色覆盖到品牌色，统一编辑入口并保留实际操作颜色。
  for (const [alias, brand] of [
    ['primary', 'brand-600'],
    ['primary-hover', 'brand-700'],
    ['primary-active', 'brand-800'],
  ]) {
    if (clean.values[alias] !== null) {
      clean.values[brand] = clean.values[alias]
      clean.values[alias] = null
    }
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
  // 选中背景默认使用品牌浅色，与 --accent 保持相同的派生规则。
  if (id === 'active') {
    if (inherited === original.primary) return original.accent
    const hex = String(inherited)
    return `#${[1, 3, 5]
      .map((index) =>
        Math.round(
          parseInt(hex.slice(index, index + 2), 16) * 0.08 + 255 * 0.92,
        )
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')}`
  }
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
    if (value === null && item.id === 'active') css = 'var(--accent)'
    else if (value === null)
      css = item.offset
        ? `calc(var(--${item.inherit}) + ${item.offset}px)`
        : `var(--${item.inherit})`
    else if (item.id.endsWith('-shadow'))
      css = value === 'none' ? 'none' : `var(--shadow-${value})`
    else css = `${value}${item.unit ?? ''}`
    values[`--${item.id}`] = css
  }
  Object.assign(values, {
    '--font-sans':
      '"Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
    // Tailwind 文字工具类与组件 CSS 共用排版变量，保留原有默认行高比例。
    '--text-xs': 'var(--text-caption)',
    '--text-xs--line-height':
      'calc(var(--leading-compact) / var(--text-caption))',
    '--text-sm': 'var(--text-ui)',
    '--text-sm--line-height': 'calc(var(--leading-control) / var(--text-ui))',
    '--text-base': 'var(--text-body)',
    '--text-base--line-height': 'calc(var(--leading-base) / var(--text-body))',
    '--text-xl': 'var(--text-heading-3)',
    '--text-xl--line-height':
      'calc(var(--leading-heading-3) / var(--text-heading-3))',
    '--text-2xl': 'var(--text-heading-2)',
    '--text-2xl--line-height':
      'calc(var(--leading-heading-2) / var(--text-heading-2))',
    '--font-weight-normal': 'var(--font-weight-regular)',
    '--button-height': 'var(--control-default)',
    '--input-height': 'var(--control-default)',
    '--uiux-sidebar-width': values['--sidebar-width'],
    '--uiux-sidebar-collapsed-width': values['--sidebar-collapsed-width'],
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
    '--radius-xs': 'var(--radius)',
    '--radius-sm': 'var(--radius)',
    '--radius-md': 'var(--radius)',
    '--radius-lg': 'var(--radius)',
    '--radius-xl': 'var(--radius)',
    '--radius-2xl': 'var(--radius)',
    '--radius-3xl': 'var(--radius)',
    '--radius-4xl': 'var(--radius)',
  })
  return values
}

export function exportCss(config: DesignConfig, bindings: string) {
  return `/* UIUX · 将 uiux-theme 类添加到主题容器；浮层容器也需同样的类。 */\n.uiux-theme {\n${Object.entries(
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
