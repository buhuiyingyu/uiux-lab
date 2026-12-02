import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'input-height',
    label: '输入框高度',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: null,
    inherit: 'control-default',
    offset: 0,
    min: 32,
    max: 64,
    step: 1,
    unit: 'px',
    source: '项目映射：继承 --control-default',
  },
  {
    id: 'input-radius',
    label: '输入框圆角',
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
]
