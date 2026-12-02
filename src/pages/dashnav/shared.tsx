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
