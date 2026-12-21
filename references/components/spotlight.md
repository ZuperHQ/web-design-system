---
component: Spotlight
category: Overlay
variants: [below, above]
related: [modal-dialog, drawer-panel]
---

# Spotlight

> A spotlight dims the page except one element and points at it with a short callout, to show a user where something moved or what is new.

## Overview

The spotlight lays a 60% dark layer (`bg-gray-900/60`) over the whole page with a cut-out around one element. The cut-out sits 4px outside the element and follows its corner radius. A white callout with an arrow sits below the element (or above it when there is no room) with a bold line and a grey line. In the webapp it is opened from code (`ZSpotlightService`), never placed in a template directly. Today it points at Zuper Labs and the profile picture at the bottom of the left menu, once per login.

## When to Use

- One element moved, and returning users would look for it in the old place.
- One new control is easy to miss and worth a single, dismissible pointer.

## When NOT to Use

- Page tours, multi-step onboarding, checklists or announcements. Those belong in Product Fruits.
- Anything the user must confirm or fill in. Use [Modal / Dialog](./modal-dialog.md).
- An element that is not on screen. Reveal it first (for example, open its menu), then open the spotlight.

## Variants

| Placement | Behavior |
|-----------|----------|
| `below` (default) | Callout below the element; flips above when it does not fit. |
| `above` | Callout above the element; flips below when it does not fit. |

## HTML Structure

Both layers are `position: fixed`. In the app the dimmed layer is cut out with an even-odd `clip-path`; in a static mockup the same look comes from a wrapper 4px larger than the target (`p-1`, radius one step up) with a huge spread `box-shadow`.

```html
<!-- Dimmed layer with a cut-out around the target (mockup technique) -->
<span class="fixed p-1 rounded-xl pointer-events-none" aria-hidden="true"
  style="top: <target top − 4px>; left: <target left − 4px>; width: <target width + 8px>; height: <target height + 8px>; box-shadow: 0 0 0 9999px rgb(17 24 39 / 0.6)"></span>

<!-- Callout: below the target, arrow pointing up at it -->
<div role="dialog" aria-modal="false" aria-labelledby="spotlight-title" aria-describedby="spotlight-description"
  class="fixed flex flex-col max-w-80 px-3.5 py-2.5 bg-white rounded-xl shadow-lg">
  <span class="absolute -top-1.5 left-4 w-3 h-3 bg-white rotate-45 rounded-sm" aria-hidden="true"></span>
  <p id="spotlight-title" class="relative m-0 text-base font-semibold text-gray-800">Zuper Labs moved here</p>
  <p id="spotlight-description" class="relative m-0 text-base text-gray-500">Try new features before everyone else</p>
</div>
```

For the `above` placement, put the callout above the target and move the arrow to the bottom edge (`-bottom-1.5` instead of `-top-1.5`).

## Dos & Don'ts

### Do

- Keep the copy to two short lines: what changed, then what it is for.
- Wait until the page has settled and no dialog is open before opening one.
- Show it once and remember that it was seen (for example a once-per-login flag); mark it seen when the user clicks the element or dismisses the spotlight.

### Don't

- Don't chain spotlights into a tour. Only one is open at a time; opening another closes the first.
- Don't show it on every visit.
- Don't restyle the cut-out or the callout per feature.

## Patterns & Rules

- Clicks inside the cut-out reach the element itself, so the element's own action runs.
- The spotlight follows the element on scroll and resize, and closes if the element is removed or loses its size.
- Motion is a short fade; it is off under `prefers-reduced-motion`.

## Accessibility

- The callout is a non-modal `role="dialog"` named by its title and described by its second line.
- Escape dismisses it. Focus is not moved or trapped, so keyboard users keep their place.
- The dimmed layer is `aria-hidden`; it is a mouse dismissal target only.

## Related Components

- [Modal / Dialog](./modal-dialog.md) — for decisions and forms.
- [Drawer Panel](./drawer-panel.md) — for side content.
