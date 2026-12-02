import { cn } from '@/lib/utils'
import { DASHBOARD } from '@/features/dashnav/dashboard'

/** The dashboard's mark: its icon on a tinted tile. */
export function DashMark({ className }: { className?: string }) {
  return (
    <span
      className={cn('flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary-soft-foreground', className)}
      aria-hidden
    >
      <DASHBOARD.icon className="size-4" />
    </span>
  )
}

/** True while focus is in a text field, where page shortcuts must not fire. */
export function typing(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null
  return !!t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName))
}
