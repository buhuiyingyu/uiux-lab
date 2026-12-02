import registry from '../../registry/components.json'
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
import { definitions } from '@/design-system/foundations/config'

// 此处只维护菜单展示分组；正式组件身份、依赖和说明由组件 meta.json 维护。
const menu = [
  {
    id: 'button-group',
    label: '按钮组',
    icon: IconLayersIntersect,
    tokens: ['button-', 'group-gap'],
  },
  {
    id: 'sidebar',
    label: '左侧菜单',
    icon: IconLayoutSidebar,
    tokens: ['sidebar-', 'menu-row-height', 'button-'],
  },
  {
    id: 'button-input',
    label: '按钮 & 输入框',
    icon: IconPointer,
    tokens: ['button-', 'input-'],
  },
  {
    id: 'dialog',
    label: '弹窗',
    icon: IconColumns2,
    tokens: ['dialog-', 'button-', 'input-'],
  },
  {
    id: 'drawer',
    label: '抽屉',
    icon: IconLayoutSidebarRight,
    tokens: ['drawer-', 'dialog-shadow', 'button-', 'input-'],
  },
  {
    id: 'card-list',
    label: '卡片列表',
    icon: IconCarouselHorizontal,
    tokens: ['card-', 'list-gap', 'button-'],
  },
  {
    id: 'agent-input',
    label: '智能体输入框',
    icon: IconRobot,
    tokens: ['composer-', 'input-', 'button-'],
  },
  {
    id: 'table',
    label: 'Table',
    icon: IconTable,
    tokens: ['table-', 'button-', 'input-'],
  },
] as const

export const componentCatalog = menu.map((item) => ({
  ...item,
  description:
    registry.components.find((component) => component.id === item.id)
      ?.description ?? '按钮和输入框的组合演示。',
}))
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
