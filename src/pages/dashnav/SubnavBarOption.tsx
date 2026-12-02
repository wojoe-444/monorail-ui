import { Download, Share2 } from 'lucide-react'

import { PageTabs } from '@/components/layout/PageTabs'
import { Button } from '@/components/ui/button'
import { DASH_PAGES, DASHBOARD, DashContent } from '@/features/dashnav/dashboard'
import { usePageTab } from '@/hooks/usePageTab'

import { DashMark } from './shared'

/**
 * Option A: a second bar under the top bar. The dashboard's name and actions
 * on one line, its pages as underline tabs on the next. The top bar says
 * which dashboard; this bar says which page of it.
 */
export function SubnavBarOption() {
  const [page, , hrefFor] = usePageTab(DASH_PAGES)
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 flex-col gap-3 border-b bg-card/40 px-6 pt-4">
        <div className="flex items-center gap-3">
          <DashMark />
          <div className="min-w-0">
            <h1 className="truncate text-lg leading-tight font-semibold tracking-tight">{DASHBOARD.name}</h1>
            <p className="truncate text-xs text-muted-foreground">{DASHBOARD.blurb}</p>
          </div>
          <div className="ml-auto flex shrink-0 gap-2">
            <Button variant="outline" size="sm">
              <Share2 />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button variant="outline" size="sm">
              <Download />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>
        <PageTabs tabs={DASH_PAGES} variant="underline" sticky={false} aria-label={`${DASHBOARD.name} pages`} />
      </div>
      <DashContent page={page} hrefFor={hrefFor} />
    </div>
  )
}
