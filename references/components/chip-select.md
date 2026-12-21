---
component: Chip Select
category: Interactive
variants: [single-select, multi-select]
related: [toggle-and-segment, select-dropdown, checkbox-and-toggle, filter-chips]
---

# Chip Select

> A wrapping set of pill-shaped choices where every option stays visible, picked with a single click — one at a time, or several when multi-select is on.

## Overview

Chip Select lays out each option as a rounded-full pill that sizes to its label and wraps onto new lines as needed. The selected pill fills dark (`gray-800`, white text); unselected pills are white with the standard border. The selected look comes from `aria-checked:` classes, so the styling always matches the ARIA state. In the webapp it is the `app-chip-select` component; first used for the lead Disqualify reasons (kanban/details Disqualify dialog and the listing's bulk Update Stage dialog).

## When to Use

- Picking one reason, category or tag from a fixed list of roughly 4–15 short options, where seeing every option at once helps the user decide (e.g. disqualification reasons).
- The same, with several picks allowed (multi-select).
- Replacing a long vertical radio list in a dialog, so all options show without scrolling.

## When NOT to Use

- Two or three options that switch a view or mode — use [Toggle & Segment](./toggle-and-segment.md).
- Long, searchable or server-loaded lists (more than ~15 options) — use [Select / Dropdown](./select-dropdown.md).
- Independent on/off settings — use [Checkbox & Toggle](./checkbox-and-toggle.md).
- Showing active filters that can be cleared — use [Filter Chips](./filter-chips.md).

## Variants

| Variant | Description |
|---------|-------------|
| single-select | Default. Behaves as a radio group: clicking a pill selects it, clicking the selected pill keeps it selected. |
| multi-select | Behaves as a group of checkboxes: each click toggles that pill. |

## HTML Structure

```html
<!-- Field label sits outside the group and names it -->
<legend id="reason-label" class="text-base text-gray-600 mb-2">Reason</legend>

<!-- SINGLE-SELECT: role="radiogroup", pills are role="radio" -->
<div class="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="reason-label" aria-required="true">
  <button type="button" role="radio" aria-checked="true" tabindex="0" title="Over budget"
    class="max-w-full h-8 px-3 flex items-center rounded-full border border-border bg-white text-base text-gray-600 transition-colors duration-150 hover:bg-gray-100 aria-checked:border-gray-800 aria-checked:bg-gray-800 aria-checked:text-white aria-checked:hover:bg-gray-800">
    <span class="truncate leading-tight">Over budget</span>
  </button>
  <button type="button" role="radio" aria-checked="false" tabindex="-1" title="Chose a competitor"
    class="max-w-full h-8 px-3 flex items-center rounded-full border border-border bg-white text-base text-gray-600 transition-colors duration-150 hover:bg-gray-100 aria-checked:border-gray-800 aria-checked:bg-gray-800 aria-checked:text-white aria-checked:hover:bg-gray-800">
    <span class="truncate leading-tight">Chose a competitor</span>
  </button>
  <!-- … -->
</div>

<!-- MULTI-SELECT: role="group", pills are role="checkbox", every pill is a Tab stop -->
<div class="flex flex-wrap gap-2" role="group" aria-labelledby="tags-label">
  <button type="button" role="checkbox" aria-checked="true" tabindex="0" title="Residential"
    class="max-w-full h-8 px-3 flex items-center rounded-full border border-border bg-white text-base text-gray-600 transition-colors duration-150 hover:bg-gray-100 aria-checked:border-gray-800 aria-checked:bg-gray-800 aria-checked:text-white aria-checked:hover:bg-gray-800">
    <span class="truncate leading-tight">Residential</span>
  </button>
  <!-- … -->
</div>
```

## Dos & Don'ts

### Do

- Keep labels short (one to five words); a label wider than the row truncates with an ellipsis and shows in full on hover via `title`.
- Put the field label and the required/error text outside the group, and link them with `aria-labelledby` / `aria-describedby`.
- Set `aria-invalid="true"` on the group when the field fails validation, and show the error text below it.

### Don't

- Don't restyle the pills with custom colors or radius; the selected state comes from `aria-checked:` classes, so styling and ARIA state cannot drift apart.
- Don't use it for navigation or view switching.
- Don't mix chip and radio presentations for the same set of options in different screens.

## Accessibility

- Single-select: the container is `role="radiogroup"` and each pill is `role="radio"` with `aria-checked`. There is one Tab stop — the selected pill, or the first pill when none is selected. Arrow keys move to the next/previous pill and select it (wrapping at the ends); Home/End jump to the first/last.
- Multi-select: the container is `role="group"` and each pill is `role="checkbox"`; every pill is a Tab stop and Space/Enter toggle it.
- Each pill carries its full label in `title`, so truncated labels stay readable on hover.

## Related Components

- [Toggle & Segment](./toggle-and-segment.md) — two or three mutually exclusive view modes.
- [Select / Dropdown](./select-dropdown.md) — long or searchable option lists.
- [Filter Chips](./filter-chips.md) — active, dismissible filter criteria.
