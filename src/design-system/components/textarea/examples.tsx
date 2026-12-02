import { useId } from 'react'
import { Textarea } from './textarea'
import { Label } from '../label/label'
export function TextareaExample() {
  const id = useId()
  return (
    <div>
      <Label htmlFor={id}>说明</Label>
      <Textarea id={id} maxLength={4000} />
    </div>
  )
}
