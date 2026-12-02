import type { ComponentType, ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { HubOption } from './HubOption'
import { SidebarOption } from './SidebarOption'
import { SubnavBarOption } from './SubnavBarOption'
import { SwitcherOption } from './SwitcherOption'
import { WorkbookTabsOption } from './WorkbookTabsOption'

/** One way to move between the pages of a single dashboard. */
export interface DashNavOption {
  path: string
  label: string
  description: string
  good: string
  cost: string
  page: ComponentType
  wire: ReactNode
}

/* Wireframes: the window in miniature. The top bar (between dashboards) is the dark strip; primary marks the in-dashboard navigation. */
const bar = 'h-1.5 shrink-0 bg-foreground/25'
const nav = 'bg-primary/70'
const line = 'h-1 rounded-full bg-foreground/15'

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex aspect-[16/7] flex-col overflow-hidden rounded-md border bg-background', className)} aria-hidden>
      <div className={bar} />
      {children}
    </div>
  )
}

function Body({ className }: { className?: string }) {
  return (
    <div className={cn('grid min-h-0 flex-1 grid-cols-3 grid-rows-3 gap-1 p-1.5', className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className={cn('rounded-sm bg-foreground/10', i === 3 && 'col-span-2 row-span-2', i > 3 && 'row-span-2')} />
      ))}
    </div>
  )
}

export const DASHNAV_OPTIONS: DashNavOption[] = [
  {
    path: '/dashnav/subnav',
    label: 'Sub-navigation bar',
    description: 'A second bar under the top bar: the dashboard’s name and actions, its pages as underline tabs.',
    good: 'Familiar (Stripe, Vercel, GitHub). Every page is one click away and always visible.',
    cost: 'Two bars of chrome stacked at the top. Tabs run out of room past about eight pages.',
    page: SubnavBarOption,
    wire: (
      <Frame>
        <div className="flex shrink-0 flex-col gap-1 border-b px-1.5 pt-1.5">
          <div className={cn(line, 'w-1/3')} />
          <div className="flex gap-1.5">
            <div className={cn('h-1 w-5 rounded-full', nav)} />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-1 w-4 rounded-full bg-foreground/15" />
            ))}
          </div>
          <div className="h-px" />
        </div>
        <Body />
      </Frame>
    ),
  },
  {
    path: '/dashnav/sidebar',
    label: 'Dashboard sidebar',
    description: 'The dashboard’s own sidebar inside the page, pages in labelled groups, folding to an icon rail.',
    good: 'Holds many pages and groups them. Reads as “inside this dashboard” at a glance.',
    cost: 'Costs width on every page, which a wide grid like the Ledger feels. Looks like a second app drawer.',
    page: SidebarOption,
    wire: (
      <Frame>
        <div className="flex min-h-0 flex-1">
          <div className="flex w-1/5 shrink-0 flex-col gap-1 border-r p-1.5">
            <div className={cn('h-1.5 rounded-sm', nav)} />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={line} />
            ))}
          </div>
          <Body />
        </div>
      </Frame>
    ),
  },
  {
    path: '/dashnav/switcher',
    label: 'Title switcher',
    description: '“World Development / Ledger ▾”: the page title opens a menu of pages, with previous / next and [ ] keys.',
    good: 'One thin line of chrome, so dense pages keep nearly the whole window. Scales to any number of pages.',
    cost: 'Sibling pages are hidden until you open the menu, so they are easy to miss on a first visit.',
    page: SwitcherOption,
    wire: (
      <Frame>
        <div className="flex shrink-0 items-center gap-1 border-b px-1.5 py-1">
          <div className={cn(line, 'w-6')} />
          <div className={cn('h-1.5 w-8 rounded-sm', nav)} />
          <div className="ml-auto flex gap-0.5">
            <div className="size-1.5 rounded-sm bg-foreground/20" />
            <div className="size-1.5 rounded-sm bg-foreground/20" />
          </div>
        </div>
        <Body />
      </Frame>
    ),
  },
  {
    path: '/dashnav/workbook',
    label: 'Workbook tabs',
    description: 'Sheet tabs along the bottom edge, like a spreadsheet. The top keeps only the dashboard’s name.',
    good: 'Natural for a grid-first dashboard; spreadsheet users look there already. Keeps the top quiet.',
    cost: 'Unusual on the web, and it sits far from the title. Easy to overlook on a phone.',
    page: WorkbookTabsOption,
    wire: (
      <Frame>
        <div className="shrink-0 border-b px-1.5 py-1">
          <div className={cn(line, 'w-1/3')} />
        </div>
        <Body />
        <div className="flex shrink-0 gap-1 border-t bg-foreground/5 px-1.5 pb-1">
          <div className={cn('h-1.5 w-5 rounded-b-sm', nav)} />
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-1.5 w-4 rounded-b-sm bg-foreground/15" />
          ))}
        </div>
      </Frame>
    ),
  },
  {
    path: '/dashnav/hub',
    label: 'Hub and spokes',
    description: 'The dashboard opens on a page of cards. Inside a page: a back link to the hub and a “Jump to” menu.',
    good: 'Explains each page before you open it. No navigation chrome while you work.',
    cost: 'An extra click to reach anything, and moving between two pages goes through a menu or the hub.',
    page: HubOption,
    wire: (
      <Frame>
        <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-1.5 p-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={cn('flex flex-col gap-0.5 rounded-sm border p-1', i === 0 && 'border-primary/70')}>
              <div className={cn('size-1.5 rounded-[2px]', i === 0 ? nav : 'bg-foreground/20')} />
              <div className={cn(line, 'w-2/3')} />
            </div>
          ))}
        </div>
      </Frame>
    ),
  },
]
