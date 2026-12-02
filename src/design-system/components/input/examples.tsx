import { useId } from 'react'
import { Input } from './input'
import { Label } from '../label/label'
export function InputExample() {
  const id = useId()
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>项目名称</Label>
      <Input id={id} placeholder="为项目命名" />
    </div>
  )
}
