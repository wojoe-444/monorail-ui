import { Plus, Share2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DASH_PAGES, DASHBOARD, DashContent } from '@/features/dashnav/dashboard'
import { usePageTab } from '@/hooks/usePageTab'
import { cn } from '@/lib/utils'

import { DashMark } from './shared'

/**
 * Option D: workbook tabs at the top, right under the top bar. The
 * dashboard's name sits at the left of a strip of sheet tabs; the open tab
 * shares the page's surface and steps down onto it, so it reads as the
 * front sheet of a workbook. Inactive tabs are filled, like sheets behind.
 */
export function WorkbookTabsOption() {
  const [page, , hrefFor] = usePageTab(DASH_PAGES)
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-11 shrink-0 items-end gap-3 border-b px-3 sm:px-4">
        <div className="flex h-full shrink-0 items-center gap-2.5 pr-1">
          <DashMark className="size-7 rounded-md" />
          <h1 className="hidden text-sm font-semibold tracking-tight whitespace-nowrap md:block">{DASHBOARD.name}</h1>
        </div>
        <nav
          aria-label={`${DASHBOARD.name} pages`}
          className="flex min-w-0 flex-1 items-end gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden"
        >
          {DASH_PAGES.map((p) => {
            const on = p.id === page
            return (
              <a
                key={p.id}
                href={hrefFor(p.id)}
                aria-current={on ? 'page' : undefined}
                className={cn(
                  'relative flex shrink-0 items-center gap-2 rounded-t-lg border border-b-0 px-3.5 text-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
                  on
                    ? // One pixel taller than its neighbours and pulled over the strip's bottom line, so it joins the sheet below.
                      '-mb-px h-[calc(2.25rem+1px)] border-border bg-card font-medium text-foreground'
                    : 'h-8 border-transparent bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                )}
              >
                <p.icon className={cn('size-4', on ? 'text-primary' : 'opacity-80')} />
                {p.label}
              </a>
            )
          })}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="mb-0.5 size-7 shrink-0 text-muted-foreground" aria-label="Add a page">
                <Plus />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Add a page</TooltipContent>
          </Tooltip>
        </nav>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="mb-1.5 size-8 shrink-0 text-muted-foreground" aria-label="Share">
              <Share2 />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Share</TooltipContent>
        </Tooltip>
      </div>
      {/* The sheet: the same surface as the open tab. */}
      <div className="flex min-h-0 flex-1 flex-col bg-card">
        <DashContent page={page} hrefFor={hrefFor} />
      </div>
    </div>
  )
}
