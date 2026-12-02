import type { ReactNode } from 'react'
import { Circle, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { usePageTab, type PageTab } from '@/hooks/usePageTab'
import { cn } from '@/lib/utils'

import type { IconComponent } from './nav'

interface WorkbookTabsProps {
  /** The dashboard's pages. The first is the default; the active one is `?tab=` in the URL (read it with `usePageTab(tabs)`). */
  tabs: PageTab[]
  /** The dashboard's name, at the left of the tabs. Rendered as the page's `h1`. */
  title: string
  /** The dashboard's icon, on a tinted tile before the name. */
  icon?: IconComponent
  /** Small controls at the right end of the strip, e.g. ghost icon buttons for Share or Export. */
  actions?: ReactNode
  /** Shows a + after the last tab that calls this (e.g. to add a page). */
  onAdd?: () => void
  /** Tooltip and label for the + button. */
  addLabel?: string
  /** The open page's content. It fills the sheet, a flex column; scroll inside it (`min-h-0 flex-1 overflow-y-auto`). */
  children: ReactNode
  className?: string
}

/**
 * A dashboard with several pages, laid out as a workbook: one strip right
 * under the top bar with the dashboard's name, its pages as sheet tabs and
 * its actions, then the open page as the sheet. The open tab shares the
 * sheet's surface and steps onto it; the others are filled, like sheets
 * behind. Made for top-navigation themes, where the top bar moves between
 * dashboards and this moves between one dashboard's pages.
 *
 * Use it on a `layout: 'full'` page, as the page's only child:
 *
 *   const TABS: PageTab[] = [{ id: 'overview', label: 'Overview', icon: LayoutDashboard }, ...]
 *   export function SalesPage() {
 *     const [tab] = usePageTab(TABS)
 *     return (
 *       <WorkbookTabs title="Sales" icon={BarChart3} tabs={TABS}>
 *         <div className="min-h-0 flex-1 overflow-y-auto p-6">{tab === 'overview' ? <Overview /> : <Pipeline />}</div>
 *       </WorkbookTabs>
 *     )
 *   }
 *
 * Tabs are real links, so each page is linkable and back / forward works.
 * Too many tabs for the width scroll sideways.
 */
export function WorkbookTabs({
  tabs,
  title,
  icon: Icon = Circle,
  actions,
  onAdd,
  addLabel = 'Add a page',
  children,
  className,
}: WorkbookTabsProps) {
  const [active, , hrefFor] = usePageTab(tabs)
  return (
    <div className={cn('flex h-full min-h-0 flex-col', className)}>
      <div className="flex h-11 shrink-0 items-end gap-3 border-b px-3 sm:px-4">
        <div className="flex h-full shrink-0 items-center gap-2.5 pr-1">
          <span
            className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary-soft-foreground"
            aria-hidden
          >
            <Icon className="size-4" />
          </span>
          <h1 className="hidden text-sm font-semibold tracking-tight whitespace-nowrap md:block">{title}</h1>
        </div>
        <nav aria-label={`${title} pages`} className="flex min-w-0 flex-1 items-end gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden">
          {tabs.map((tab) => {
            const on = tab.id === active
            const TabIcon = tab.icon
            return (
              <a
                key={tab.id}
                href={hrefFor(tab.id)}
                aria-current={on ? 'page' : undefined}
                className={cn(
                  'relative flex shrink-0 items-center gap-2 rounded-t-lg border border-b-0 px-3.5 text-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
                  on
                    ? // One pixel taller than the others and pulled over the strip's bottom line, so it joins the sheet below.
                      '-mb-px h-[calc(2.25rem+1px)] border-border bg-card font-medium text-foreground'
                    : 'h-8 border-transparent bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                )}
              >
                {TabIcon && <TabIcon className={cn('size-4', on ? 'text-primary' : 'opacity-80')} />}
                {tab.label}
                {tab.count !== undefined && (
                  <span className="rounded-full bg-muted px-1.5 text-xs text-muted-foreground tabular-nums">{tab.count}</span>
                )}
              </a>
            )
          })}
          {onAdd && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="mb-0.5 size-7 shrink-0 text-muted-foreground"
                  aria-label={addLabel}
                  onClick={onAdd}
                >
                  <Plus />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">{addLabel}</TooltipContent>
            </Tooltip>
          )}
        </nav>
        {actions && <div className="mb-1.5 flex shrink-0 items-center gap-1">{actions}</div>}
      </div>
      {/* The sheet: the same surface as the open tab. */}
      <div className="flex min-h-0 flex-1 flex-col bg-card">{children}</div>
    </div>
  )
}
