import { Plus, Share2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DASH_PAGES, DASHBOARD, DashContent } from '@/features/dashnav/dashboard'
import { usePageTab } from '@/hooks/usePageTab'
import { cn } from '@/lib/utils'

import { DashMark } from './shared'

/**
 * Option D: sheet tabs along the bottom, like a spreadsheet workbook. The
 * top keeps only the dashboard's name; the pages sit at the bottom edge,
 * where a person who lives in Excel already looks for them. Suits a
 * dashboard built around a grid such as the Ledger.
 */
export function WorkbookTabsOption() {
  const [page, , hrefFor] = usePageTab(DASH_PAGES)
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-3 border-b px-6">
        <DashMark />
        <div className="min-w-0">
          <h1 className="truncate text-lg leading-tight font-semibold tracking-tight">{DASHBOARD.name}</h1>
          <p className="truncate text-xs text-muted-foreground">{DASHBOARD.blurb}</p>
        </div>
        <Button variant="outline" size="sm" className="ml-auto">
          <Share2 />
          <span className="hidden sm:inline">Share</span>
        </Button>
      </div>
      <DashContent page={page} hrefFor={hrefFor} />
      <nav
        aria-label={`${DASHBOARD.name} pages`}
        className="flex shrink-0 items-end gap-1 overflow-x-auto border-t bg-muted/70 px-3 pb-1.5 [&::-webkit-scrollbar]:hidden"
      >
        {DASH_PAGES.map((p) => {
          const on = p.id === page
          return (
            <a
              key={p.id}
              href={hrefFor(p.id)}
              aria-current={on ? 'page' : undefined}
              className={cn(
                'flex h-8 shrink-0 items-center gap-2 rounded-b-md border border-t-0 px-3 text-xs whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                on
                  ? '-mt-px border-border bg-card font-medium text-foreground shadow-elevation-1'
                  : 'border-transparent text-muted-foreground hover:bg-card/60 hover:text-foreground',
              )}
            >
              <p.icon className={cn('size-3.5', on && 'text-primary')} />
              {p.label}
            </a>
          )
        })}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="mb-0.5 size-7 text-muted-foreground" aria-label="Add a page">
              <Plus />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Add a page</TooltipContent>
        </Tooltip>
      </nav>
    </div>
  )
}
