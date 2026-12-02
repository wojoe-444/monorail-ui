import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { DASH_PAGES, DASHBOARD, DashContent, pageById } from '@/features/dashnav/dashboard'
import { usePageTab, type PageTab } from '@/hooks/usePageTab'
import { cn } from '@/lib/utils'

import { DashMark } from './shared'

/** The hub is the default view; every dashboard page is a spoke off it. */
const VIEWS: PageTab[] = [{ id: 'hub', label: 'All pages' }, ...DASH_PAGES]

/**
 * Option E: hub and spokes. The dashboard opens on a page of cards, one per
 * page, each saying what it holds. Inside a page, a back link returns to the
 * hub and a small "Jump to" menu reaches a sibling without going back.
 * No persistent navigation at all while you work.
 */
export function HubOption() {
  const [view, , hrefFor] = usePageTab(VIEWS)
  if (view === 'hub') return <Hub hrefFor={hrefFor} />
  const current = pageById(view)
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-3 border-b px-4 sm:px-6">
        <Button variant="ghost" size="sm" asChild className="-ml-2 text-muted-foreground">
          <a href={hrefFor('hub')}>
            <ArrowLeft />
            <span className="hidden sm:inline">{DASHBOARD.name}</span>
          </a>
        </Button>
        <span className="h-5 w-px shrink-0 bg-border" aria-hidden />
        <current.icon className="size-4 shrink-0 text-muted-foreground" />
        <h1 className="truncate text-lg font-semibold tracking-tight">{current.label}</h1>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="ml-auto">
              Jump to
              <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {DASH_PAGES.map((p) => (
              <DropdownMenuItem key={p.id} asChild className={cn(p.id === view && 'bg-muted font-medium')}>
                <a href={hrefFor(p.id)} aria-current={p.id === view ? 'page' : undefined}>
                  <p.icon className="text-muted-foreground" />
                  {p.label}
                </a>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <DashContent page={view} hrefFor={hrefFor} />
    </div>
  )
}

function Hub({ hrefFor }: { hrefFor: (id: string) => string }) {
  return (
    <div className="h-full overflow-y-auto">
      <div className="flex flex-col gap-8 p-6 lg:p-8">
        <div className="flex items-center gap-4">
          <DashMark className="size-12 rounded-xl [&_svg]:size-6" />
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight">{DASHBOARD.name}</h1>
            <p className="text-sm text-muted-foreground">{DASHBOARD.blurb}. Pick a page to open.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {DASH_PAGES.map((p) => (
            <a
              key={p.id}
              href={hrefFor(p.id)}
              className="group flex flex-col gap-4 rounded-xl border bg-card p-5 text-card-foreground shadow-elevation-1 transition-colors outline-none hover:border-ring/50 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary-soft-foreground">
                <p.icon className="size-5" />
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-semibold">{p.label}</span>
                <span className="text-sm text-muted-foreground">{p.description}</span>
              </span>
              <span className="mt-auto flex items-center gap-1 text-sm font-medium text-primary">
                Open
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
