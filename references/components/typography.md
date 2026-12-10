---
component: Typography
category: Design System Foundations
variants: [heading, body, caption, label, code]
related: [colors, spacing-and-icons]
---

# Typography

> Typography provides a consistent set of text size and weight utilities that establish visual hierarchy and readability across the Zuper UI.

## Overview

The Typography system is a scale of eight size classes (`text-xs` through `text-3xl`) paired with three font weights (`font-normal`, `font-medium` and, for big numbers only, `font-semibold`), all rooted in a custom rem scale calibrated for Zuper's dense data interfaces. Each size class maps to a precise rem value — for example, `text-base` is 0.9rem and `text-lg` is 1rem — ensuring pixel-perfect consistency without ad-hoc font-size overrides. Typography is the backbone of visual hierarchy in the design system: every heading, body copy, caption, form label, and inline code snippet is expressed through these classes.

## When to Use

- Use `text-3xl font-medium` for a hub / overview page title (`h1`), `text-xl font-medium` for a hub section title and `text-lg font-medium` for a panel, drawer or card title.
- Use `text-2xl font-semibold` only for a big number, such as a KPI or stats card value.
- Use `text-base font-normal` for primary body copy and form field values where readability at small sizes is critical.
- Use `text-sm font-normal` for secondary descriptive text, helper text beneath form fields, and sidebar metadata.
- Use `text-xs font-medium` for captions, badges, and data-dense table cell annotations.
- Use `font-mono` alongside any text size class when rendering code snippets, class names, or monospaced token values.

## When NOT to Use

- Do not use raw `text-*` utilities to communicate status colors or semantic states — use [Colors](./colors.md) instead.
- Do not apply typography classes to decorative icon-only elements where no readable text is present — use [Spacing & Icons](./spacing-and-icons.md) instead.

## Variants

| Variant | Description |
|---------|-------------|
| heading | Use `font-medium` with the size for the level: `text-3xl` page title, `text-xl` hub section title, `text-lg` panel / card title. See *Text levels* below. |
| body | Use `text-base font-normal` for the primary reading flow of forms, detail panels, and list content. |
| caption | Use `text-xs` or `text-sm` with `font-normal` for supporting annotations, timestamps, and secondary metadata below primary content. |
| label | Use `text-sm font-medium` or `text-base font-medium` for form field labels, column headers, and interactive control labels. |
| code | Pair any text size class with `font-mono` when rendering class names, tokens, identifiers, or inline technical strings. |

## HTML Structure

```html
<!-- Heading variants -->
<h1 class="text-3xl font-medium text-gray-800 leading-tight">Page Title (hub / overview pages)</h1>
<h2 class="text-xl font-medium text-gray-800 leading-tight">Hub Section Title</h2>
<h3 class="text-lg font-medium text-gray-800 leading-tight">Panel or Card Title</h3>

<!-- Big number (the only place font-semibold is used) -->
<span class="text-2xl font-semibold text-gray-800 leading-tight">4.8%</span>

<!-- Body variant -->
<p class="text-base font-normal text-gray-800">Primary body copy goes here.</p>

<!-- Caption variant -->
<span class="text-xs font-normal text-gray-600">Supporting annotation or timestamp</span>

<!-- Label variant -->
<label class="text-sm font-medium text-gray-800 leading-tight">Field Label</label>

<!-- Code / monospaced variant -->
<span class="text-base font-mono text-gray-800">text-base</span>

<!-- The three weights in use -->
<div class="text-base font-normal text-gray-800">Regular 400 — body, values, captions, counts</div>
<div class="text-base font-medium text-gray-800">Medium 500 — titles, labels, buttons</div>
<div class="text-2xl font-semibold text-gray-800">Semibold 600 — big numbers only</div>
```

## Text levels

