# LVL HUB Design System

One kit for everything LVL HUB makes: the app, Instagram posts and reels, decks and pilots.

- **People:** browse it at https://rzanabusamra22.github.io/lvl-hub-design-system/
- **Agents (Claude Code and others):** read this file, then [`AGENTS.md`](AGENTS.md), then the page for what you're building.

## Where everything is

| Need | File |
|---|---|
| Every value (colours, type, spacing, radius, borders, breakpoints, motion) | `tokens.json` (source) → `tokens.css` (use this) |
| Brand: motto, voice, Arabic by channel, imagery | `docs/brand.md` |
| Logo and crown | `docs/logo.md` |
| Colour and pairings | `docs/colour.md` |
| Fonts and type sizes | `docs/typography.md` |
| Arabic, RTL, numbers, dates, reels | `docs/arabic.md` |
| Spacing, grids, corners, layers, focus, brand shapes | `docs/layout.md` |
| The crew (characters) | `docs/crew.md` |
| Components: what's ready | `docs/components.md`, then `components/<Name>/README.md` |
| Statuses, changes, evidence labels, open decisions | `docs/how-we-work.md` |
| Images | `assets/crew/` |
| Audience research (strategy, not rules) | `docs/research/audience.md` |

## The rules that matter most

1. Use token names, never raw values: `var(--accent)`, not `#F25C14`.
2. Labels on orange are Midnight (`on-accent`). White on orange only at 24 px and up.
3. Arabic first, in Rubik, right to left. Never mirror the logo or crown.
4. At most two accents on a screen or slide. No gradients, shadows or glows.
5. XP Lime only for real progress. Never reward time in the app.
6. Every answer has a trust label and ends with one next step.
7. Facts name their source; examples are labelled Illustrative.
8. Build only from Stable or In review components.

## Status

73 tokens: 36 Stable, 37 Proposed. Components: 7 slide layouts Stable; Button, Text field, Select, Dialog, Alert In review; everything else is planned, see `docs/components.md`. Accessibility target WCAG 2.2 AA, not yet tested.

## Working on it

```bash
node scripts/build.mjs        # after changing tokens.json
node scripts/build-site.mjs   # after changing any page in docs/ or components/
node scripts/check.mjs        # before every commit: must say ✓
```

The site (`index.html`) is generated from the markdown pages: edit the `.md` files, never `index.html`. The long v0.5 version is kept as `full-reference.html`.
