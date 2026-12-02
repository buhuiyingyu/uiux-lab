import {
  IconRobot,
  IconColumns2,
  IconCarouselHorizontal,
  IconLayersIntersect,
  IconPointer,
  IconLayoutSidebar,
  IconLayoutSidebarRight,
  IconTable,
} from '@tabler/icons-react'
import { definitions } from '@/styles/configurable/tokens'

// 确认新组件后，在此追加目录项，并在 component-preview 中注册原生组件示例。
export const componentCatalog = [
  {
    id: 'button-group',
    label: '按钮组',
    english: 'Button Group',
    icon: IconLayersIntersect,
    description: '将相关操作组织在一起，保持清晰的操作层级。',
    tokens: ['button-', 'group-gap'],
  },
  {
    id: 'sidebar',
    label: '左侧菜单',
    english: 'Sidebar',
    icon: IconLayoutSidebar,
    description: '用分组、当前项与清晰的标签组织导航。',
    tokens: ['sidebar-', 'menu-row-height', 'button-'],
  },
  {
    id: 'button-input',
    label: '按钮 & 输入框',
    english: 'Button & Input',
    icon: IconPointer,
    description: '查看按钮变体、输入状态与真实表单反馈。',
    tokens: ['button-', 'input-'],
  },
  {
    id: 'dialog',
    label: '弹窗',
    english: 'Dialog',
    icon: IconColumns2,
    description: '在聚焦的上下文中完成一个简短任务。',
    tokens: ['dialog-', 'button-', 'input-'],
  },
  {
    id: 'drawer',
    label: '抽屉',
    english: 'Sheet',
    icon: IconLayoutSidebarRight,
    description: '保留页面上下文，展开侧边详情与操作。',
    tokens: ['drawer-', 'dialog-shadow', 'button-', 'input-'],
  },
  {
    id: 'card-list',
    label: '卡片列表',
    english: 'Card List',
    icon: IconCarouselHorizontal,
    description: '让内容、状态与操作在统一的卡片节奏中呈现。',
    tokens: ['card-', 'list-gap', 'button-'],
  },
  {
    id: 'agent-input',
    label: '智能体输入框',
    english: 'Agent Composer',
    icon: IconRobot,
    description: '组合文本输入、快捷提示与发送操作。',
    tokens: ['composer-', 'input-', 'button-'],
  },
  {
    id: 'table',
    label: 'Table',
    english: 'Data Table',
    icon: IconTable,
    description: '在有序的行列中查看、筛选与排序内容。',
    tokens: ['table-', 'button-', 'input-'],
  },
] as const
export type ComponentId = (typeof componentCatalog)[number]['id']
export function findComponent(id?: string) {
  return componentCatalog.find((item) => item.id === id)
}
export function componentDefinitions(id: ComponentId) {
  const component = findComponent(id)!
  return definitions.filter(
    (item) =>
      item.layer !== '组件' ||
      component.tokens.some((prefix) => item.id.startsWith(prefix)),
  )
}
