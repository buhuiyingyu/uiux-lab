import reference from '../../../references/visual-system.json' with { type: 'json' }
import type { TokenDefinition } from './types'
import { tokens as button } from '../components/button/tokens.ts'
import { tokens as input } from '../components/input/tokens.ts'
import { tokens as card } from '../components/card/tokens.ts'
import { tokens as dialog } from '../components/dialog/tokens.ts'
import { tokens as button_group } from '../components/button-group/tokens.ts'
import { tokens as sidebar } from '../components/sidebar/tokens.ts'
import { tokens as drawer } from '../components/drawer/tokens.ts'
import { tokens as card_list } from '../components/card-list/tokens.ts'
import { tokens as agent_input } from '../components/agent-input/tokens.ts'
import { tokens as table } from '../components/table/tokens.ts'
import { tokens as tabs } from '../components/tabs/tokens.ts'
export { reference }
export const groups = [
  {
    id: 'color',
    label: '颜色与角色',
    description: '品牌色和语义色；修改品牌色会同步到继承它的组件。',
  },
  {
    id: 'type',
    label: '字体与排版',
    description: '正文、组件文字和标题分别设置，保留阅读层级。',
  },
  {
    id: 'space',
    label: '空间与尺寸',
    description: '定义通用尺度，组件默认继承这些数值。',
  },
  {
    id: 'component',
    label: '组件覆盖',
    description: '单独调整组件；点击恢复按钮可重新继承全局参数。',
  },
  {
    id: 'effect',
    label: '阴影与动效',
    description: '统一层级、焦点和过渡时长。系统减少动效偏好优先。',
  },
] as const

const original = reference.tokens as Record<string, string>
const semanticColorDefaults: Record<string, string> = {
  success: '#00b42a',
  destructive: '#f53f3f',
  warning: '#f77234',
}
const novaDefaults: Record<string, number> = {
  radius: 6,
  'control-default': 32,
  'space-2': 6,
  'space-6': 16,
}
const typographyDefaults: Record<string, number> = {
  'text-control-small': 12.8,
  'text-touch-min': 16,
  'leading-control': 20,
  'leading-compact': 16,
  'leading-base': 24,
  'leading-none': 1,
  'leading-snug': 1.375,
}
function numberDefault(id: string) {
  return (
    novaDefaults[id] ??
    typographyDefaults[id] ??
    parseFloat(original[id]) * (original[id].endsWith('rem') ? 16 : 1)
  )
}
function color(id: string, label: string, inherit?: string): TokenDefinition {
  return {
    id,
    label,
    group: 'color',
    layer: id.startsWith('brand-') ? '基础' : '语义',
    kind: 'color',
    default: inherit ? null : (semanticColorDefaults[id] ?? original[id]),
    inherit,
    source:
      id in semanticColorDefaults
        ? '用户确认：Arco 色板截图 https://arco.design/palette/list'
        : `原文 --${id}`,
  }
}
function number(
  id: string,
  label: string,
  group: TokenDefinition['group'],
  min: number,
  max: number,
  unit = 'px',
  step = 1,
): TokenDefinition {
  return {
    id,
    label,
    group,
    layer: '基础',
    kind: 'number',
    default: numberDefault(id),
    min,
    max,
    step,
    unit,
    source:
      id in novaDefaults
        ? `Nova 默认值：--${id}`
        : id in typographyDefaults
          ? `全局排版：保留现有组件默认值 --${id}`
          : `原文 --${id}`,
  }
}

