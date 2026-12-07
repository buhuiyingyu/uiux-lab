import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'button-radius',
    label: '按钮圆角',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: null,
    inherit: 'radius',
    offset: 0,
    min: 0,
    max: 32,
    step: 1,
    unit: 'px',
    source: '项目映射：继承 --radius',
  },
  {
    id: 'button-padding-x',
    label: '按钮水平内边距',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: null,
    inherit: 'space-2',
    offset: 4,
    min: 8,
    max: 40,
    step: 1,
    unit: 'px',
    source: '项目映射：继承 --space-2 + 4px',
  },
]
