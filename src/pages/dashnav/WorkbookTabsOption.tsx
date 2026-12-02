import { Share2 } from 'lucide-react'

import { WorkbookTabs } from '@/components/layout/WorkbookTabs'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DASH_PAGES, DASHBOARD, DashContent } from '@/features/dashnav/dashboard'
import { usePageTab } from '@/hooks/usePageTab'

/**
 * Option D: workbook tabs at the top, right under the top bar, built with
 * the reusable `WorkbookTabs` layout (src/components/layout/WorkbookTabs.tsx).
 */
export function WorkbookTabsOption() {
  const [page, , hrefFor] = usePageTab(DASH_PAGES)
  return (
    <WorkbookTabs
      title={DASHBOARD.name}
      icon={DASHBOARD.icon}
      tabs={DASH_PAGES}
      onAdd={() => {}}
      actions={
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8 text-muted-foreground" aria-label="Share">
              <Share2 />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Share</TooltipContent>
        </Tooltip>
      }
    >
      <DashContent page={page} hrefFor={hrefFor} />
    </WorkbookTabs>
  )
}
