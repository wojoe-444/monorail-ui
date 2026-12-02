import { useMemo, type ReactNode } from 'react'
import { ArrowUpRight, BookOpen, Globe2, LayoutDashboard, LineChart, Scale, Sheet } from 'lucide-react'

import { StatTile } from '@/components/charts/StatTile'
import type { IconComponent } from '@/components/layout/nav'
import { StatusItem, StatusStrip } from '@/components/layout/StatusStrip'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { TableCard } from '@/components/ui/table-card'
import { COLUMNS, buildLedger, median, regionLabel, type Ledger } from '@/features/lab/ledger/model'
import { LoadGate } from '@/features/lab/LabKit'
import { WORLD_INDICATORS, type WorldIndicators } from '@/features/lab/sources'
import { useLiveData } from '@/features/lab/useLiveData'
import type { PageTab } from '@/hooks/usePageTab'
import { LedgerWorkbook } from '@/pages/lab/LedgerPage'

/*
 * One sample dashboard, "World Development", used by every dashboard
 * navigation mockup (src/pages/dashnav/). Its pages are the dashboard's own
 * sections; the app's top bar moves between dashboards, so these need their
 * own navigation inside the page. Ledger is the real workbook; the other
 * pages are lighter views on the same World Bank snapshot.
 */

export const DASHBOARD = {
  name: 'World Development',
  blurb: '217 economies, 10 World Bank indicators',
  icon: Globe2,
}

export interface DashPage extends PageTab {
  icon: IconComponent
  description: string
  /** Where the page sits in grouped navigation (the sidebar mockup). */
  group: 'Explore' | 'Analyse' | 'Reference'
}

export const DASH_PAGES: DashPage[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, group: 'Explore', description: 'Headline medians and what each page holds.' },
  { id: 'ledger', label: 'Ledger', icon: Sheet, group: 'Explore', description: 'Every economy by every indicator, as a spreadsheet.' },
  { id: 'regions', label: 'Regions', icon: Globe2, group: 'Explore', description: 'Seven World Bank regions side by side.' },
  {
    id: 'indicators',
    label: 'Indicators',
    icon: LineChart,
    group: 'Analyse',
    description: 'One card per indicator: spread, coverage, latest year.',
  },
  { id: 'compare', label: 'Compare', icon: Scale, group: 'Analyse', description: 'Two economies, indicator by indicator.' },
  {
    id: 'notes',
    label: 'Notes & sources',
    icon: BookOpen,
    group: 'Reference',
    description: 'Where the numbers come from and how they are read.',
  },
]

export const pageById = (id: string) => DASH_PAGES.find((p) => p.id === id) ?? DASH_PAGES[0]

/** Previous and next page in order, for prev / next controls. */
export function neighbours(id: string) {
  const i = DASH_PAGES.findIndex((p) => p.id === id)
  return { prev: i > 0 ? DASH_PAGES[i - 1] : undefined, next: i < DASH_PAGES.length - 1 ? DASH_PAGES[i + 1] : undefined }
}

/**
 * A dashboard page's content. Ledger fills the remaining height and scrolls
 * inside its grid; the others scroll as a padded column. Place it in a flex
 * column with a bounded height. `hrefFor` builds links to sibling pages.
 */
export function DashContent({ page, hrefFor }: { page: string; hrefFor: (id: string) => string }) {
  if (page === 'ledger')
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        <LedgerWorkbook />
      </div>
    )
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="flex flex-col gap-6 p-6">
        <WithLedger>{(ledger) => <View page={page} ledger={ledger} hrefFor={hrefFor} />}</WithLedger>
      </div>
    </div>
  )
}

function WithLedger({ children }: { children: (ledger: Ledger) => ReactNode }) {
  const feed = useLiveData<WorldIndicators>(WORLD_INDICATORS)
  const ledger = useMemo(() => (feed.data ? buildLedger(feed.data) : null), [feed.data])
  return <LoadGate feeds={[feed]}>{() => (ledger ? children(ledger) : null)}</LoadGate>
}

function View({ page, ledger, hrefFor }: { page: string; ledger: Ledger; hrefFor: (id: string) => string }) {
  switch (page) {
    case 'regions':
      return <Regions ledger={ledger} />
    case 'indicators':
      return <Indicators ledger={ledger} />
    case 'compare':
      return <Compare ledger={ledger} />
    case 'notes':
      return <Notes />
    default:
      return <Overview ledger={ledger} hrefFor={hrefFor} />
  }
}

const col = (code: string) => COLUMNS.findIndex((c) => c.code === code)
const values = (ledger: Ledger, ci: number, rows = ledger.rows) => rows.map((r) => r.cells[ci].value).filter((v): v is number => v !== null)
const fmtMedian = (ledger: Ledger, ci: number, rows = ledger.rows) => {
  const m = median(values(ledger, ci, rows))
  return m === null ? '—' : COLUMNS[ci].fmt(m)
}

