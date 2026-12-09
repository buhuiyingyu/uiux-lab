import { ToggleGroup, ToggleGroupItem } from './toggle-group'

export function ToggleGroupExample() {
  return (
    <ToggleGroup
      aria-label="时间范围"
      variant="outline"
      spacing={0}
      defaultValue={['本周']}
    >
      {['今天', '本周', '本月'].map((value) => (
        <ToggleGroupItem key={value} value={value}>
          {value}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