| Level | Classes | Where |
|---|---|---|
| Page title | `h1` `text-3xl font-medium text-gray-800 leading-tight` | Hub / overview pages only. Record and listing pages show the title in the [Breadcrumb](./breadcrumb.md). |
| Hub section title | `h2` `text-xl font-medium text-gray-800 leading-tight` | Section cards on hub pages; no icon before it. |
| Panel / card title | `text-lg font-medium text-gray-800 leading-tight` | Details panels, drawers, dialogs, settings panels, cards on record pages. |
| Big number | `text-2xl font-semibold text-gray-800 leading-tight` | KPI value, stats card value. |
| Row title / field label | `text-base font-medium` | List row titles, form labels, accordion headers. |
| Body / value | `text-base font-normal` or `text-md font-normal` | Field values, descriptions. |
| Secondary | `text-sm font-normal text-gray-500` | Row details, timestamps, helper text, segment counts. |

`font-semibold` is only for big numbers. `font-bold`, `font-extrabold` and `font-light` are not used.

## Dos & Don'ts

### Do

- Combine a `text-*` size class with an explicit `font-*` weight class on every text node so size and weight are independently controlled.
- Use `leading-tight` on headings (`text-xl` and above) to keep multi-line titles visually compact in dense layouts.
- Use `text-gray-600` for secondary or supporting text and `text-gray-800` for primary readable text to maintain consistent contrast hierarchy.
- Pair `font-mono` with an existing `text-*` size class (e.g., `text-base font-mono`) when displaying technical identifiers rather than switching to a custom font stack.
- Prefer the nearest step on the defined scale (`text-xs`, `text-sm`, `text-md`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`) over arbitrary inline `font-size` values.

### Don't

- Do not invent intermediate sizes (e.g., `text-[15px]`) outside the defined scale — it breaks the rem rhythm and makes cross-component sizing inconsistent.
- Do not use `font-bold` or `font-extrabold` anywhere, and do not use `font-semibold` on titles, labels or body text — titles are `font-medium`; `font-semibold` is only for big numbers.
- Do not mix heading semantics with body-scale classes (e.g., `<h1 class="text-xs">`) — semantic HTML element choice must align with the visual size scale.
- Do not rely on `font-weight` alone to communicate meaning (e.g., errors or warnings) — always pair weight changes with a color utility from the Colors system.
- Do not omit a `text-gray-*` color class from text nodes and rely on inherited color — always set the color explicitly so components remain portable.

## Patterns & Rules

1. **Size-weight pairing** — Every text node must declare both a `text-*` size class and a `font-*` weight class; relying on browser defaults produces inconsistent output across components.
2. **Scale fidelity** — The eight-step scale (`text-xs` 0.625rem → `text-3xl` 1.5rem) uses non-standard rem values; never substitute standard Tailwind defaults or raw pixel values, as the Zuper config overrides these.
3. **Heading hierarchy** — `text-3xl` is the hub page title, `text-xl` the hub section title and `text-lg` the panel or card title; all three are `font-medium`. `text-2xl` is for big numbers (`font-semibold`), not headings. Record and details screens use `text-lg` for their titles; `text-xl` and `text-3xl` titles appear only on hub pages.
4. **Mono for tokens** — Any string that represents a code token, class name, or system identifier (as seen in the typography reference table itself) must use `font-mono` regardless of surrounding prose weight.
5. **Semantic HTML** — Use the appropriate semantic element (`<h1>`–`<h6>`, `<p>`, `<label>`, `<span>`, `<code>`) in conjunction with typography classes; do not replace semantic meaning with visual styling alone.

## Accessibility

- Headings must use the appropriate `<h1>`–`<h6>` element hierarchy; applying `text-xl font-medium` to a `<div>` without a role does not convey heading structure to assistive technology.
- Typography classes do not provide keyboard interaction on their own; interactive text (links, buttons) must still use the correct interactive element with visible focus styles.
- Ensure all `text-*` / `font-*` combinations against their background meet WCAG AA contrast ratio (4.5:1 for body text, 3:1 for large text at `text-lg` and above); use `text-gray-800` on `bg-theme-light` for compliant body text.
- Screen readers announce text content directly — do not use CSS `content` or `::before`/`::after` pseudo-elements as a substitute for real DOM text nodes.

## Related Components

- [Colors](./colors.md) — Defines the `text-gray-*`, `text-primary`, and semantic color tokens that are applied alongside typography classes to control text color.
- [Spacing & Icons](./spacing-and-icons.md) — Provides the spacing scale and icon sizing utilities that work alongside typography to control line height, padding, and inline icon alignment within text nodes.
