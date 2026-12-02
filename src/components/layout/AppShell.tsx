import { useEffect, useRef, useState, type ReactNode } from 'react'

import { APP } from '@/app/config'
import { SideNav } from '@/components/layout/SideNav'
import { TopBar } from '@/components/layout/TopBar'
import { TopNav, TopNavPinned } from '@/components/layout/TopNav'
import { TopBarSlotProvider, useTopBarSlotHost } from '@/components/layout/TopBarSlot'
import { CommandPalette } from '@/components/search/CommandPalette'
import { TooltipProvider } from '@/components/ui/tooltip'
import { prefs } from '@/lib/prefs'
import { useRoute } from '@/lib/router'
import { useNavPlacement } from '@/lib/theme'
import { cn } from '@/lib/utils'
import { NotFoundPage } from '@/pages/NotFoundPage'

import { findNavItem, visibleItems, type NavSection } from './nav'

const COLLAPSED_KEY = 'nav.collapsed'

function initialCollapsed(): boolean {
  const stored = prefs.getItem(COLLAPSED_KEY)
  // The icon rail is the default: names show in tooltips and subpages open in a side panel.
  return stored === null ? true : stored === 'true'
}

/**
 * The app frame: drawer on the left, top bar and the current page on the
 * right. Pages come from `sections` (src/app/routes.tsx). A normal page fills
 * the body's full width with 24/32px gutters and the body scrolls; a
 * `layout: 'full'` page fills the body edge to edge and handles its own scrolling.
 */
export function AppShell({ sections, topBarActions }: { sections: NavSection[]; topBarActions?: ReactNode }) {
  const [path, navigate] = useRoute()
  const [collapsed, setCollapsed] = useState(initialCollapsed)
  const body = useRef<HTMLDivElement>(null)
  const slot = useTopBarSlotHost()
  // A palette with `nav: 'top'` drops the drawer and puts the sections in the top bar.
  const top = useNavPlacement() === 'top'

  const found = findNavItem(sections, path)
  const current = found?.item
  const Page = current?.page ?? NotFoundPage
  const full = current?.layout === 'full'
  // A hidden subpage (a detail page) lights up its parent in the drawer.
  const navCurrent = current?.hidden && found?.parent ? found.parent.path : (current?.path ?? path)
  // The breadcrumb's section links to the section's first page.
  const sectionHome = found?.section.heading ? visibleItems(found.section.items)[0] : undefined
  const section = sectionHome ? { label: found!.section.heading!, path: sectionHome.path } : undefined

  // A new page starts at the top, and the document title follows it.
  useEffect(() => {
    body.current?.scrollTo({ top: 0 })
    document.title = current && current.path !== '/' ? `${current.label} · ${APP.name}` : APP.name
  }, [current])

  const toggleCollapsed = () => {
    const next = !collapsed
    prefs.setItem(COLLAPSED_KEY, String(next))
    setCollapsed(next)
  }

  const topBar = (
    <TopBar
      section={section}
      parent={found?.parent ? { label: found.parent.label, path: found.parent.path } : undefined}
      onNavigate={navigate}
      title={current?.label ?? 'Not found'}
      collapsed={collapsed}
      onToggleCollapsed={toggleCollapsed}
      actions={
        top ? (
          <>
            {topBarActions}
            <TopNavPinned sections={sections} current={navCurrent} />
          </>
        ) : (
          topBarActions
        )
      }
      slotRef={slot.setTarget}
      hideBreadcrumb={slot.hideBreadcrumb}
      nav={top ? <TopNav sections={sections} current={navCurrent} compact={slot.hideBreadcrumb} /> : undefined}
    />
  )

  // With the drawer, the top bar sticks inside the scrolling column. With top
  // navigation it sits above the column, outside it, so picture themes can
  // lay it on the picture and the page on its own rounded sheet (theme.css);
  // --sticky-top then drops to 0 for things that stick under the top bar.
  return (
    <TooltipProvider>
      <TopBarSlotProvider value={slot.value}>
        <div className={cn('flex h-full overflow-hidden', top && 'flex-col')}>
          {!top && <SideNav sections={sections} current={navCurrent} onNavigate={navigate} collapsed={collapsed} />}
          {top && topBar}
          <div
            ref={body}
            data-slot="app-body"
            className={cn('flex min-h-0 min-w-0 flex-1 flex-col', full ? 'overflow-hidden' : 'overflow-y-auto')}
          >
            {!top && topBar}
            {full ? (
              <main className="min-h-0 flex-1 overflow-hidden">
                <Page key={current?.path} />
              </main>
            ) : (
              <main className="w-full p-6 lg:p-8">
                <Page key={current?.path} />
              </main>
            )}
          </div>
        </div>
        <CommandPalette sections={sections} />
      </TopBarSlotProvider>
    </TooltipProvider>
  )
}
