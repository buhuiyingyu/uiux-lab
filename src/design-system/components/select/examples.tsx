import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from './select'
const items = [
  { value: 'draft', label: '草稿' },
  { value: 'active', label: '进行中' },
]
export function SelectExample() {
  return (
    <Select items={items} defaultValue="draft">
      <SelectTrigger aria-label="项目状态">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
