---
component: KPI Card Grid
category: Data Display
variants: [default, clickable, loading, error, overflow]
related: [stats-cards, cards, badges-and-tags, loading-shimmer, hub-page-layout]
---

# KPI Card Grid

> A single row of read-only KPI cards for dashboards and hub overview pages. Each card shows a label, a formatted value and an optional change badge. When the cards don't fit, the row scrolls sideways instead of wrapping.

## Overview

The KPI Card Grid shows headline numbers at the top of a hub / overview page (see [Hub Page Layout](./hub-page-layout.md)). Cards are white, lightly bordered, softly shadowed and use the large radius (`rounded-2xl`), the same style as the Sense home cards. The grid only presents data: values arrive already formatted, and a click either does nothing or opens another page. The Lead Hub Overview was the first screen to use it (`app-kpi-card-grid` in the webapp).

## When to Use

- A row of headline metrics on a dashboard or hub overview page (e.g. "New today", "Conversion rate").
- Metrics that are read-only, or where a click opens another page (navigation), not a filter on a list below.
- Metrics that carry a period-over-period change badge (`+12%`, `-5%`).

## When NOT to Use

- Status tiles above a list where clicking a tile filters that list — use [Stats Cards](./stats-cards.md).
- A record, listing or details page — KPI cards are a hub style; use [Stats Cards](./stats-cards.md) above a table.
- A single field and value inside a detail panel — use [Cards](./cards.md).
- Rich content per tile (icons, descriptions, actions, charts) — use [Cards](./cards.md).

## Variants

| Variant | Description |
|---------|-------------|
| default | Read-only card: a plain `<div>`. |
| clickable | A native `<button>` with `hover:bg-gray-50 hover:border-gray-200` and a focus ring; use when the card opens another page. |
| loading | Shimmer cards with two `animate-shimmer` bars each; render as many as the cards that will load. |
| error | One inline error bar with Retry in place of the whole row. |
| overflow | The row is wider than the page: round chevron buttons and an edge fade appear on a side with hidden cards. |

## HTML Structure

```html
<!-- Default row (cards fit: no chevrons, no fade) -->
<div class="relative">
  <div class="kpi-card-scroller flex gap-3 overflow-x-auto snap-x snap-proximity scroll-px-1 -m-1 p-1">

    <!-- Read-only card -->
    <div class="flex-1 min-w-50 snap-start rounded-2xl border border-gray-100 bg-white shadow-sm px-4 py-3.5 flex flex-col gap-2">
      <span class="flex items-start justify-between gap-2">
        <span class="text-base text-gray-500 leading-tight">New today</span>
        <span class="flex-shrink-0 rounded-md leading-tight px-1.5 py-0.5 text-md font-medium text-blue-500 bg-blue-50">+12%</span>
      </span>
      <span class="text-2xl font-semibold text-gray-800 leading-tight">24</span>
    </div>

    <!-- Clickable card (opens another page) -->
    <button type="button" class="flex-1 min-w-50 snap-start rounded-2xl border border-gray-100 bg-white shadow-sm px-4 py-3.5 flex flex-col gap-2 text-left cursor-pointer transition-colors hover:bg-gray-50 hover:border-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300">
      <span class="flex items-start justify-between gap-2">
        <span class="text-base text-gray-500 leading-tight">Conversion rate</span>
        <span class="flex-shrink-0 rounded-md leading-tight px-1.5 py-0.5 text-md font-medium text-red-600 bg-red-50">-2.1%</span>
      </span>
      <span class="text-2xl font-semibold text-gray-800 leading-tight">4.8%</span>
    </button>

    <!-- Neutral change badge -->
    <div class="flex-1 min-w-50 snap-start rounded-2xl border border-gray-100 bg-white shadow-sm px-4 py-3.5 flex flex-col gap-2">
      <span class="flex items-start justify-between gap-2">
        <span class="text-base text-gray-500 leading-tight">Avg. response time</span>
        <span class="flex-shrink-0 rounded-md leading-tight px-1.5 py-0.5 text-md font-medium text-gray-600 bg-gray-100">—</span>
      </span>
      <span class="text-2xl font-semibold text-gray-800 leading-tight">2h 15m</span>
    </div>

  </div>
</div>

<!-- Overflow: cards hidden on both sides. Each chevron and fade class is present only while that side has hidden cards. -->
<div class="relative">
  <div class="kpi-card-scroller kpi-card-scroller--fade-start kpi-card-scroller--fade-end flex gap-3 overflow-x-auto snap-x snap-proximity scroll-px-1 -m-1 p-1">
    <!-- …cards as above -->
  </div>
  <button type="button" aria-label="Previous"
    class="absolute left-1 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-md hover:bg-gray-50">
    <i class="ti ti-chevron-left text-xl" aria-hidden="true"></i>
  </button>
  <button type="button" aria-label="Next"
    class="absolute right-1 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-md hover:bg-gray-50">
    <i class="ti ti-chevron-right text-xl" aria-hidden="true"></i>
  </button>
</div>

<!-- Loading: one shimmer card per card that will load -->
<div class="flex gap-3 overflow-hidden" aria-busy="true">
  <div class="flex-1 min-w-50 rounded-2xl border border-gray-100 bg-white shadow-sm px-4 py-3.5 flex flex-col gap-3" aria-hidden="true">
    <div class="h-3 w-2/3 bg-gray-100 rounded animate-shimmer"></div>
    <div class="h-6 w-1/3 bg-gray-100 rounded animate-shimmer"></div>
  </div>
  <!-- …repeat -->
</div>

<!-- Error: inline bar, icon and text on the left, Retry on the right -->
<div role="alert" class="rounded-2xl border border-gray-100 bg-white shadow-sm p-4 flex items-center justify-between gap-3">
  <p class="flex items-center gap-2 text-base text-gray-500 leading-tight">
    <i class="ti ti-alert-circle text-lg text-gray-400" aria-hidden="true"></i>
    Couldn't load lead stats.
  </p>
  <button type="button" class="inline-flex items-center space-x-1 text-md font-medium leading-tight border border-border text-gray-600 hover:bg-gray-50 px-1.5 py-1 rounded-lg cursor-pointer">
    <i class="ti ti-refresh" aria-hidden="true"></i>
    <span>Retry</span>
  </button>
</div>
```

