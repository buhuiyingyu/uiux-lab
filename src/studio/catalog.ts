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
  IconLayoutNavbar,
  IconSparkles,
  IconFiles,
} from '@tabler/icons-react'
import { definitions } from '@/design-system/foundations/config'

// 此处只维护菜单展示分组；正式组件身份、依赖和说明由组件 meta.json 维护。
const menu = [
  {
    id: 'button',
    label: '按钮',
    icon: IconLayersIntersect,
    tokens: ['button-', 'group-gap'],
  },
  {
    id: 'sidebar',
    label: '菜单 & 页面',
    icon: IconLayoutSidebar,
    tokens: ['sidebar-', 'menu-', 'page-', 'table-row-height', 'button-'],
  },
  {
    id: 'button-input',
    label: '输入组件',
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
    label: '图片卡片',
    icon: IconCarouselHorizontal,
    tokens: ['card-', 'list-', 'button-'],
  },
  {
    id: 'skill-card',
    label: '技能卡片',
    icon: IconSparkles,
    tokens: ['card-', 'button-'],
  },
  {
    id: 'file-list',
    label: '文件列表',
    icon: IconFiles,
    tokens: ['table-', 'button-', 'input-', 'drawer-', 'dialog-'],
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
  {
    id: 'tabs',
    label: 'Tab 页签',
    icon: IconLayoutNavbar,
    tokens: ['tabs-'],
  },
] as const

export const componentCatalog = menu.map((item) => ({
  ...item,
  description:
    registry.components.find((component) => component.id === item.id)
      ?.description ?? '输入框、下拉选择、多选、开关及日期数值组件。',
}))
export type ComponentId = (typeof componentCatalog)[number]['id']
export function findComponent(id?: string) {
  return componentCatalog.find((item) => item.id === id)
}
export function componentDefinitions(id: ComponentId) {
  const component = findComponent(id)!
  return definitions.filter(
    (item) =>
      // 旧方案仍可读取焦点参数，但全局无外圈规则不再提供这两个调节项。
      !['focus-width', 'focus-offset'].includes(item.id) &&
      (item.layer !== '组件' ||
        component.tokens.some((prefix) => item.id.startsWith(prefix))),
  )
}
