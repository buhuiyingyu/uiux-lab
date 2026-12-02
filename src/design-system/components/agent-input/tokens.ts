import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'composer-height',
    label: '智能体输入高度',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 140,
    min: 96,
    max: 280,
    step: 4,
    unit: 'px',
    source: '当前组件预览的尺寸映射',
    optionalImport: true,
  },
]
