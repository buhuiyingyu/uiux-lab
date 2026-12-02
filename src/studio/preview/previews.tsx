import type { ComponentType } from 'react'
import type { ComponentId } from '../catalog'
import type { PreviewProps } from '@/design-system/examples/types'
import { ButtonGroupPreview } from '@/design-system/components/button-group/examples'
import { SidebarPreview } from '@/design-system/components/sidebar/examples'
import { ButtonInputPreview } from './button-input'
import { DialogPreview } from '@/design-system/components/dialog/examples'
import { DrawerPreview } from '@/design-system/components/drawer/examples'
import { CardListPreview } from '@/design-system/components/card-list/examples'
import { AgentInputPreview } from '@/design-system/components/agent-input/examples'
import { TablePreview } from '@/design-system/components/table/examples'

const previews: Record<ComponentId, ComponentType<PreviewProps>> = {
  'button-group': ButtonGroupPreview,
  sidebar: SidebarPreview,
  'button-input': ButtonInputPreview,
  dialog: DialogPreview,
  drawer: DrawerPreview,
  'card-list': CardListPreview,
  'agent-input': AgentInputPreview,
  table: TablePreview,
}

export function PreviewContent({
  componentId,
  config,
}: PreviewProps & { componentId: ComponentId }) {
  const Component = previews[componentId]
  return <Component config={config} />
}
