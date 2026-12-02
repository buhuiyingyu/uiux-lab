import type { ReactNode } from 'react'

export function Feedback({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="preview-label preview-muted mt-6 min-h-6 break-words"
    >
      {children}
    </p>
  )
}
