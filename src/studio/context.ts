import { createContext, useContext } from 'react'
import type {
  DesignConfig,
  TokenValue,
} from '@/design-system/foundations/config'
import type { PresetId } from '@/design-system/foundations/presets'
export const DesignSystemContext = createContext<{
  config: DesignConfig
  schemes: Record<PresetId, DesignConfig>
  preset: PresetId
  baseline: DesignConfig
  switchPreset: (id: PresetId) => void
  setValue: (id: string, value: TokenValue) => void
  replaceConfig: (config: DesignConfig) => void
  reset: () => void
  save: () => void
  message: string
  announce: (message: string) => void
  dirty: boolean
} | null>(null)
export function useDesignSystem() {
  const context = useContext(DesignSystemContext)
  if (!context) throw new Error('Missing DesignSystemProvider')
  return context
}
