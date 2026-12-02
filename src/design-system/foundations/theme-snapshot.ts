import { parseConfig } from './config.ts'
import type { DesignConfig } from './types'
import { libraryVersion } from '../version.ts'

export function createThemeSnapshot(name: string, config: DesignConfig) {
  if (!name.trim()) throw new Error('主题名称不能为空。')
  return {
    kind: 'uiux-theme' as const,
    schemaVersion: 1 as const,
    libraryVersion,
    name: name.trim(),
    config: parseConfig(config),
  }
}

export function parseThemeSnapshot(value: unknown) {
  if (!value || typeof value !== 'object') throw new Error('无效的主题快照。')
  const data = value as Record<string, unknown>
  if (data.kind !== 'uiux-theme' || data.schemaVersion !== 1)
    throw new Error('不支持的主题快照格式。')
  if (data.libraryVersion !== libraryVersion)
    throw new Error(
      `主题需要组件库 ${String(data.libraryVersion)}，当前为 ${libraryVersion}。`,
    )
  if (typeof data.name !== 'string') throw new Error('主题缺少名称。')
  return createThemeSnapshot(data.name, parseConfig(data.config))
}

/** Keep existing version: 1 configuration exports importable. */
export function parseThemeFile(value: unknown): DesignConfig {
  if (value && typeof value === 'object' && 'kind' in value)
    return parseThemeSnapshot(value).config
  return parseConfig(value)
}
