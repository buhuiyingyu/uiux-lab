import * as React from 'react'
import { Input as InputPrimitive } from '@base-ui/react/input'
import { cn } from 'cn'

function Input({
  className,
  type,
  size = 'default',
  ...props
}: Omit<React.ComponentProps<'input'>, 'size'> & {
  size?: 'sm' | 'default' | 'lg' | number
}) {
  return (
    <InputPrimitive
      type={type}
      autoComplete="off"
      data-slot="input"
      data-size={typeof size === 'number' ? 'default' : size}
      size={typeof size === 'number' ? size : undefined}
      className={cn(
        'data-[size=default]:h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50',
        size === 'sm' && 'h-7',
        size === 'lg' && 'h-10',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
