export type TokenValue = string | number | null
export type TokenDefinition = {
  id: string
  label: string
  group: 'color' | 'type' | 'space' | 'component' | 'effect'
  layer: '基础' | '语义' | '组件'
  kind: 'color' | 'number' | 'select'
  default: TokenValue
  inherit?: string
  offset?: number
  min?: number
  max?: number
  step?: number
  unit?: string
  options?: { value: string; label: string }[]
  source: string
  optionalImport?: boolean
}

export type DesignConfig = { version: 1; values: Record<string, TokenValue> }