function Overview({ ledger, hrefFor }: { ledger: Ledger; hrefFor: (id: string) => string }) {
  const tiles = ['SP.DYN.LE00.IN', 'NY.GDP.PCAP.CD', 'IT.NET.USER.ZS', 'EG.FEC.RNEW.ZS'].map(col)
  return (
    <>
      <StatusStrip>
        <StatusItem value={ledger.rows.length} label="economies" />
        <StatusItem value={COLUMNS.length} label="indicators" />
        <StatusItem value={ledger.regions.length} label="regions" />
        <StatusItem value={Math.max(...ledger.maxYear)} label="latest data year" />
      </StatusStrip>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((ci) => (
          <StatTile key={ci} label={`Median ${COLUMNS[ci].short.toLowerCase()}`} value={fmtMedian(ledger, ci)} hint={COLUMNS[ci].unit} />
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>In this dashboard</CardTitle>
          <CardDescription>Each page looks at the same snapshot a different way.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {DASH_PAGES.slice(1).map((p) => (
            <a
              key={p.id}
              href={hrefFor(p.id)}
              className="group flex items-start gap-3 rounded-lg border p-3 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
            >
              <p.icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-medium">{p.label}</span>
                <span className="text-xs text-muted-foreground">{p.description}</span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </CardContent>
      </Card>
    </>
  )
}

function Regions({ ledger }: { ledger: Ledger }) {
  const shown = ['NY.GDP.PCAP.CD', 'SP.DYN.LE00.IN', 'IT.NET.USER.ZS', 'EG.ELC.ACCS.ZS', 'EN.GHG.CO2.PC.CE.AR5'].map(col)
  return (
    <TableCard title="Regions" count={ledger.regions.length} description="Median across each region's economies, latest year">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Region</TableHead>
            <TableHead numeric>Economies</TableHead>
            {shown.map((ci) => (
              <TableHead key={ci} numeric>
                {COLUMNS[ci].short}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {ledger.regions.map((reg) => {
            const rows = ledger.rows.filter((r) => r.region === reg)
            return (
              <TableRow key={reg}>
                <TableCell fill>
                  <span className="truncate">{regionLabel(reg)}</span>
                </TableCell>
                <TableCell numeric>{rows.length}</TableCell>
                {shown.map((ci) => (
                  <TableCell key={ci} numeric>
                    {fmtMedian(ledger, ci, rows)}
                  </TableCell>
                ))}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableCard>
  )
}

function Indicators({ ledger }: { ledger: Ledger }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
      {COLUMNS.map((c, ci) => {
        const vs = values(ledger, ci).sort((a, b) => a - b)
        return (
          <Card key={c.code} className="gap-3">
            <CardHeader>
              <CardTitle>{c.short}</CardTitle>
              <CardDescription>{c.unit}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-1 text-sm">
              <div className="text-2xl font-semibold tracking-tight tabular-nums">{fmtMedian(ledger, ci)}</div>
              <div className="text-xs text-muted-foreground">
                median · {c.fmt(vs[0])} to {c.fmt(vs[vs.length - 1])}
              </div>
              <div className="text-xs text-muted-foreground">
                {vs.length} economies · to {ledger.maxYear[ci]}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

function Compare({ ledger }: { ledger: Ledger }) {
  const pair = ['USA', 'IND'].map((iso) => ledger.rows.find((r) => r.iso3 === iso)).filter((r) => r !== undefined)
  return (
    <TableCard title="Compare" description={pair.map((r) => r.name).join(' and ') + ', latest value of each indicator'}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Indicator</TableHead>
            {pair.map((r) => (
              <TableHead key={r.iso3} numeric>
                {r.name}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {COLUMNS.map((c, ci) => (
            <TableRow key={c.code}>
              <TableCell fill>
                <span className="truncate">{c.short}</span>
              </TableCell>
              {pair.map((r) => {
                const v = r.cells[ci].value
                return (
                  <TableCell key={r.iso3} numeric>
                    {v === null ? '—' : c.fmt(v)}
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  )
}

function Notes() {
  return (
    <Card className="max-w-3xl">
      <CardHeader>
        <CardTitle>Notes & sources</CardTitle>
        <CardDescription>World Bank, World Development Indicators (a snapshot, refreshed by scripts/fetch-snapshots.mjs).</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
        <p>
          Every figure is the latest year an economy reported, so two cells in one row can come from different years. The Ledger's formula
          bar shows the year of the selected cell.
        </p>
        <p>Medians, not means: a handful of very large or very rich economies would otherwise set the headline numbers.</p>
        <p>Regions follow the World Bank's own grouping. Aggregates such as "World" or "High income" are left out of every table.</p>
      </CardContent>
    </Card>
  )
}
