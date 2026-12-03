import { Label } from './label'
import { useId } from 'react'
export function LabelExample() {
  const id = useId()
  return (
    <Label htmlFor={id}>
      名称
      <input id={id} autoComplete="off" />
    </Label>
  )
}