## Dos & Don'ts

### Do

- Format values (counts, percentages, durations, currency) before they reach the card.
- Render as many shimmer cards as the cards that will load, so the layout does not shift.
- Keep labels short; a card never shrinks below `min-w-50`, the row scrolls instead.
- Show a side's chevron and fade only while cards are hidden past that side.

### Don't

- Don't wrap the row onto a second line or stack the cards; the row scrolls sideways.
- Don't use a KPI card as a list filter (no selected state); that is [Stats Cards](./stats-cards.md).
- Don't use green for a rise; the change badge is blue for a rise or no change, red for a drop, gray for neutral.
- Don't put the white fade on as an overlay `div`; use the `kpi-card-scroller--fade-*` mask classes.
- Don't use KPI cards on record, listing or details pages.

## Patterns & Rules

1. **Card surface** — `rounded-2xl border border-gray-100 bg-white shadow-sm px-4 py-3.5`, the same padding on shimmer cards; the error bar uses `p-4`.
2. **Card content** — Label `text-base text-gray-500`, value `text-2xl font-semibold text-gray-800`, both `leading-tight`, `gap-2` between them. The value is the only `font-semibold` text on a hub page.
3. **Change badge tones** — `positive` (a rise or no change) = `text-blue-500 bg-blue-50`, matching the stats-card count badge; `negative` (a drop) = `text-red-600 bg-red-50`; `neutral` = `text-gray-600 bg-gray-100`. Badge box: `flex-shrink-0 rounded-md leading-tight px-1.5 py-0.5 text-md font-medium`. This is an exception to the "green for success" badge rule in [Badges & Tags](./badges-and-tags.md). No badge when there is no change label.
4. **One scrolling row, never wrapping** — Cards are `flex-1 min-w-50`: they share the row equally and, once they reach `min-w-50`, the row scrolls sideways (scroll snap, hidden scrollbar). The `p-1 -m-1` pair on the scroller leaves room for the card shadow and focus ring.
5. **Chevrons and fade** — A round chevron (`h-10 w-10 rounded-full shadow-md`) and a 4rem `mask-image` edge fade appear only on a side with hidden cards. A chevron click scrolls 80% of the row width, instantly under reduced motion.
6. **Shimmer loading** — Each shimmer card has two `animate-shimmer` bars (`h-3 w-2/3` label, `h-6 w-1/3` value) with `gap-3`, per [Loading Shimmer](./loading-shimmer.md).
7. **Loading wins over error** — While loading, show the shimmer row even if the last load failed.

## Accessibility

- Clickable cards are native `<button type="button">` elements with a visible focus ring; read-only cards are plain `<div>`s, so they are not announced as interactive.
- The loading row carries `aria-busy="true"`; shimmer cards are `aria-hidden="true"`.
- The error bar has `role="alert"` so screen readers announce it.
- Chevron buttons have an `aria-label` ("Previous" / "Next"); their icons are `aria-hidden="true"`.
- The row still scrolls with the keyboard (focus moves into hidden cards), the wheel, trackpad and touch; the chevrons are an extra.

## Related Components

- [Stats Cards](./stats-cards.md) — list-page tiles that act as filters.
- [Hub Page Layout](./hub-page-layout.md) — where the KPI row sits and the horizontal overflow row rules.
- [Cards](./cards.md) — general surface for richer content.
- [Badges & Tags](./badges-and-tags.md) — badge colour rules.
