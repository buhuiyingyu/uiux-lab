import type { TokenDefinition } from '../../foundations/types'

export const tokens: TokenDefinition[] = [
  {
    id: 'dialog-radius',
    label: '弹窗圆角',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: null,
    inherit: 'radius',
    offset: 8,
    min: 0,
    max: 40,
    step: 1,
    unit: 'px',
    source: '项目映射：继承 --radius + 8px',
  },
  {
    id: 'dialog-width',
    label: '弹窗宽度',
    group: 'component',
    layer: '组件',
    kind: 'number',
    default: 480,
    min: 320,
    max: 640,
    step: 8,
    unit: 'px',
    source: '项目预览默认值；窄屏自动限制在视口内',
  },
  {
    id: 'dialog-shadow',
    label: '弹窗阴影',
    group: 'effect',
    layer: '组件',
    kind: 'select',
    default: 'lg',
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
    source: '原文：对话框使用 lg 层级',
  },
]
