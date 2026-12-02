import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'table-row-height',
    label: '表格行高',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 52,
    min: 36,
    max: 72,
    step: 1,
    unit: 'px',
    source: '当前组件预览的尺寸映射',
    optionalImport: true,
  },
]
