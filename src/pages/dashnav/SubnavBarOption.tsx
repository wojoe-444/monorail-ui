import { Download, Share2 } from 'lucide-react'

import { PageTabs } from '@/components/layout/PageTabs'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DASH_PAGES, DASHBOARD, DashContent } from '@/features/dashnav/dashboard'
import { usePageTab } from '@/hooks/usePageTab'

import { DashMark } from './shared'

/**
 * Option A: one bar under the top bar holding the dashboard's name, its
 * pages as underline tabs and its actions, all on a single 44px line. The
 * top bar says which dashboard; this bar says which page of it.
 */
export function SubnavBarOption() {
  const [page, , hrefFor] = usePageTab(DASH_PAGES)
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-11 shrink-0 items-center gap-4 border-b bg-card/40 px-4 sm:px-6">
        <div className="flex shrink-0 items-center gap-2.5">
          <DashMark className="size-7 rounded-md" />
          <h1 className="hidden text-sm font-semibold tracking-tight whitespace-nowrap sm:block">{DASHBOARD.name}</h1>
        </div>
        <span className="h-5 w-px shrink-0 bg-border" aria-hidden />
        {/* -mb-px: the active tab's underline sits on the bar's bottom line. */}
        <PageTabs
          tabs={DASH_PAGES}
          variant="underline"
          sticky={false}
          aria-label={`${DASHBOARD.name} pages`}
          className="-mb-px min-w-0 flex-1 self-end"
        />
        <div className="flex shrink-0 items-center gap-1">
          {[
            { icon: Share2, label: 'Share' },
            { icon: Download, label: 'Export' },
          ].map(({ icon: Icon, label }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="size-8 text-muted-foreground" aria-label={label}>
                  <Icon />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">{label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
      <DashContent page={page} hrefFor={hrefFor} />
    </div>
  )
}
