import { ArrowUpRight, Minus, Plus } from 'lucide-react'

import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DASH_PAGES, DASHBOARD } from '@/features/dashnav/dashboard'
import { href } from '@/lib/router'

import { DASHNAV_OPTIONS } from './options'

/**
 * The front page of the dashboard navigation mockups: the problem, then one
 * card per option with a wireframe, what it is good at and what it costs.
 */
export function DashNavPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard navigation"
        description={`The top bar moves between dashboards. These are ${['no', 'one', 'two', 'three', 'four', 'five', 'six'][DASHNAV_OPTIONS.length] ?? DASHNAV_OPTIONS.length} ways to move between the pages inside one, each built around the same sample: ${DASHBOARD.name}, ${DASH_PAGES.length} pages, with the Ledger as one of them.`}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {DASHNAV_OPTIONS.map((o) => (
          <a key={o.path} href={href(o.path)} className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Card className="h-full transition-colors group-hover:border-ring/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-md bg-muted text-[11px] font-semibold text-muted-foreground tabular-nums">
                    {o.letter}
                  </span>
                  {o.label}
                  <ArrowUpRight className="ml-auto size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                {o.wire}
                <p className="text-sm text-muted-foreground">{o.description}</p>
                <div className="flex flex-col gap-2 text-sm">
                  <p className="flex gap-2">
                    <Plus className="mt-0.5 size-4 shrink-0 text-success" aria-label="Good" />
                    <span>{o.good}</span>
                  </p>
                  <p className="flex gap-2">
                    <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-label="Cost" />
                    <span className="text-muted-foreground">{o.cost}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </div>
  )
}