export const definitions: TokenDefinition[] = [
  color('brand-600', '品牌主色'),
  color('brand-700', '品牌悬停色'),
  color('brand-800', '品牌按下色'),
  color('primary', '主要操作', 'brand-600'),
  color('primary-hover', '主要操作 · 悬停', 'brand-700'),
  color('primary-active', '主要操作 · 按下', 'brand-800'),
  {
    ...color('active', 'Active 选中背景', 'primary'),
    optionalImport: true,
    source: '选中状态背景，默认继承品牌浅色，可独立覆盖',
  },
  color('primary-foreground', '主要操作文字'),
  color('ring', '焦点颜色', 'primary'),
  {
    ...color('background', '页面背景'),
    default: '#ffffff',
    source: '用户确认：页面背景使用纯白色',
  },
  color('card', '卡片背景'),
  color('foreground', '正文颜色'),
  color('muted-foreground', '辅助文字'),
  color('border', '分隔边界'),
  color('input', '输入框边界'),
  color('destructive', '错误颜色'),
  color('success', '成功颜色'),
  color('warning', '警告颜色'),
  {
    id: 'font-sans',
    label: '字体方案',
    group: 'type',
    layer: '基础',
    kind: 'select',
    default: 'system',
    options: [
      { value: 'system', label: '系统无衬线' },
      { value: 'geist', label: 'Geist 优先 / 系统回退' },
    ],
    source: '参考字体栈；未嵌入字体文件，使用本机可用字体',
  },
  number('text-heading-2', '模块标题', 'type', 18, 36),
  number('text-body', '正文字号', 'type', 14, 22),
  number('leading-body', '正文行高', 'type', 24, 40),
  number('text-ui', '控件字号', 'type', 12, 18),
  {
    ...number('text-caption', '辅助字号', 'type', 10, 16),
    optionalImport: true,
  },
  {
    id: 'text-small',
    label: '小字字号',
    group: 'type',
    layer: '基础',
    kind: 'number',
    default: 10,
    min: 10,
    max: 14,
    step: 1,
    unit: 'px',
    optionalImport: true,
    source: '用户新增：10px 小字字号',
  },
  number('font-weight-medium', '控件字重', 'type', 400, 700, '', 100),
  ...[
    number('text-heading-3', '小标题字号', 'type', 16, 28),
    number('text-control-small', '紧凑控件字号', 'type', 10, 18, 'px', 0.1),
    number('text-touch-min', '移动输入最小字号', 'type', 16, 22),
    number('font-weight-regular', '常规字重', 'type', 100, 900, '', 100),
    number('font-weight-semibold', '半粗字重', 'type', 400, 900, '', 100),
    number('leading-ui', '控件文字行高', 'type', 16, 36),
    number('leading-caption', '辅助文字行高', 'type', 12, 30),
    number('leading-control', '标准控件行高', 'type', 16, 36),
    number('leading-compact', '紧凑控件行高', 'type', 12, 30),
    number('leading-base', '基础文字行高', 'type', 16, 40),
    number('leading-none', '单行标签行高（倍数）', 'type', 1, 2, '', 0.1),
    number('leading-snug', '紧凑标题行高（倍数）', 'type', 1, 2, '', 0.025),
  ].map((item) => ({ ...item, optionalImport: true })),
  {
    id: 'font-weight-bold',
    label: '加粗字重',
    group: 'type',
    layer: '基础',
    kind: 'number',
    default: 700,
    min: 400,
    max: 900,
    step: 100,
    unit: '',
    optionalImport: true,
    source: '用户确认：全局加粗字重，保持弹窗现有视觉效果',
  },
  {
    id: 'leading-heading',
    label: '标题行高（倍数）',
    group: 'type',
    layer: '基础',
    kind: 'number',
    default: 1.4,
    min: 1,
    max: 2,
    step: 0.1,
    unit: '',
    optionalImport: true,
    source: '用户确认：全局标题行高，保持弹窗现有视觉效果',
  },
  {
    id: 'leading-description',
    label: '说明行高（倍数）',
    group: 'type',
    layer: '基础',
    kind: 'number',
    default: 1.6,
    min: 1,
    max: 2.5,
    step: 0.1,
    unit: '',
    optionalImport: true,
    source: '用户确认：全局说明行高，保持弹窗现有视觉效果',
  },
  number('radius', '基础圆角', 'space', 0, 24),
  number('space-2', '元素间距', 'space', 4, 16),
  number('space-4', '标准间距', 'space', 8, 32),
  number('space-6', '模块间距', 'space', 16, 40),
  number('control-default', '标准控件高度', 'space', 32, 56),
  number('icon-control', '控件图标', 'space', 14, 24),
  number('duration-base', '过渡时长', 'effect', 0, 400, 'ms', 10),
  number('focus-width', '焦点宽度', 'effect', 2, 4),
  number('focus-offset', '焦点偏移', 'effect', 2, 6),
  ...button,
  ...input,
  ...card,
  ...dialog,
  ...button_group,
  ...sidebar,
  ...drawer,
  ...card_list,
  ...agent_input,
  ...table,
  ...tabs,
]
