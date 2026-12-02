# Working in this app

This app was started from the MonoRail UI template. Its layout, theme and components are already decided. Build features with them; don't redesign them.

## Commands

```sh
npm install
npm run dev        # Vite dev server
npm run typecheck  # tsc --noEmit
npm run build      # typecheck + production build into dist/
npm run ui:add -- tabs table   # add shadcn/ui components (see "Components first")
npm run app        # build, then open as a desktop app (Electron)
npm run app:dist   # build a Windows installer into release/
```

Run `npm run typecheck` and `npm run build` before you call a change done. Code style is in `.prettierrc.json`: single quotes, no semicolons.

## Stack

React 19, TypeScript (strict), Vite, Tailwind CSS v4, Radix primitives (`radix-ui`), lucide-react icons. Components follow shadcn/ui conventions. Import from `@/…` (the alias for `src/`), never with long relative paths.

## Where things live

| Path | What it is |
| --- | --- |
| `src/app/config.ts` | App name, tagline, storage prefix, default theme. Edit first in a new app. |
| `src/app/routes.tsx` | Every page and the drawer's sections. **The one place to add a page.** |
| `src/pages/CatalogPage.tsx` | The front page: the catalog, generated from `NAV`. |
| `src/pages/` | One file per page. |
| `src/components/layout/` | `AppShell`, `SideNav`, `TopBar`, `TopBarPortal`, `PageHeader` and the other header styles (see "Choosing a page header"), `PageTabs`, `PageSteps`, `WorkbookTabs`, `TopNav`, `StatusStrip`, `BrandMark`, nav types. |
| `src/components/ui/` | The UI kit (Button, Card, Dialog, Popover, `SearchField`, `SaveBar`, `Table`, `TableCard`, `FileTree`, …). |
| `src/components/search/` | The command palette (Ctrl+K, or the top bar's search field): one search over every page and subpage in `NAV`. Open it from code with `openSearch({ section, query })`. |
| `src/features/wiki/`, `src/pages/wiki/` | Wiki layouts (sample Chicago 'L' content): portal, article, entity profile, dataset, three-pane docs, directory, glossary, timeline. Copy a layout from here when building a content page. |
| `src/components/charts/` | `StatTile`, `Sparkline`, `DivergenceBar`, `Legend`, `ChartTooltipContent`, series colors. |
| `src/components/theme/ThemePicker.tsx` | Appearance card used on the Settings page. |
| `src/lib/theme.ts` | Mode + palette store: `useThemeMode`, `usePalette`, `setThemeMode`, `setPalette`. |
| `src/lib/palettes.ts` | The color schemes. Each expands into every color token. |
| `src/lib/prefs.ts` | `prefs` / `readJson` / `writeJson`: localStorage that survives storage being unavailable. |
| `src/hooks/usePageTab.ts` | The active tab / step of a page, kept in the URL (`?tab=`). |
| `src/lib/router.ts` | Hash router: `useRoute`, `navigate`, `href`, `useSearchParams`. |
| `src/features/lab/` | The dashboards: `catalog.ts` (titles, groups, Atlas coordinates), `feeds.ts` (shared live-data hooks, one cache per feed), `sources.ts` (feed URLs and parsers), `useLiveData.ts`, `LabKit.tsx` (`SourceLine`, `LoadGate`), one folder per dashboard. Pages in `src/pages/lab/`. |
| `electron/main.cjs` | Desktop shell: loads `dist/` over an `app://` scheme. `npm run app` / `npm run app:dist`. |
| `src/styles/theme.css` | Token defaults, the Tailwind `@theme` mapping, base styles. |

Feature code that isn't a page goes in `src/features/<feature>/` (components, hooks, API calls for that feature). Shared hooks go in `src/hooks/`.

## The catalog

This repo is a working app and the template at once. The drawer is a catalog with three sections:

- **Building blocks:** Components, Page headers, Page tabs, Step flow.
- **Page types:** Overview (a conventional home page), Dense overview, Nested pages, Wiki pages.
- **Dashboards:** the Atlas, then one drawer group per dashboard group. Dashboards are listed in `src/features/lab/catalog.ts` (the narrative and annotated groups in their own `catalog.ts` and `pages.tsx`); `routes.tsx` maps each id to its page.

The Catalog page reads `NAV`, so a new page shows up there by itself. Give it a `description` (one line) so the catalog can say what it's for. Dashboards that read live data use the hooks in `feeds.ts`, show their provenance with `SourceLine`, and gate the first paint with `LoadGate`. Check a page at any size with `bash scripts/shot.sh /route out.png dark 1440 900` while the dev server runs on port 5291 (`npx vite --port 5291`).

## Adding a page

1. Create `src/pages/ThingsPage.tsx` exporting `function ThingsPage()`.
2. Add it to `NAV` in `src/app/routes.tsx`: `{ path: '/things', label: 'Things', icon: Boxes, page: ThingsPage }`. Pick an icon from lucide-react.
   - Put it in an existing section or add a `{ heading: 'Section', items: [...] }`.
   - Subpages: add `children: [...]` to an item (one level deep). The drawer never expands them in place: the item opens a panel beside the drawer listing its own page (as Overview) and its subpages. The breadcrumb shows Section > Parent > Page.
   - Canvas, editor or map pages: add `layout: 'full'` (no padding or max width, and the page handles its own scrolling).
   - Detail pages that shouldn't be in the drawer: add them as a `hidden: true` child of the list page, so the breadcrumb reads Section > Things > Thing and the drawer keeps Things highlighted. Pass the id as a query: `navigate('/things/detail?id=42')`, then `useSearchParams().get('id')` in the page.
   - Sections inside one page: see "Pages with tabs or steps" below. Don't make each tab its own drawer item.
   - Links: use `navigate('/path')` in click handlers, and `<a href={href('/path')}>` for real links (rows, cards, text links) so open-in-new-tab works. Both come from `@/lib/router`.
3. Start the page the standard way:

```tsx
export function ThingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Things" description="One line on what this page is for." actions={<Button>New thing</Button>} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">{/* cards */}</div>
    </div>
  )
}
```

`src/pages/HomePage.tsx` and `src/pages/ComponentsPage.tsx` show every component in use. Copy patterns from them.

### Pages with tabs or steps

When one page has several sections (a detail page with Overview / Activity / Settings), keep one drawer item and put left-to-right sub-navigation in the page body, right under `PageHeader`:

- **`PageTabs` is the default.** Chips with an optional icon and count. The bar sticks under the top bar while the page scrolls. Pass `sticky={false}` on `layout: 'full'` pages or inside a card.
- **`PageSteps`** is for sub-pages in a set order (setup flows, multi-page forms). Pair it with `PageStepsFooter` for Back / Next. Later steps aren't clickable unless you pass `allowSkip`.
- Both keep the active section in the URL (`?tab=<id>`), so sections are linkable and back/forward works. Read it with `usePageTab(tabs)`, which returns `[active, setActive, hrefFor]`. The first tab is the default and has no query.
- **`WorkbookTabs`** is for a dashboard with several pages of its own (Overview, Ledger, Regions, ...), mainly under a top-navigation theme, where the top bar moves between dashboards. It is a whole `layout: 'full'` page: a strip under the top bar with the dashboard's name, its pages as sheet tabs and its `actions`, then the open page as a sheet that fills the rest. It renders the page's `h1`, keeps the open page in `?tab=` like `PageTabs`, and shows a + after the tabs when you pass `onAdd`. Example: `src/pages/dashnav/WorkbookTabsOption.tsx`; other in-dashboard patterns are under Page types > Dashboard navigation.
- Use `Segmented` instead for a compact toggle that changes a view in place (chart range, list or grid). Use `PageTabs` when the sections are different content.

```tsx
const TABS: PageTab[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'activity', label: 'Activity', icon: Activity, count: 12 },
]

export function ThingPage() {
  const [tab] = usePageTab(TABS)
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Thing" />
      <PageTabs tabs={TABS} aria-label="Thing sections" />
      {tab === 'overview' ? <Overview /> : <ActivityList />}
    </div>
  )
}
```

Full examples: `src/pages/TabbedPageExample.tsx` and `src/pages/StepsPageExample.tsx`.

`PageTabs` also has `variant="underline"` (used by `EntityHeader`), `variant="side"` (a vertical list, used by `SplitPage`), `size="sm"` (fits the top bar, used with `PageCommandBar`) and `hideIcons` (fits more tabs). A row too wide for its space scrolls sideways (also with the mouse wheel), fades at the edges and keeps the active tab in view.

### Choosing a page header

Pick the header by the kind of page, not page by page. All of them are in `src/components/layout/`, and each has a live example under Building blocks > Page headers (`src/pages/headers/`).

| Kind of page | Header | Notes |
| --- | --- | --- |
| Most pages | `PageHeader` | Title, one line, actions. Skip `eyebrow` when it would repeat the breadcrumb. |
| Tools, editors, dense data | `PageCommandBar` | Title, tabs (`PageTabs size="sm" sticky={false}`) and actions go in the top bar. Draws nothing in the body on desktop. |
| Dashboards, reports | `SummaryHeader` | 2–4 `metrics` next to the title, in place of a row of `StatTile`s. `controls` holds the time range. |
| Home, a section's front door | `PageBanner` | Tinted band, large title, `SearchField size="lg"`, shortcuts, optional `aside` card. One or two pages per app at most. |
| Detail pages | `EntityHeader` | Icon tile, title, status `badges`, `meta` facts, `tabs` as underline tabs. Render it first; it bleeds into the page padding. |
| Lists, tables, inboxes | `ListHeader` + `ListToolbar` | Toolbar holds `SearchField size="sm"`, `FilterChip`s, `AddFilterButton`, sort, view. Pass `selectedCount` to turn it into the bulk-action bar. |
| Settings, forms, docs | `SplitPage` | Wraps the whole page: sticky left column (title, a paragraph, `nav` sections, `aside` link), content on the right. |
| Long reading pages | `CollapsingHeader` | Large title that moves into the top bar once it scrolls away. |
| Create / edit flows | `TaskBar` | Top bar becomes Close, title, `steps`, a save `status` and the commit button. Put the body in `mx-auto w-full max-w-2xl`. |

Every header renders the page's one `h1`. `PageCommandBar`, `CollapsingHeader` and `TaskBar` put content in the top bar through `TopBarPortal` (`src/components/layout/TopBarSlot.tsx`); use it directly if a page needs something else up there. It replaces the breadcrumb while mounted (pass `replaceBreadcrumb={false}` to sit beside it).

### Dense data pages

When a page is mostly lists of things (repositories, branches, runs, files, issues), make it dense instead of a grid of roomy cards. Big-number tiles and two-line list rows waste the screen there. The layout, as in MonoRail's GitHub+ home (`src/pages/DenseOverviewExample.tsx`):

1. `PageHeader`, then `PageTabs sticky={false}` for the views with one filter `Input` on the right that filters every table on the page.
2. **`StatusStrip`** instead of a row of `StatTile`s: `StatusItem value={9} label="repositories"` cells in one thin row, `StatusSpacer`, then anything that needs the person as `tone="warning"` / `"destructive"` with a fix-it `action` ("Retry", "Show"). Only count what you know exactly; leave out figures you would have to estimate.
3. **`TableCard`** around each list: a 44px header with `title`, `count`, a one-line `description` (what the numbers mean) and an `action`, then flush content. Pass `collapsible="some.key"` to let the person fold a card away; the choice is remembered with `prefs`.
4. **`Table`** inside it: single-line 36px rows. Give one cell per row `fill` (the message, title or path, wrapped in a span so it truncates) and `numeric` to counts and times. Ids, hashes and branch names go in `font-mono text-xs`. Use `TableEmpty` for "Loading…" and "No … match". A row that opens something gets `cursor-pointer` and an `onClick`; row actions are small `outline` or `ghost` icon buttons in the last cell.
5. **`DivergenceBar`** for a pair of opposing counts in a cell (behind | ahead, lost | gained): red grows left of the line, green right.
6. Grids: `grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]` for a wide table beside a narrow one; full-width cards below.

Small states in cells use the status hues as text, not chips: `text-success` (good, e.g. ↑ commits to push), `text-destructive` (↓ to pull, failed), `text-warning-soft-foreground` (● uncommitted), `text-muted-foreground` for neutral words like "clean" or "—". A status dot is `size-2 rounded-full bg-success` (or `bg-destructive`).

## Design rules

**Colors: tokens only.** Every color comes from the theme tokens through Tailwind classes. Never use hex, `rgb()`, or Tailwind's own palette (`bg-blue-500`, `text-gray-600`). Those don't follow the palette or dark mode.

| Use | Classes |
| --- | --- |
| Page / text | `bg-background`, `text-foreground`, `text-muted-foreground` |
| Surfaces | `bg-card` (+ `text-card-foreground`), `bg-popover`, `bg-muted`, `bg-secondary` |
| Brand | `bg-primary text-primary-foreground` (solid), `bg-primary-soft text-primary-soft-foreground` (tinted) |
| Second brand color | `bg-highlight`, `bg-highlight-soft text-highlight-soft-foreground` |
| Status | `success`, `warning`, `info`, `destructive`, each solid (`bg-success`) or soft (`bg-success-soft text-success-soft-foreground`) |
| Lines | `border` (uses `--border`), `border-input`, `ring-ring` |
| Hover on neutral items | `hover:bg-accent hover:text-accent-foreground` |
| Drawer only | `sidebar-*` tokens |
| Charts | `var(--series-1)` … `var(--series-6)`, `var(--series-other)`, via `SERIES_COLORS` / `colorForSeries` |

Opacity modifiers are fine (`bg-primary/10`). Status hues mean the same thing in every palette: green = good, amber = needs attention, red = error or destructive, blue = information. Don't use them for decoration.

**Components first.** Use the kit before writing markup: `Button` (variants `default`, `soft`, `outline`, `secondary`, `ghost`, `link`, `destructive`; sizes `sm`, `default`, `lg`, `icon`), `Card` + `CardHeader`/`CardTitle`/`CardDescription`/`CardAction`/`CardContent`/`CardFooter`, `Badge` for status, `Dialog` for modal tasks, `DropdownMenu` for row actions, `Tooltip` for icon-only buttons, `Segmented` for a compact 2–4 option toggle (view mode, filter, time range), `Popover` for a free-form floating panel (searchable pickers, small forms), `NativeSelect` for picking from a list, `Switch` for on/off settings, `StatTile` for KPIs, `FileTree` for a collapsible tree of folders and pages (docs sidebars, file browsers; pass a filter `Input`'s value as `filter`), and for pages full of lists `TableCard` + `Table`, `StatusStrip` and `DivergenceBar` (see "Dense data pages").

Need a component the kit doesn't have (tabs that switch panels inside a card, sheet, command, calendar)? Add it with **`npm run ui:add -- <name>`**, not `npx shadcn add` directly. The wrapper runs the shadcn CLI, so the file lands in `src/components/ui/` styled with the theme tokens. Then it points the new file's `cn` import at `@/lib/utils`, because shadcn 4 otherwise adds a separate `cn` npm package. Afterwards, check the new component's colors are token classes. Restyle surfaces to match the kit if needed (e.g. active states use `bg-card shadow-elevation-1` like `Segmented`).

**Layout and spacing.**
- Blocks on a page: `flex flex-col gap-8`. Cards in a grid: `gap-4`. Inside a card: `gap-4` or `gap-6`.
- Responsive grids always set a base column: `grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`. Without `grid-cols-1`, the column grows to fit its content and the page scrolls sideways on phones.
- Give flex children that hold long text `min-w-0` and the text `truncate`.
- **The shell.** The top bar is 40px and always visible; the icon rail is 60px. Things that stick under the top bar use `top-(--sticky-top)` (`top-(--sticky-top-padded)` when they also clear the page's 32px padding), not `top-10` / `top-18`: with top navigation the bar sits outside the page's scroll area and these variables drop to 0 and 32px.
- **Scrollbars** are one app-wide floating pill (`theme.css`). Don't set `scrollbar-width` or `scrollbar-color` globally (Chromium then ignores the pill); hide a bar on one container with `[&::-webkit-scrollbar]:hidden`.
- **Saving forms.** A form that keeps a draft and saves as a unit ends with `SaveBar` (`src/components/ui/save-bar.tsx`): sticky at the bottom while there are unsaved changes ("2 unsaved changes", Discard, Save; `blocked` says why Save can't run), then "Saved. Safe to leave." only once the save is confirmed (`savedAt: savedNow()`), and errors with Try again. Count changes with `countChanges(saved, draft)` from `src/lib/changes.ts`. Keep it outside anything with `overflow: hidden`. Dialogs keep their footer buttons; switches that act at once stay immediate.
- One primary (`default`) button per view. Everything else is `outline`, `ghost`, `soft` or `secondary`.
- Page titles come from `PageHeader` or one of the other headers (see "Choosing a page header"). Don't add another `h1`.
- Radius comes from the theme (`rounded-md`, `rounded-lg`, `rounded-xl`). Don't use arbitrary values.

**Type.** Inter is the UI font. `font-mono` is for code and ids: Cascadia Mono, a system font (Consolas or the platform mono elsewhere), nothing bundled. Don't bring back JetBrains Mono: not in a font stack, an SVG or a package. Use `tabular-nums` for numbers that line up. Sizes: `text-2xl` page titles (in PageHeader), `text-sm` body, `text-xs` meta and labels.

**Accessibility.** Every input has a `Label`. Icon-only buttons get an `aria-label` (and usually a `Tooltip`). Use `button` for actions and links for navigation. Don't remove focus rings.

## Theme

- The person picks mode and palette in Settings > Appearance, or toggles light/dark in the top bar. The choice is saved under `APP.storagePrefix`.
- To change the app's default look, set `defaultMode` / `defaultPalette` in `src/app/config.ts` (palette ids are in `src/lib/palettes.ts`). That's all it takes: the theme is applied before React's first render. The `:root` values in `theme.css` only show for the instant before the script loads.
- To add a brand palette, add an entry to `PALETTES` in `src/lib/palettes.ts` (primary hue/chroma, neutral hue/chroma, drawer style). Don't edit token values in `theme.css` to restyle. `theme.ts` overwrites them at runtime.
- Picture themes are palettes with a `backdrop`: a drawing behind the app, with the page, cards and drawer as frosted glass (`layout: 'panel'`, `'glass'`, or `'liquid'` for clearer, heavier glass with lit edges over dark, moody pictures). To add one, write a drawing module in `scripts/backdrops/` (copy one that exists; helper files start with `_`), run `npm run backdrops -- <id>` (it renders the drawing with Chrome into `src/assets/backdrops/<id>.webp`, `<id>-blur.webp` and `<id>-thumb.webp`), then add it to `BACKDROPS` with `picture('<id>')` and add the palette. The frost is that pre-blurred copy, not a live blur: don't add `backdrop-filter` to these themes, it makes scrolling lag. Cards on these themes are translucent; keep page content inside cards or headers so it stays readable over the picture.
- A palette with `nav: 'top'` drops the drawer: the nav sections become menus in a full-width top bar (`TopNav`), and Settings becomes a gear icon. On picture themes the bar lies on the picture and the page is one rounded frosted sheet below it. Cloud (the default), Porcelain, Linen and Meridian do this; they share the ribbon drawing in `scripts/backdrops/_ribbons.mjs` and near-neutral glass (`neutralGlass` in `palettes.ts`). Code that needs to know reads `useNavPlacement()` from `src/lib/theme.ts`.
- Read the current mode with `useThemeMode()` when code needs it (e.g. a chart library's theme option).

## Don't

- Don't add another CSS framework, component library or icon set.
- Don't put new global CSS in `theme.css` for one feature. Use Tailwind classes in the component.
- Don't call `localStorage` directly. Use `prefs`, which handles blocked storage and prefixes keys per app.
- Don't change the drawer, top bar or theme system to build a feature. If the app truly needs a different shell, change `AppShell` once, deliberately.

## Starting a new app from this template

1. Set `name`, `tagline` and `storagePrefix` in `src/app/config.ts`, `"name"` (and `build.productName` / `build.appId` if you'll ship the desktop app) in `package.json` (then `npm install` to sync the lockfile), and `<title>` in `index.html`.
2. Decide which catalog sections the app keeps. Point the first `NAV` item at the app's own home page and delete the sections you don't need from `src/app/routes.tsx`, then delete their files: dashboards are `src/pages/lab/`, `src/features/lab/`, `public/data/` and `scripts/fetch-snapshots.mjs`; wiki pages are `src/pages/wiki/` and `src/features/wiki/`; header examples are `src/pages/headers/` (keep the header components themselves). Keep `ComponentsPage` as a usage reference until the app no longer needs it. Delete `PlaceholderPage` once no route uses it. Run `npm run build` to catch anything still imported.
3. Replace `public/favicon.svg` and `build/icon.png` (they show an "M"). Optionally swap the `BrandTile` initial for a logo.
4. No desktop app? Remove `electron/`, `build/`, the `main`, `app` and `app:dist` entries and the `build` block in `package.json`, and the `electron` / `electron-builder` dev dependencies.
5. Rewrite `README.md` for the app.
