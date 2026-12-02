import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'group-gap',
    label: '按钮组间距',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 0,
    min: 0,
    max: 16,
    step: 1,
    unit: 'px',
    source: '当前组件预览的尺寸映射',
    optionalImport: true,
  },
]
