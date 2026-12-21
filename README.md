# LVL HUB Design System

The design system for LVL HUB, an Arabic-first youth community. This is one shared kit for the app, the website, Instagram posts and reels, decks and pilots.

**Agents (Claude Code and others): read this file first, then [`AGENTS.md`](AGENTS.md).**

## What's in this repo

| File | What it is | Who edits it |
|---|---|---|
| `tokens.json` | **Every value** (colours, type, spacing, radius, borders). The single source of truth | People, after approval |
| `tokens.css` | The same values as CSS variables, light and dark | Generated: never edit by hand |
| `tokens.js` | The same values for the docs site | Generated: never edit by hand |
| `index.html` | The browsable docs site: principles, brand, logo, crew, colour, type, Arabic & RTL, components | People |
| `assets/crew/` | Character art: avatars, banners, character sheets, group picture | People |
| `scripts/build.mjs` | Builds `tokens.css` and `tokens.js` from `tokens.json` | — |
| `scripts/check.mjs` | Safety checks: token names, colour values, contrast in both themes, stale files, raw hex | — |
| `CHANGELOG.md` | Every change, with the reason | Everyone |

## How to use the tokens

In any web page or app, load `tokens.css` once and use the variables by name:

```html
<link rel="stylesheet" href="tokens.css">
<style>
  .cta { background: var(--accent); color: var(--on-accent); border-radius: var(--radius-pill); }
</style>
```

- Dark mode follows the device. A page can force a theme with `<html data-theme="light">` or `data-theme="dark"`.
- Fonts: `--font-display` (Fredoka), `--font-text` (Nunito Sans), `--font-mono` (DM Mono), `--font-ar` (Rubik). Load them from Google Fonts.
- Type styles (sizes, weights, line heights) are in `tokens.json` under `type.groups`. There are two groups: *Slides* (for 1920×1080 slides) and *Arabic*.

## The rules that matter most

**Colour**
- Button labels on orange are **Midnight** (`on-accent`, 4.7:1). White on orange or Power-up is only allowed at 24 px and up.
- Never: orange on Power-up, orange on XP Lime, white on XP Lime, Midnight on Guild.
- At most two accents on one screen or slide, never all three.
- XP Lime means real progress only, such as the Reward button and step progress. Never use it for ordinary actions.
- Errors, warnings and success always come with text or an icon, never colour alone.

**Arabic first**
- Write and lay out in Arabic first, then English. Never translate word for word.
- Arabic is always Rubik: 700 for display, 400/500 for text, 500 for labels. No letter-spacing, no fake caps or italics, no kashida.
- In the app, use Western digits for salaries, progress and dates, e.g. `3,200 ₪`.
- Mirror layouts for RTL. Use logical CSS properties (`margin-inline-start`, not `margin-left`).

**Trust and evidence**
- Every answer in the product carries a trust label: lived experience, opinion, checked source or AI summary.
- Example names, quotes and numbers are labelled *Illustrative*. Facts need a named source, or they're marked *Needs checking*.

**Gamification**
- Progress counts real outcomes, never time in the app. It's always optional, there's no penalty for breaking a streak, and mental wellbeing is never turned into a score.

## Status of things

- **Tokens:** 58 in total. 36 Stable, 22 Proposed. A Proposed token can be used, but its status stays visible, and only the owner can make it Stable.
- **Components:** 7 slide layouts are Stable. Button, Text field, Select, Dialog and Alert are In review. 42 others are Draft: **don't build from a Draft**.
- **Accessibility:** the target is WCAG 2.2 AA. Most requirements are written down but not yet tested, so the system doesn't claim compliance.

## Open decisions (need the owner)

1. Screen type tokens (`ui-display` … `ui-eyebrow`) are described on the Typography page but aren't in `tokens.json` yet.
2. The `--font-display` stack in the docs site includes Nunito, while the token doesn't.
3. Which Arabic font is used for reels: Rubik (the system) or Avenir Next Arabic.
4. The Reward button hover colour (`#D3E35A`) has no token yet.
5. Nobody has been named owner or reviewer yet.

## Working on it

```bash
node scripts/build.mjs   # after changing tokens.json
node scripts/check.mjs   # before every commit: must say ✓
```

Open `index.html` in a browser to see the docs. It works straight from the folder, with no server.
