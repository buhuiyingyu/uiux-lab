import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'list-gap',
    label: '卡片列表间距',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 16,
    min: 8,
    max: 40,
    step: 1,
    unit: 'px',
    source: '当前组件预览的尺寸映射',
    optionalImport: true,
  },
]
