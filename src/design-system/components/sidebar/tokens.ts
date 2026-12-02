import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'sidebar-width',
    label: '菜单宽度',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 208,
    min: 160,
    max: 280,
    step: 8,
    unit: 'px',
    source: '当前组件预览的尺寸映射',
    optionalImport: true,
  },
  {
    id: 'menu-row-height',
    label: '菜单行高',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 40,
    min: 32,
    max: 56,
    step: 1,
    unit: 'px',
    source: '当前组件预览的尺寸映射',
    optionalImport: true,
  },
]
