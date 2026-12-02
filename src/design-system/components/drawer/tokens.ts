import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'drawer-width',
    label: '抽屉宽度',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 400,
    min: 280,
    max: 640,
    step: 8,
    unit: 'px',
    source: '当前组件预览的尺寸映射',
    optionalImport: true,
  },
]
