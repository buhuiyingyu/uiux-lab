import {
  defaultConfig,
  definitions,
  parseConfig,
  type DesignConfig,
} from './config.ts'

export const presets = [
  {
    // 保留原 ID，兼容已有方案与浏览器存储。
    id: 'muse',
    label: '平台默认',
    description: '平台颜色配置 · uiux-visual-system.html',
    color: '#4953f8',
  },
  {
    id: 'forest',
    label: '自然青绿',
    description: '自然、柔和的青绿配色',
    color: '#216b50',
  },
  {
    id: 'mono',
    label: '极简黑白',
    description: '克制、简洁的中性配色',
    color: '#27272a',
  },
] as const
export type PresetId = (typeof presets)[number]['id']
export const workbenchStorageKey = 'uiux-workbench-v1'
export function isPresetId(value: unknown): value is PresetId {
  return presets.some((preset) => preset.id === value)
}
export function presetConfig(id: PresetId): DesignConfig {
  const config = defaultConfig()
  if (id === 'forest')
    Object.assign(config.values, {
      'brand-600': '#216b50',
      'brand-700': '#18523d',
      'brand-800': '#103e2d',
      background: '#f3f8f5',
      foreground: '#1b3025',
      card: '#ffffff',
      border: '#d5e3da',
      input: '#789586',
      'muted-foreground': '#5f7368',
    })
  if (id === 'mono')
    Object.assign(config.values, {
      'brand-600': '#27272a',
      'brand-700': '#18181b',
      'brand-800': '#09090b',
      background: '#fafafa',
      foreground: '#18181b',
      card: '#ffffff',
      border: '#e4e4e7',
      input: '#a1a1aa',
      'muted-foreground': '#71717a',
    })
  return config
}
export type Workbench = {
  version: 1
  active: PresetId
  schemes: Record<PresetId, DesignConfig>
}
export function defaultWorkbench(): Workbench {
  return {
    version: 1,
    active: 'muse',
    schemes: {
      muse: presetConfig('muse'),
      forest: presetConfig('forest'),
      mono: presetConfig('mono'),
    },
  }
}

// 编辑、导入和重置共用此入口：配色只应用于目标方案，其余参数同步所有方案。
export function applyConfig(
  workbench: Workbench,
  target: PresetId,
  config: DesignConfig,
): Workbench {
  const shared = Object.fromEntries(
    definitions
      .filter((item) => item.kind !== 'color')
      .map((item) => [item.id, config.values[item.id]]),
  )
  const schemes = { ...workbench.schemes }
  for (const { id } of presets) {
    schemes[id] =
      id === target
        ? config
        : {
            ...schemes[id],
            values: { ...schemes[id].values, ...shared },
          }
  }
  return { ...workbench, schemes }
}

export function parseWorkbench(value: unknown): Workbench {
  if (!value || typeof value !== 'object') throw new Error('无效的工作台数据。')
  const data = value as Partial<Workbench>
  if (
    data.version !== 1 ||
    !isPresetId(data.active) ||
    !data.schemes ||
    typeof data.schemes !== 'object'
  )
    throw new Error('工作台版本或方案无效。')
  const workbench: Workbench = {
    version: 1,
    active: data.active,
    schemes: {
      muse: parseConfig(data.schemes.muse),
      forest: parseConfig(data.schemes.forest),
      mono: parseConfig(data.schemes.mono),
    },
  }
  // 旧方案可能保存了不同尺寸，以最后保存时选中的方案作为共享参数来源。
  return applyConfig(
    workbench,
    workbench.active,
    workbench.schemes[workbench.active],
  )
}
