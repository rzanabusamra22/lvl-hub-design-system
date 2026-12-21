---
id: color
title: Colour
group: Foundations
lead: Orange leads, Midnight supports, and three accents mark moments
---

## Palette

<!-- visual: swatches -->

| Colour | Job |
|---|---|
| `orange` | Logo, main actions, title slides |
| `midnight` | Text on light, dark grounds, button labels |
| `power-up` | Community and events |
| `guild` | Calm depth; ground for lime or white |
| `xp-lime` | Real progress only |

## How much of each

<!-- visual: share -->

A guide for covers and campaign posts, not for every screen. In the product: neutral surfaces, orange only for main actions.

## Pairings

<!-- visual: pairs-ok -->

**Never:**

<!-- visual: pairs-never -->

- White on orange or Power-up only at 24 px and up. For small orange text on light grounds use `orange-text`.
- At most two accents per screen or slide, never all three.
- No gradients, shadows or glows.

## Tokens for screens

Use these in components, never the brand colours directly. They switch for dark mode by themselves.

| Token | Use |
|---|---|
| `surface-page` · `surface-card` · `surface-sunk` | Page, cards, disabled and hover fills |
| `text-primary` · `text-body` · `text-muted` | Headlines, body, captions |
| `line` | Card borders and hairlines |
| `accent` · `on-accent` | Main action and its label (Midnight) |
| `orange-hover` · `orange-pressed` | Main button states |
| `focus-ring` | Keyboard focus: Guild on light, XP Lime on dark |
| `critical` · `critical-text` · `on-critical` | Errors and Danger |
| `tint-orange` · `tint-guild` · `tint-lime` · `tint-critical` · `tint-power` | Alert and highlight backgrounds |
| `scrim` | Behind dialogs |

Values for both themes are in [Tokens](#tokens).

```css
/* Do */   .card { background: var(--surface-card); color: var(--text-primary); }
/* Don't */ .card { background: #FFFFFF; color: #182240; }
```

## Do and don't

- **Do:** pair every status colour with a word or an icon. Check contrast from the real token values in both themes.
- **Don't:** change a colour quietly to make a pairing pass. Don't let brand accents stand in for error or success.
