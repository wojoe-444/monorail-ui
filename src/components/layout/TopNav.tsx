import type { ReactNode } from 'react'
import { ChevronDown, Circle, Menu } from 'lucide-react'

import { APP } from '@/app/config'
import { BrandTile } from '@/components/layout/BrandMark'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { href } from '@/lib/router'
import { cn } from '@/lib/utils'

import { visibleItems, type NavItem, type NavSection } from './nav'

/**
 * Navigation for palettes with `nav: 'top'`: no drawer. The top bar shows
 * the brand, then each drawer section as a menu ("Building blocks", "Page
 * types", ...). A section opens a panel: its plain pages in the first
 * column, then one column per page with subpages (the page itself as the
 * column's heading, its subpages under it). A section without a heading
 * (the home page) is a plain link. The section holding the current page is
 * underlined in the primary color.
 *
 * Below `md`, or while a page fills the top bar (`compact`), the sections
 * fold into one Menu button. Pinned items (Settings) are icon buttons at
 * the right end of the bar (`TopNavPinned`).
 */
export function TopNav({ sections, current, compact }: { sections: NavSection[]; current: string; compact?: boolean }) {
  const main = sections
    .filter((s) => !s.pinned)
    .map((s) => ({ ...s, items: visibleItems(s.items) }))
    .filter((s) => s.items.length > 0)
  return (
    <nav aria-label="Main" className={cn('flex min-w-0 items-center gap-1 self-stretch', !compact && 'flex-1')}>
      <a
        href={href('/')}
        className="mr-3 flex shrink-0 items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <BrandTile name={APP.name} className="size-6 rounded-md bg-primary text-xs text-primary-foreground shadow-primary/25" />
        <span className={cn('text-sm font-semibold tracking-tight', compact ? 'hidden' : 'hidden lg:inline')}>{APP.name}</span>
      </a>
      <CompactMenu sections={main} current={current} className={compact ? 'flex' : 'flex md:hidden'} />
      {!compact && (
        <div className="hidden min-w-0 items-center gap-0.5 self-stretch overflow-x-auto md:flex [&::-webkit-scrollbar]:hidden">
          {main.map((section) =>
            section.heading ? (
              <SectionMenu key={section.heading} section={section} current={current} />
            ) : (
              section.items.map((item) => (
                <TopLink key={item.path} href={href(item.path)} active={item.path === current}>
                  {item.label}
                </TopLink>
              ))
            ),
          )}
        </div>
      )}
    </nav>
  )
}

/** Pinned items (Settings) as icon buttons, for the right end of the top bar. */
export function TopNavPinned({ sections, current }: { sections: NavSection[]; current: string }) {
  const items = sections.filter((s) => s.pinned).flatMap((s) => visibleItems(s.items))
  return items.map((item) => {
    const Icon = item.icon ?? Circle
    const active = item.path === current || item.children?.some((c) => c.path === current)
    return (
      <Tooltip key={item.path}>
        <TooltipTrigger asChild>
          <Button
            asChild
            variant="ghost"
            size="icon"
            className={cn('size-7', active && 'bg-primary-soft text-primary-soft-foreground hover:bg-primary-soft')}
          >
            <a href={href(item.path)} aria-label={item.label} aria-current={active ? 'page' : undefined}>
              <Icon />
            </a>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">{item.label}</TooltipContent>
      </Tooltip>
    )
  })
}

const holds = (item: NavItem, current: string) => item.path === current || !!item.children?.some((c) => c.path === current)

/** Shared look of a top-level entry: text on the bar, a primary underline when its section is current. */
const entry = (active: boolean) =>
  cn(
    'relative flex h-full shrink-0 items-center gap-1 px-2.5 text-sm whitespace-nowrap outline-none transition-colors',
    'after:absolute after:inset-x-2.5 after:-bottom-px after:h-0.5 after:rounded-full after:transition-colors',
    'focus-visible:after:bg-ring hover:text-foreground data-[state=open]:text-foreground',
    active ? 'font-medium text-foreground after:bg-primary' : 'text-muted-foreground',
  )

