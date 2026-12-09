---
name: zuper-design-system
description: Use whenever designing, mocking up, or building a UI feature that should match Zuper's product design system. Triggers on "design a feature", "mock up a screen", "build this using Zuper components", or any UI request that should look like part of the Zuper product. Produces a rendered visual mockup built from real, documented Zuper component markup.
version: "1.1.0"
---

# Zuper Design System

A portable reference to Zuper's UI component library, framework-agnostic, for designing and mocking up features that look and feel like the Zuper product — without needing the Zuper webapp repo.

## When to use this skill

Use this whenever someone asks to design, mock up, sketch, or build a UI feature, screen, or flow that should match Zuper's product. This applies equally to an engineer wanting implementation-ready markup and a PM or designer wanting a visual mockup to review.

## First, decide the page type

Zuper has two kinds of screens, and they follow different rules. Decide which one you are building before you pick components. `references/usage-guide.md` → *Page types* has the full split.

- **Record, listing and details pages** (a job's details page, the Contacts list, a drawer, a form): the breadcrumb bar, tables, `rounded-lg` / `rounded-xl` flat cards, `text-lg` panel titles, rows split by dividers, full-width layout. This is the default.
- **Hub / overview pages** (a module's home or landing page that people scan rather than work in, e.g. Lead Hub → Overview, Campaigns, Sources): an in-page `h1` instead of the breadcrumb, a centred `hub-page` container capped at 85rem, `rounded-3xl` section cards and `rounded-2xl` KPI cards with `shadow-sm`, `text-xl` section titles, list rows without dividers. Build these from `references/components/hub-page-layout.md` and `references/components/kpi-card-grid.md`.

Never mix the two: hub classes (`hub-page`, `rounded-2xl`, `rounded-3xl`, `shadow-sm` on resting cards, `text-3xl` page titles) must not appear on a record, listing or details page.

## How to design a feature

1. Read `references/components-index.md` to see the full list of available components and find the ones relevant to the requested feature.
2. For each relevant component, read `references/components/<name>.md` — it documents when to use it, its exact HTML structure and Tailwind classes, dos and don'ts, and accessibility requirements.
3. Read `references/usage-guide.md` for page types and cross-component, app-wide patterns (for example: record and listing pages need a breadcrumb, tables are the only table pattern, etc.).
4. Assemble a single, complete HTML page using **only** the markup and classes documented in the component references. Never invent classes, colors, shapes, or structure that aren't shown in the docs.
5. **Load Tailwind with Zuper's theme, on every mockup, no exceptions.** In the `<head>`, add `<script src="https://cdn.tailwindcss.com"></script>`, then a `<script>` block containing `references/tailwind-config.js` verbatim. Zuper's type scale is smaller than Tailwind's default (`text-base` is 0.9rem, `text-lg` is 1rem) and its breakpoints and spacing differ (`sm` is 600px; `min-w-50` exists). Without the config every text size renders too big and classes like `min-w-50` or `h-30` do nothing.
6. **Always include `references/tokens.css` verbatim in a `<style>` block in your mockup's `<head>`, on every mockup, no exceptions.** It sets the 14px root font size, and classes like `bg-primary`, `text-primary`, `border-primary`, `bg-theme`, `bg-theme-light`, `bg-product-light`, `border-border`, `shadow-xs`, `shadow-2xs`, `animate-shimmer`, `zuper-scrollbar`, `scrollbar-hide`, `expansion-chevron-open`, `hub-page` and `kpi-card-scroller` are used throughout the component docs, but they are **not real Tailwind utilities** — they only exist because `tokens.css` defines them. Without it, these classes silently do nothing, and you (or a future Claude) may end up inventing a plausible-looking substitute color or style instead of leaving it unstyled — which is exactly how the primary brand color once got rendered as orange instead of the actual documented gray-800, because the color was guessed rather than sourced from `tokens.css`. Never guess a value for one of these classes; if `tokens.css` doesn't define it, treat that as a sign the reference package is stale, the same as a missing icon.
7. **Icons will not render as webfont classes.** The component docs show icons as `<em class="ti ti-<name>">` or `<i class="ti ti-<name>">` — that class relies on a webfont loaded from an external CDN, which artifact rendering blocks. Instead, for every icon your mockup needs: open `references/icons.svg`, find the `<svg id="<name>">...</svg>` entry matching that icon's `<name>`, and inline that entire `<svg>` element in place of the `<em>`/`<i>` tag. Keep the icon's surrounding size/color classes (e.g. `text-lg`, `text-gray-600`) on a wrapping element — each icon SVG uses `stroke="currentColor"`, so it inherits color the same way the original webfont icon did. If a `<name>` genuinely has no matching entry in `references/icons.svg`, treat that as a sign the reference package is stale — do not omit the icon or fabricate one; say so rather than shipping a mockup with a silently missing icon, since these mockups are handed to engineers as implementation references.
8. Render the assembled HTML as a visual artifact so the result is immediately visible. If artifact rendering isn't available in the current context, output the raw HTML instead.

## Font weights

- `font-normal` for body text, values, captions and counts.
- `font-medium` for every title and label: page title (`text-3xl`), hub section title (`text-xl`), panel and card title (`text-lg`), field labels, buttons.
- `font-semibold` only for big numbers, such as a KPI value (`text-2xl font-semibold`) or a stats card value.
- `font-bold` and `font-extrabold` are not used.

`references/components/typography.md` has the full table.

## Forbidden patterns

- Raw hex color values inline (`style="color: #..."`) — use the documented color tokens instead.
- Arbitrary Tailwind values in brackets (`text-[15px]`, `w-[312px]`, `rounded-[10px]`) unless that exact class appears in a component doc — pick the nearest documented step.
- Arbitrary Tailwind color shades not named in the component docs (e.g. `bg-blue-400` for a state that has a documented token).
- Custom `border-radius` values outside the documented tokens (`rounded`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-full`). `rounded-2xl` (KPI cards) and `rounded-3xl` (section cards) are allowed **on hub / overview pages only**.
- `font-bold` and `font-extrabold`, and `font-semibold` on anything but a big number.
- Custom shimmer/loading animations or spinners — use the documented `animate-shimmer` pattern from `references/components/loading-shimmer.md`.

## Full-page reference

`references/zuper-components.html` renders every component together on one page, including composite/assembled examples (e.g. a full record detail layout and a hub overview page). Use it when a single component doc doesn't show how components combine, or to sanity-check that an assembled mockup's visual rhythm (spacing, alignment) matches the rest of the system.
