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
| Worlds: the scene of each level | `docs/worlds.md` |
| The crew (characters) | `docs/crew.md` |
| Components: what's ready | `docs/components.md`, then `components/<Name>/README.md` |
| Statuses, changes, evidence labels, open decisions | `docs/how-we-work.md` |
| Images | `assets/crew/`, logo files in `assets/logo/` (never use its `old/` folder) |
| Audience research (strategy, not rules) | `docs/research/audience.md` |

## The rules that matter most

1. Use token names, never raw values: `var(--accent)`, not `#4E41A6`.
2. Guild leads, yellow sparks, sky supports, orange is only a hint, except as the fill of LVL 3. White page, ink text. Website and app use light levels 1–3; marketing may use 4–5.
3. Arabic first, in Rubik, right to left. Never mirror the logo or crown.
4. At most two accents on a screen or slide. No gradients or glows. No borders on cards: they stand out by background colour. No shadows, except a solid edge with no blur under the ticket and the phone menu.
5. Yellow (`spark`) only for real progress. Never reward time in the app.
6. Every answer has a trust label and ends with one next step.
7. Facts name their source; examples are labelled Illustrative.
8. Build only from Stable or In review components.

## Status

140 tokens: 89 Stable, 42 Proposed, 9 Deprecated (old v0.6 names, removed in v0.8.0). Components: 7 slide layouts Stable; Button, Text field, Select, Dialog, Alert In review; everything else is planned, see `docs/components.md`. Accessibility target WCAG 2.2 AA, not yet tested.

## Working on it

```bash
node scripts/build.mjs        # after changing tokens.json
node scripts/build-site.mjs   # after changing any page in docs/ or components/
node scripts/check.mjs        # before every commit: must say ✓
```

The site (`index.html`) is generated from the markdown pages: edit the `.md` files, never `index.html`. The long v0.5 version is kept as `full-reference.html`.