function TopLink({ href: to, active, children }: { href: string; active: boolean; children: ReactNode }) {
  return (
    <a href={to} aria-current={active ? 'page' : undefined} className={entry(active)}>
      {children}
    </a>
  )
}

/** Panel widths by column count; blocks pack into balanced columns, and the panel never grows past the window. */
const COLS = ['w-80', 'w-80', 'w-[36rem] columns-2', 'w-[52rem] columns-3', 'w-[60rem] columns-4']

function SectionMenu({ section, current }: { section: NavSection; current: string }) {
  const plain = section.items.filter((i) => !i.children?.length)
  const groups = section.items.filter((i) => i.children?.length)
  const columns = (plain.length ? 1 : 0) + groups.length
  const active = section.items.some((i) => holds(i, current))
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className={entry(active)}>
        {section.heading}
        <ChevronDown className="size-3.5 opacity-60 transition-transform in-data-[state=open]:rotate-180" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        aria-label={section.heading}
        className={cn('block max-w-[calc(100vw-2rem)] gap-x-2 rounded-xl p-3 pb-0', COLS[Math.min(columns, 4)])}
      >
        {plain.length > 0 && (
          <div className="mb-3 flex min-w-0 break-inside-avoid flex-col gap-0.5">
            {plain.map((item) => (
              <PageItem key={item.path} item={item} current={current} />
            ))}
          </div>
        )}
        {groups.map((item) => (
          <div key={item.path} className="mb-3 flex min-w-0 break-inside-avoid flex-col gap-0.5">
            <PageItem item={item} current={current} heading />
            <div className="ml-[1.375rem] flex flex-col border-l pl-2">
              {item.children!.map((child) => (
                <DropdownMenuItem
                  key={child.path}
                  asChild
                  className={cn('h-8 text-muted-foreground', child.path === current && 'font-medium text-foreground')}
                >
                  <a href={href(child.path)} aria-current={child.path === current ? 'page' : undefined}>
                    {child.path === current && <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />}
                    <span className="truncate">{child.label}</span>
                  </a>
                </DropdownMenuItem>
              ))}
            </div>
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** A page in a section panel: icon tile, name and its one-line description. */
function PageItem({ item, current, heading }: { item: NavItem; current: string; heading?: boolean }) {
  const Icon = item.icon ?? Circle
  const on = item.path === current
  return (
    <DropdownMenuItem asChild className="items-start gap-2.5 px-2 py-2">
      <a href={href(item.path)} aria-current={on ? 'page' : undefined}>
        <span
          className={cn(
            'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border bg-card text-muted-foreground',
            (on || holds(item, current)) && 'border-transparent bg-primary-soft text-primary-soft-foreground',
          )}
        >
          <Icon className="size-3.5" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className={cn('truncate', (heading || on) && 'font-medium')}>{item.label}</span>
          {item.description && !heading && <span className="line-clamp-2 text-xs text-muted-foreground">{item.description}</span>}
        </span>
      </a>
    </DropdownMenuItem>
  )
}

/** Every section in one menu: for phones, and for pages that fill the top bar. */
function CompactMenu({ sections, current, className }: { sections: NavSection[]; current: string; className?: string }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn('h-7 gap-1.5 px-2', className)}>
          <Menu className="size-4" />
          Menu
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" sideOffset={8} className="w-64 rounded-xl p-1.5">
        {sections.map((section, i) => (
          <div key={section.heading ?? i}>
            {i > 0 && <DropdownMenuSeparator />}
            {section.heading && <DropdownMenuLabel>{section.heading}</DropdownMenuLabel>}
            {section.items.map((item) => {
              const Icon = item.icon ?? Circle
              const on = holds(item, current)
              return (
                <DropdownMenuItem key={item.path} asChild className={cn('h-9', on && 'bg-muted font-medium')}>
                  <a href={href(item.path)} aria-current={item.path === current ? 'page' : undefined}>
                    <Icon className={cn('text-muted-foreground', on && 'text-primary')} />
                    <span className="truncate">{item.label}</span>
                  </a>
                </DropdownMenuItem>
              )
            })}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
