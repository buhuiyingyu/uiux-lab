import { useId, useRef } from 'react'
import { IconArrowUp } from '@tabler/icons-react'
import { Button } from '../button/button'
import { Textarea } from '../textarea/textarea'
import { Label } from '../label/label'

export type AgentInputProps = {
  value: string
  onValueChange: (value: string) => void
  onSubmit: (value: string) => void
  prompts?: readonly string[]
  maxLength?: number
  disabled?: boolean
  busy?: boolean
  label?: string
  placeholder?: string
  error?: string
}

/** Controlled composer; API calls, pending state and clearing belong to the caller. */
export function AgentInput({
  value,
  onValueChange,
  onSubmit,
  prompts = [],
  maxLength = 4000,
  disabled = false,
  busy = false,
  label = '发送给智能体的内容',
  placeholder = '输入问题，或描述你想完成的任务…',
  error,
}: AgentInputProps) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const locked = disabled || busy
  return (
    <div className="min-w-0">
      <form
        data-slot="agent-input"
        aria-busy={busy}
        onSubmit={(event) => {
          event.preventDefault()
          if (!locked && value.trim() && value.length <= maxLength)
            onSubmit(value.trim())
        }}
      >
        <Label htmlFor={id} className="sr-only">
          {label}
        </Label>
        <Textarea
          ref={input}
          id={id}
          value={value}
          maxLength={maxLength}
          disabled={locked}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => onValueChange(event.target.value)}
        />
        <div className="flex items-center justify-between gap-3 border-t p-3">
          <span className="text-xs text-muted-foreground">
            {value.length} / {maxLength}
          </span>
          <Button
            type="submit"
            disabled={locked || !value.trim() || value.length > maxLength}
          >
            <IconArrowUp aria-hidden="true" />
            {busy ? '发送中…' : '发送'}
          </Button>
        </div>
      </form>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 text-sm text-destructive"
        >
          {error}
        </p>
      )}
      {prompts.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {prompts.map((prompt, index) => (
            <Button
              key={`${index}-${prompt}`}
              type="button"
              variant="outline"
              disabled={locked}
              onClick={() => {
                onValueChange(prompt.slice(0, maxLength))
                input.current?.focus()
              }}
            >
              {prompt}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
