---
component: Hub Page Layout
category: Application Layouts
variants: [overview, listing]
related: [kpi-card-grid, cards, toggle-and-segment, search-input, loading-shimmer, empty-states, typography]
---

# Hub Page Layout

> The layout for a module's hub / overview pages: a landing page people scan rather than work in. It follows the Sense home and Agent Studio style so the product reads as one app.

## Overview

A hub page is centred and capped at 85rem, has its own `h1` instead of the breadcrumb bar, and is built from soft, rounded, lightly shadowed cards: a row of [KPI cards](./kpi-card-grid.md) and `rounded-3xl` section cards with `text-xl` titles and list rows without dividers. Lead Hub → Overview, Campaigns and Sources are the first hub pages; future module home pages use the same layout.

Hub pages are the **only** place these rules apply. Record, listing and details screens keep the breadcrumb, tables, flat `rounded-lg` cards, `text-lg` titles and dividers. See [Usage Guide → Page types](../usage-guide.md#page-types).

## When to Use

- A module's home or overview page that summarises the module: headline numbers, things that need attention, my tasks, recent activity.
- A hub listing such as Lead Hub → Campaigns, where items are shown as cards with a status filter above them.

## When NOT to Use

- A record details page — use [Full Details Page Layout](./details-page-layout.md).
- A listing of operational records that people work through (Jobs, Invoices, Contacts) — use [Tables](./tables.md) with the [Breadcrumb](./breadcrumb.md) and [Toolbar Row](./toolbar-row.md).
- A drawer, dialog or form — keep their own rules even when they open from a hub page.

## Variants

| Variant | Description |
|---------|-------------|
| overview | Title, a KPI row, then section cards in one stack (two independent columns from `lg`). |
| listing | Title, a sticky toolbar with a segmented status filter (with counts), search and the primary button, then a grid of cards. |

## Building blocks

| Block | Classes |
|---|---|
| Page scroll area | `flex flex-col flex-auto min-w-0 bg-theme-light overflow-y-auto zuper-scrollbar` |
| Page container | `w-full hub-page mx-auto flex flex-col gap-6 px-4 sm:px-6 py-6` (`hub-page` caps it at 85rem) |
| Page title | `h1` `text-3xl font-medium text-gray-800 leading-tight pt-2` |
| Section card | `section` `rounded-3xl border border-gray-100 bg-white shadow-sm p-5 flex flex-col gap-4` |
| Section title | `h2` `text-xl font-medium text-gray-800 leading-tight`, no icon |
| Title count | [Count badge](./badges-and-tags.md): `px-1.5 py-0.5 text-md font-normal border border-border rounded-lg bg-gray-50 text-gray-700 leading-tight` |
| "View all" ghost button | `text-base leading-tight text-blue-500 hover:text-blue-700 px-1 py-0.5 rounded-md`, no font weight |
| Header secondary button | `text-md font-medium leading-tight border border-border text-gray-600 bg-white hover:bg-gray-50 px-1.5 py-1 rounded-lg` |
| List | `ul` `flex flex-col -mx-2` (the `-mx-2` lines row text up with the title) |
| List row | `w-full flex items-center gap-3 p-2 rounded-xl text-left transition-colors hover:bg-gray-50`, no dividers |
| KPI row | [KPI Card Grid](./kpi-card-grid.md) |

## HTML Structure

### Overview page

```html
<div class="flex flex-col flex-auto min-w-0 bg-theme-light overflow-y-auto zuper-scrollbar">
  <div class="w-full hub-page mx-auto flex flex-col gap-6 px-4 sm:px-6 py-6">
    <h1 class="w-full text-3xl font-medium text-gray-800 leading-tight pt-2">Lead Hub</h1>

    <!-- KPI row: see kpi-card-grid.md -->

    <!-- Section cards: one stack below lg, two independent columns from lg -->
    <div class="flex flex-col gap-6 lg:flex-row lg:items-start">
      <div class="flex flex-col gap-6 lg:flex-1 lg:min-w-0">
        <!-- section card -->
      </div>
      <div class="flex flex-col gap-6 lg:flex-1 lg:min-w-0">
        <!-- section card -->
      </div>
    </div>
  </div>
</div>
```

### Section card with a list

```html
<section aria-labelledby="needs-attention-title" class="rounded-3xl border border-gray-100 bg-white shadow-sm p-5 flex flex-col gap-4">
  <div class="flex items-center justify-between gap-2">
    <h2 id="needs-attention-title" class="flex items-center gap-1.5 min-w-0 text-xl font-medium text-gray-800 leading-tight">
      Needs attention
      <span class="px-1.5 py-0.5 text-md font-normal border border-border rounded-lg bg-gray-50 text-gray-700 leading-tight">12</span>
    </h2>
    <button type="button" class="flex-shrink-0 inline-flex items-center space-x-1 text-base leading-tight text-blue-500 hover:text-blue-700 px-1 py-0.5 rounded-md cursor-pointer">
      <span>View all</span>
    </button>
  </div>
  <div class="min-w-0 flex flex-col">
    <ul class="flex flex-col -mx-2">
      <li>
        <button type="button" class="group w-full flex items-center gap-3 p-2 rounded-xl text-left transition-colors hover:bg-gray-50">
          <span class="flex-shrink-0 w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-700">
            <i class="ti ti-clock" aria-hidden="true"></i>
          </span>
          <span class="flex flex-col min-w-0 flex-1">
            <span class="text-base font-medium text-gray-700 group-hover:text-gray-800 leading-tight truncate">Maria Lopez</span>
            <span class="text-sm text-gray-500 leading-tight mt-1 truncate">No follow-up for 5 days · 2h ago</span>
          </span>
          <i class="ti ti-chevron-right flex-shrink-0 text-gray-400 group-hover:text-gray-600" aria-hidden="true"></i>
        </button>
      </li>
      <!-- more rows -->
    </ul>
  </div>
</section>
```

The header's right side holds either the "View all" ghost button or a secondary button (e.g. "+ Add task"). When both are needed, put "View all" right after the title and the secondary button at the right end:

```html
<div class="flex items-center justify-between gap-2">
  <div class="flex items-center gap-1.5 min-w-0">
    <h2 class="flex items-center gap-1.5 text-xl font-medium text-gray-800 leading-tight">
      Tasks
      <span class="px-1.5 py-0.5 text-md font-normal border border-border rounded-lg bg-gray-50 text-gray-700 leading-tight">8</span>
    </h2>
    <button type="button" class="inline-flex items-center space-x-1 text-base leading-tight text-blue-500 hover:text-blue-700 px-1 py-0.5 rounded-md cursor-pointer">
      <span>View all</span>
    </button>
  </div>
  <button type="button" class="inline-flex items-center space-x-1 text-md font-medium leading-tight border border-border text-gray-600 bg-white hover:bg-gray-50 px-1.5 py-1 rounded-lg cursor-pointer">
    <i class="ti ti-plus" aria-hidden="true"></i>
    <span>Add task</span>
  </button>
</div>
```

### Section card states

Replace the list inside `<div class="min-w-0 flex flex-col">` with one of these. Show "View all" and the header buttons only once rows are listed.

```html
<!-- Loading: three bars (or rows shaped like the real rows), see loading-shimmer.md -->
<div class="flex flex-col gap-3" aria-busy="true">
  <div class="h-10 w-full rounded-xl bg-gray-100 animate-shimmer" aria-hidden="true"></div>
  <div class="h-10 w-full rounded-xl bg-gray-100 animate-shimmer" aria-hidden="true"></div>
  <div class="h-10 w-full rounded-xl bg-gray-100 animate-shimmer" aria-hidden="true"></div>
</div>

<!-- Error: centred block with Retry, see empty-states.md -->
<div role="alert" class="p-6 flex flex-col items-center justify-center gap-2">
  <i class="ti ti-alert-circle text-2xl text-gray-400" aria-hidden="true"></i>
  <p class="text-base text-gray-500 leading-tight">Couldn't load leads that need attention.</p>
  <button type="button" class="inline-flex items-center space-x-1 text-md font-medium leading-tight border border-border text-gray-600 hover:bg-gray-50 px-1.5 py-1 rounded-lg cursor-pointer">
    <i class="ti ti-refresh" aria-hidden="true"></i>
    <span>Retry</span>
  </button>
</div>

<!-- Empty: small centred icon and one line, see empty-states.md -->
<div role="status" class="p-6 flex flex-col items-center justify-center gap-2">
  <i class="ti ti-circle-check text-2xl text-gray-400" aria-hidden="true"></i>
  <p class="text-base text-gray-500 leading-tight">No leads need attention right now.</p>
</div>
```

### Listing page (cards with a status filter)

```html
<div class="flex flex-col flex-auto min-w-0 bg-theme-light">
  <div class="flex-1 min-h-0 flex flex-col overflow-y-auto zuper-scrollbar">
    <div class="flex-1 flex flex-col w-full hub-page mx-auto px-4 sm:px-6">
      <h1 class="w-full text-3xl font-medium text-gray-800 leading-tight pt-8">Campaigns</h1>

      <!-- Sticky toolbar: segments on the left; search then the primary button on the right -->
      <div class="sticky top-0 z-10 bg-theme-light pt-4 pb-4 flex flex-col md:flex-row md:items-center gap-3">
        <div class="min-w-0 overflow-x-auto scrollbar-hide">
          <!-- Segmented control "with count", see toggle-and-segment.md -->
        </div>
        <div class="flex items-center gap-2 w-full md:w-auto md:ml-auto">
          <div class="relative flex-1 md:flex-none">
            <!-- Search input, see search-input.md -->
          </div>
          <!-- Standard Button — Primary (button.md) at h-8, the toolbar's 32px height -->
          <button type="button" class="h-8 flex-shrink-0 inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-border text-sm text-gray-600 outline-none cursor-pointer transition-colors hover:bg-primary px-2 bg-primary text-white border-transparent font-medium">
            <em class="ti ti-plus text-lg" aria-hidden="true"></em>
            <span class="leading-tight text-base font-normal">New campaign</span>
          </button>
        </div>
      </div>

      <div class="flex-1 flex flex-col pb-4">
        <div class="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <!-- rounded-2xl border border-gray-200 bg-white cards; the last tile may be a dashed "New campaign" button:
               flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-300 text-gray-500
               text-base font-medium hover:border-gray-400 hover:bg-gray-50 hover:text-gray-700 -->
        </div>
      </div>
    </div>
  </div>
</div>
```

## Horizontal overflow row

Use this when a row of cards must stay on one line (the KPI row is the first user). The cards share the row and stop shrinking at `min-w-50`; past that the row scrolls sideways instead of wrapping.

- Scroller: `kpi-card-scroller flex gap-3 overflow-x-auto snap-x snap-proximity scroll-px-1 -m-1 p-1` (the `p-1` / `-m-1` pair leaves room for the card shadow and focus ring). `kpi-card-scroller` (in `tokens.css`) hides the scrollbar.
- Cards: `flex-1 min-w-50 snap-start`.
- A round chevron button, `absolute top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-md hover:bg-gray-50`, at `left-1` or `right-1`.
- An edge fade: add `kpi-card-scroller--fade-start` / `kpi-card-scroller--fade-end`. It is a `mask-image`, not a white overlay, so it works on any background.
- Show a side's chevron and fade **only while cards are hidden past that side**. A row that fits shows neither.
- A chevron click scrolls 80% of the row width (instantly under reduced motion).

[KPI Card Grid](./kpi-card-grid.md) has the full markup.

## Dos & Don'ts

### Do

- Put the page title in the page as an `h1`; a hub page has no breadcrumb bar.
- Keep `gap-6` between the title, the KPI row and the section cards.
- Give every section card an `h2` and point the `section`'s `aria-labelledby` at it.
- Use a count badge after a section title when the list is a preview of a longer list, and pair it with "View all".
- Keep the same box for loading, error and empty states as for the loaded card, so nothing below moves when data arrives.

### Don't

- Don't use hub classes (`hub-page`, `rounded-2xl`, `rounded-3xl`, `shadow-sm` on resting cards, `text-3xl` titles, divider-less rows) on record, listing or details screens.
- Don't put an icon before a hub section title.
- Don't add dividers (`divide-y`, `border-b`) between hub list rows; the row hover and spacing separate them.
- Don't give "View all" a font weight, or use `text-md` for it; it is `text-base`.
- Don't stretch a hub page across wide screens; always use the `hub-page` container.
- Don't put a status filter for a hub listing in the breadcrumb as tabs; use the segmented control on the page.

## Patterns & Rules

1. **Two radii** — Section cards are `rounded-3xl p-5`; KPI cards and other small tiles (campaign cards, the dashed "New" tile) are `rounded-2xl`. Both use `border border-gray-100 bg-white shadow-sm`.
2. **Typography** — Page title `text-3xl font-medium`, section title `text-xl font-medium`, row title `text-base font-medium text-gray-700`, row detail `text-sm text-gray-500`. `font-semibold` appears only in KPI values.
3. **Two columns from `lg`** — Below `lg` the section cards form one stack. From `lg` they sit in two independent columns (`lg:flex-row lg:items-start`, each column `lg:flex-1 lg:min-w-0`), so a short card leaves no blank space under it.
4. **Long lists scroll inside the card** — When a section can list many rows, cap its list (e.g. `max-h-140 overflow-y-auto zuper-scrollbar`) and link to the full list with "View all".
5. **Error states** — A KPI or stat row uses the inline error bar; a section card with a list uses the centred error block. See [Empty States](./empty-states.md).
6. **Empty-state tone** — A hub empty state may use a short warm title plus one plain factual sentence. See [Empty States](./empty-states.md).

## Accessibility

- One `h1` per page; each section card is a `section` labelled by its `h2`.
- List rows are native `<button>`s (or links when they navigate) inside `<li>`s.
- Loading containers carry `aria-busy="true"` and shimmer bars `aria-hidden="true"`; error blocks carry `role="alert"`, empty blocks `role="status"`.
- Decorative icons carry `aria-hidden="true"`.

## Related Components

- [KPI Card Grid](./kpi-card-grid.md) — the KPI row at the top of an overview page.
- [Cards](./cards.md) — the section card variant.
- [Toggle & Segment](./toggle-and-segment.md) — the "with count" segmented control used in a hub listing's toolbar.
- [Loading Shimmer](./loading-shimmer.md) and [Empty States](./empty-states.md) — the hub list shimmer, error and empty patterns.
