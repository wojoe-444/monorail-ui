import { useState } from 'react'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DASH_PAGES, DASHBOARD, DashContent, pageById } from '@/features/dashnav/dashboard'
import { usePageTab } from '@/hooks/usePageTab'
import { prefs } from '@/lib/prefs'
import { cn } from '@/lib/utils'

import { DashMark } from './shared'

const GROUPS = ['Explore', 'Analyse', 'Reference'] as const
const KEY = 'dashnav.sidebar.collapsed'

/**
 * Option B: the dashboard's own sidebar, inside the page. Pages in labelled
 * groups, the dashboard's name at the top, and a toggle that folds it to an
 * icon rail (remembered). On phones it is always the rail.
 */
export function SidebarOption() {
  const [page, , hrefFor] = usePageTab(DASH_PAGES)
  const [collapsed, setCollapsed] = useState(() => prefs.getItem(KEY) === 'true')
  const toggle = () => {
    prefs.setItem(KEY, String(!collapsed))
    setCollapsed(!collapsed)
  }
  const current = pageById(page)
  // Labels show only in the open sidebar and from md up.
  const label = collapsed ? 'hidden' : 'hidden md:inline'
  return (
    <div className="flex h-full min-h-0">
      <aside className={cn('flex shrink-0 flex-col border-r bg-card/40 transition-[width]', collapsed ? 'w-14' : 'w-14 md:w-60')}>
        <div
          className={cn(
            'flex h-14 shrink-0 items-center gap-2.5 border-b px-3',
            collapsed ? 'justify-center' : 'max-md:justify-center md:px-4',
          )}
        >
          <DashMark />
          <div className={cn('min-w-0', collapsed ? 'hidden' : 'hidden md:block')}>
            <div className="truncate text-sm leading-tight font-semibold">{DASHBOARD.name}</div>
            <div className="truncate text-[11px] text-muted-foreground">{DASH_PAGES.length} pages</div>
          </div>
        </div>
        <nav aria-label={`${DASHBOARD.name} pages`} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2 py-3">
          {GROUPS.map((g) => (
            <div key={g} className="flex flex-col gap-0.5">
              <div className={cn('px-2.5 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase', label)}>{g}</div>
              {DASH_PAGES.filter((p) => p.group === g).map((p) => {
                const on = p.id === page
                const link = (
                  <a
                    href={hrefFor(p.id)}
                    aria-current={on ? 'page' : undefined}
                    aria-label={p.label}
                    className={cn(
                      'flex h-9 items-center gap-2.5 rounded-md px-2.5 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      collapsed ? 'justify-center' : 'max-md:justify-center',
                      on
                        ? 'bg-primary-soft font-medium text-primary-soft-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <p.icon className="size-4 shrink-0" />
                    <span className={cn('truncate', label)}>{p.label}</span>
                  </a>
                )
                return (
                  <Tooltip key={p.id}>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent side="right" className={collapsed ? undefined : 'md:hidden'}>
                      {p.label}
                    </TooltipContent>
                  </Tooltip>
                )
              })}
            </div>
          ))}
        </nav>
        <div className="hidden shrink-0 border-t p-2 md:block">
          <Button
            variant="ghost"
            size="sm"
            className={cn('w-full text-muted-foreground', collapsed ? 'justify-center px-0' : 'justify-start')}
            onClick={toggle}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            {!collapsed && 'Collapse'}
          </Button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b px-6">
          <h1 className="truncate text-lg font-semibold tracking-tight">{current.label}</h1>
          <p className="hidden truncate text-sm text-muted-foreground lg:block">{current.description}</p>
        </div>
        <DashContent page={page} hrefFor={hrefFor} />
      </div>
    </div>
  )
}
