import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'card-padding',
    label: '卡片内边距',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: null,
    inherit: 'space-6',
    offset: 0,
    min: 8,
    max: 48,
    step: 1,
    unit: 'px',
    source: '项目映射：继承 --space-6',
  },
  {
    id: 'card-radius',
    label: '卡片圆角',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: null,
    inherit: 'radius',
    offset: 4,
    min: 0,
    max: 40,
    step: 1,
    unit: 'px',
    source: '项目映射：继承 --radius + 4px',
  },
  {
    id: 'card-shadow',
    label: '卡片阴影',
    group: 'effect',
    layer: '组件',
    kind: 'select',
    default: 'none',
    options: [
      {
        value: 'none',
        label: '无阴影',
      },
      {
        value: 'xs',
        label: 'XS 阴影',
      },
      {
        value: 'sm',
        label: 'SM 阴影',
      },
      {
        value: 'md',
        label: 'MD 阴影',
      },
      {
        value: 'lg',
        label: 'LG 阴影',
      },
    ],
    source: '原文：普通卡片默认无阴影；阴影取自 --shadow-*',
  },
]
