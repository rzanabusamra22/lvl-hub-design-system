---
id: layout
title: Space, shape & layers
group: Foundations
lead: Generous space, rounded corners, flat layers. No borders on cards
---

## Spacing

<!-- visual: space-scale -->

| Relationship | Tokens |
|---|---|
| Inside a component, related items | `space-1` to `space-3` |
| Between sections | `space-4` to `space-6` |

The same relationship always gets the same space. Never invent a value; propose a token instead.

## Grids

| Canvas | Columns | Gutter | Margin |
|---|---|---|---|
| Slide 1920×1080 | — | `space-3` | `space-6` (120 px) |
| Desktop ≥ 1200 px (Proposed) | 12 | `space-3` | `space-4` |
| Tablet 768–1199 px (Proposed) | 8 | `space-3` | `space-3` |
| Phone < 768 px (Proposed) | 4 | `space-2` | `space-2` |

## Corners

<!-- visual: radii -->

| Element | Token |
|---|---|
| Buttons, chips, tags, inputs | `radius-sm` |
| Cards, image frames, alerts, menus | `radius-md` |
| Large panels, dialogs | `radius-lg` |
| Badges, avatars | `radius-pill` |
| App icon tile only | `radius-icon` |

A shape inside another uses a smaller radius. Every button has the same `radius-sm` corners: never a pill or a square button.

## Layers

| Level | How | Use |
|---|---|---|
| Page | `surface-page` | Backgrounds |
| Card | A background colour, no border. On white: `guild-100`. On a colour, or in dark mode: `surface-card` | Cards, panels |
| Raised | `surface-card` + 2 px `line` | Menus, popovers |
| Overlay (Proposed) | `scrim` behind `surface-card` | Dialogs, bottom sheets |

Cards stand out by background colour, never by a line. Form fields keep their thin `line-input` line, so people can see where to type.

No drop shadows, glows, blur or gradients for depth. One exception: a solid edge with no blur, under the ticket and the phone menu.

## Focus

<!-- visual: focus-demo -->

Every control shows a 3 px `focus-ring` with a 2 px gap on keyboard focus. Never remove it without an accessible replacement.

```css
:focus-visible { outline: var(--focus-width) solid var(--focus-ring); outline-offset: var(--focus-offset); }
```

## Brand shapes

Thirteen shapes cut from the logo's geometry, solid or outline.

<!-- visual: brand-shapes -->

<!-- visual: brand-shapes-use -->

- **Do:** one large shape plus one or two small ones, behind the content, bleeding off the edge. Use on covers, slides, stories, empty states.
- **Don't:** put a shape behind text, draw new ones, stretch or tilt them, use them as icons, or add them to reading screens and forms. Never mirror them.
