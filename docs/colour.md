---
id: color
title: Colour
group: Foundations
lead: Guild leads, yellow sparks, sky supports, orange is a hint, except on LVL 3. Matched to Shams
---

## Palette

<!-- visual: swatches -->

| Colour | Job |
|---|---|
| `guild` | The main colour: logo, main buttons, links, bold blocks |
| `yellow` | The spark: highlights, done, real progress, the crown on Guild |
| `sky` | Support: info, illustrations, Shams |
| `orange` | A hint: small marks, underlines, warnings. The big fill of LVL 3 only |
| `ink` | Text on light grounds, dark slides |
| `white` | Page background |

## Shades

Every colour has shades from 50 (lightest) to 900 (darkest). The same number means the same brightness in every family, so `guild-100` and `sky-100` sit together calmly. The brand colour itself is outlined.

<!-- visual: shades -->

- 50–200: backgrounds and tints. 300: accents on dark grounds. 600–900: text, fills and hover.
- Yellow and sky are never text on white. Orange is a big fill for LVL 3 only, with `ink` text (the website uses `orange-400`).

## Light to dark levels

<!-- visual: levels -->

- **Website and app:** levels 1 Airy, 2 Soft and 3 Balanced only.
- **Marketing** (posts, stories, reels covers, events): levels 4 Rich and 5 Night too.

## How much of each

<!-- visual: share -->

## Pairings

<!-- visual: pairs-ok -->

**Never:**

<!-- visual: pairs-never -->

- At most two accents per screen or slide. No gradients or glows. Shadows: see [Layers](#layout).

## Tokens for screens

Use these in components, never the brand colours directly. They switch for dark mode by themselves.

| Token | Use |
|---|---|
| `surface-page` · `surface-card` · `surface-sunk` | Page (white), cards on a coloured ground, disabled and hover fills |
| `text-primary` · `text-body` · `text-muted` | Headlines, body, captions |
| `line` · `line-input` | Table lines and hairlines, never cards; form field borders (3:1 or more) |
| `accent` · `on-accent` · `accent-hover` · `accent-pressed` | Main action: Guild with white label |
| `accent-text` · `tint-accent` | Links; selected rows |
| `spark` · `on-spark` · `tint-spark` | Done buttons, real progress, level-ups |
| `focus-ring` | Keyboard focus: Guild, light Guild in dark |
| `critical` · `critical-text` · `on-critical` · `tint-critical` | Errors: raspberry, clearly apart from orange |
| `warning-text` · `tint-warning` | Warnings: orange family |
| `info-text` · `tint-info` | Information: sky family |
| `success` · `tint-success` | Saved and done states |
| `scrim` | Behind dialogs |

Old v0.6 names (`midnight`, `xp-lime`, `power-up`, `orange-hover` and the old tints) still work but are Deprecated: see [How we work](#how-we-work).

```css
/* Do */   .dialog { background: var(--surface-card); color: var(--text-primary); }
/* Don't */ .dialog { background: #FFFFFF; color: #14122C; }
```

## Do and don't

- **Do:** pair every status colour with a word or an icon. Check contrast from the real token values in both themes.
- **Don't:** use yellow for time spent in the app. Don't let brand accents stand in for error or success.
