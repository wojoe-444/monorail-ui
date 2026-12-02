import { useEffect } from 'react'
import { Check, ChevronLeft, ChevronRight, ChevronsUpDown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { DASH_PAGES, DASHBOARD, DashContent, neighbours, pageById } from '@/features/dashnav/dashboard'
import { usePageTab } from '@/hooks/usePageTab'
import { cn } from '@/lib/utils'

import { DashMark, typing } from './shared'

/**
 * Option C: the page title is the switcher. "World Development / Ledger ▾":
 * the title opens a menu of the dashboard's pages, with previous / next
 * beside it and [ and ] as shortcuts. One thin line of chrome, so a dense
 * page like the Ledger keeps nearly the whole window.
 */
export function SwitcherOption() {
  const [page, setPage, hrefFor] = usePageTab(DASH_PAGES)
  const current = pageById(page)
  const { prev, next } = neighbours(page)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === '[' && prev) setPage(prev.id)
      if (e.key === ']' && next) setPage(next.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next, setPage])

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b px-4 sm:px-6">
        <DashMark className="size-6 rounded-md [&_svg]:size-3.5" />
        <span className="hidden truncate text-sm text-muted-foreground sm:inline">{DASHBOARD.name}</span>
        <span className="hidden text-muted-foreground/60 sm:inline" aria-hidden>
          /
        </span>
        <h1 className="min-w-0">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              className="flex max-w-full items-center gap-1.5 rounded-md px-2 py-1 text-base font-semibold tracking-tight outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent"
              aria-label={`${current.label}: switch page`}
            >
              <current.icon className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate">{current.label}</span>
              <ChevronsUpDown className="size-3.5 shrink-0 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={6} className="w-80 rounded-xl p-1.5">
              <DropdownMenuLabel>{DASHBOARD.name}</DropdownMenuLabel>
              {DASH_PAGES.map((p) => {
                const on = p.id === page
                return (
                  <DropdownMenuItem key={p.id} asChild className={cn('items-start gap-2.5 py-2', on && 'bg-muted')}>
                    <a href={hrefFor(p.id)} aria-current={on ? 'page' : undefined}>
                      <p.icon className="mt-0.5 text-muted-foreground" />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className={cn(on && 'font-medium')}>{p.label}</span>
                        <span className="text-xs text-muted-foreground">{p.description}</span>
                      </span>
                      {on && <Check className="mt-0.5 text-primary" />}
                    </a>
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </h1>
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <span className="mr-2 hidden items-center gap-1 text-xs text-muted-foreground lg:flex">
            <kbd className="rounded border bg-muted px-1.5 font-mono text-[10px]">[</kbd>
            <kbd className="rounded border bg-muted px-1.5 font-mono text-[10px]">]</kbd>
            to move
          </span>
          <Button variant="ghost" size="sm" asChild={!!prev} disabled={!prev} className="text-muted-foreground">
            {prev ? (
              <a href={hrefFor(prev.id)} aria-label={`Previous: ${prev.label}`}>
                <ChevronLeft />
                <span className="hidden md:inline">{prev.label}</span>
              </a>
            ) : (
              <span>
                <ChevronLeft />
              </span>
            )}
          </Button>
          <Button variant="ghost" size="sm" asChild={!!next} disabled={!next} className="text-muted-foreground">
            {next ? (
              <a href={hrefFor(next.id)} aria-label={`Next: ${next.label}`}>
                <span className="hidden md:inline">{next.label}</span>
                <ChevronRight />
              </a>
            ) : (
              <span>
                <ChevronRight />
              </span>
            )}
          </Button>
        </div>
      </div>
      <DashContent page={page} hrefFor={hrefFor} />
    </div>
  )
}
