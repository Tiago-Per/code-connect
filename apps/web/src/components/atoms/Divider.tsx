import type { ReactNode } from 'react'

export default function Divider({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-sm text-offwhite" role="separator">
      <span className="h-px flex-1 bg-muted" />
      {children}
      <span className="h-px flex-1 bg-muted" />
    </div>
  )
}
