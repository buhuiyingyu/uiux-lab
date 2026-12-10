import type { ComponentType } from 'react'
import type { ComponentId } from '../catalog'
import type { PreviewProps } from '@/design-system/examples/types'
import { ButtonsPreview } from './buttons'
import { SidebarPreview } from '@/design-system/components/sidebar/examples'
import { ButtonInputPreview } from './button-input'
import { DialogPreview } from '@/design-system/components/dialog/examples'
import { DrawerPreview } from '@/design-system/components/drawer/examples'
import { CardListPreview } from '@/design-system/components/card-list/examples'
import { SkillCardPreview } from '@/design-system/components/skill-card/examples'
import { AgentInputPreview } from '@/design-system/components/agent-input/examples'
import { TablePreview } from '@/design-system/components/table/examples'
import { FileListPreview } from '@/design-system/components/file-list/examples'
import { TabsPreview } from '@/design-system/components/tabs/examples'

const previews: Record<ComponentId, ComponentType<PreviewProps>> = {
  button: ButtonsPreview,
  sidebar: SidebarPreview,
  'button-input': ButtonInputPreview,
  dialog: DialogPreview,
  drawer: DrawerPreview,
  'card-list': CardListPreview,
  'skill-card': SkillCardPreview,
  'agent-input': AgentInputPreview,
  table: TablePreview,
  'file-list': FileListPreview,
  tabs: TabsPreview,
}

export function PreviewContent({
  componentId,
  config,
  staticPreview,
}: PreviewProps & { componentId: ComponentId }) {
  const Component = previews[componentId]
  return <Component config={config} staticPreview={staticPreview} />
}
