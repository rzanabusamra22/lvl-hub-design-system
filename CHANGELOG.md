# Changelog

Each entry records what changed, why, and its approval status. Token changes also give the old and new values.

## v0.7.2 (30 Dec 2026)

- **Crown:** the old crown with a hole → the solid crown with a separate bar, already on lvlhub.org since 29 Dec 2026. Changed in the crown and wide logo files, app icon, avatar, favicons, slides, buttons and the Logo page. File names and proportions stay the same. The stacked logo has no crown, so it didn't change. Old files are kept in `assets/logo/old/`. *Approved by the owner, 30 Dec 2026.*
- **Arabic weights on this site:** 700 → 500 for the motto, 600 for character names and quotes, and the website examples now show 500 and 600. Slides, reels and marketing examples stay bold. Why: v0.7.1 wrote the rule but the site didn't follow it. *Approved by the owner, 30 Dec 2026.*
- **Fix, Arabic inside English text on this site:** system font → Rubik. *Approved by the owner, 30 Dec 2026.*
- **Fix, Arabic examples in tables:** text that starts with a number, such as «3 من 5 خطوات», was laid out left to right and read scrambled. The site builder now looks at the letters, not the first character. No rule or token changed. *Approved by the owner, 30 Dec 2026.*

## v0.7.1 (30 Dec 2026)

New page, new character and rules the website already follows. No token value, name or status changed, only usage notes. The old v0.6 names still work and still go in v0.8.0. *Approved by the owner, 30 Dec 2026.*

- **Crew:** Captain Koko (green parrot) → Captain Shams, كابتن شمس (blue bird). Same personality and story. New avatar and crew line-up. Shams has no banner or character sheet yet. Old pictures stay in `assets/crew/` but are no longer shown. *Approved by the owner.*
- **Motto:** added the working Arabic version, «خطوتك القادمة تبدأ معنا». *Approved by the owner "for now".*
- **First focus:** West Bank graduates aged 21–25 → Palestinian students and graduates, from توجيهي to the first job. Why: it's who the website speaks to. *Approved by the owner.*
- **New page, Worlds:** each level gets its own world on a fixed core. The amusement park is the world of LVL 1. No tokens added. *Approved by the owner, 30 Dec 2026.*
- **Button corners:** `radius-pill` (999 px) → `radius-sm` (12 px), for every button. Why: the landing page and the quiz app already use 12 px. Affects the Button page, the corner table, the sample code and this site's own buttons. Badges and avatars keep `radius-pill`. No token value changed, only the usage notes of `radius-sm` and `radius-pill`. *Approved by the owner, 30 Dec 2026.*
- **Dana's Arabic name:** دانة → دانا, everywhere on the live pages. *Approved by the owner, 30 Dec 2026.*

Rules matched to the live website, each *approved by the owner, 30 Dec 2026*:

- **Arabic titles, website and app:** Rubik 700 → 500 for the main headline, 600 for section titles. Slides and reels stay the same. Affects Arabic & RTL and the `font-ar` note.
- **Cards:** 1 px `line` border → no border; they stand out by background colour. On white that is `guild-100`, because `surface-card` is white too. Form fields keep their line. Affects Space, Colour, the notes of `surface-card` and `line`, and this site's own cards. Lines stay around tables and samples.
- **Orange:** never a big fill → a big fill for LVL 3 only. Affects Colour and the `orange` note.
- **Text field and Select on the website:** 44 px with 16 px text → 58 px with 18 px text. The app keeps 44 and 16.
- **Website header:** wide logo → stacked logo. The app header keeps the wide one.
- **Photos:** people cut out without a frame are allowed too.
- **Shadows:** none → none, except a solid edge with no blur under the ticket and the phone menu.
- **Fix, field borders on this site:** `line` (1.3:1) → `line-input` (4.6:1), as the Text field page already said.

## v0.7.0 (21 Dec 2026)

Brand refresh from the four-stage review (brand, colour, logo, design system). Approved by the owner on 21 Dec 2026 ("Apply and fix all"). Visual comparison: the "LVL HUB brand refresh review" canvas in Claude Design.

### Colour (brand values changed)
- Main colour: `accent` orange `#F25C14` → Guild `#4E41A6`; `on-accent` Midnight `#182240` → white (8:1). Dark mode: light Guild `#B9B9FE` with ink labels (9.9:1). Why: matches the mascot Shams and the owner's chosen palette.
- New brand colours: `yellow` `#FFD23F` (spark), `sky` `#4CC9F0` (support), `ink` `#14122C` (text). Orange stays as a hint only.
- Shade families 50–900 for Guild, yellow, sky, orange and grey (50 new tokens). Same number = same brightness across families.
- `surface-page` `#FAF8F6` → `#FFFFFF` (owner chose plain white). Dark surfaces move from Midnight to ink: `#14122C` page, `#201D3B` card.
- Text: `text-primary` `#182240` → `#14122C`; `text-body` `#4A4F66` → `#404150`; `text-muted` `#646A80` → `#595969`.
- New `line-input` `#73747B` (4.6:1) for form fields; the old `line` `#E6E3EA` was 1.3:1, below the 3:1 minimum. Fixes the Text field and Select known issue.
- Error red `#D92D20` → raspberry `#C2185B` (5.9:1). The old red was hard to tell from orange for colour-blind people (ΔE 16 with deuteranopia; now 54).
- New Proposed semantic colours: `success` `#2E7D32`, `tint-success`, `info-text`, `tint-info` (sky), `warning-text`, `tint-warning` (orange), `spark`, `on-spark`, `tint-spark`, `tint-accent`, `accent-text`, `accent-hover`, `accent-pressed`.
- Progress and rewards: XP Lime → yellow (`spark`). Decided with the owner's approval of the recommendation.
- Old names (`midnight`, `xp-lime`, `power-up`, `orange-hover`, `orange-pressed`, `tint-orange`, `tint-guild`, `tint-lime`, `tint-power`) are now Deprecated pointers to their replacements, removed in v0.8.0. Table in How we work.

### Logo
- Main logo colour orange → Guild. New wide one-line version for headers. Crown alone under 24 px.
- Logo files added in `assets/logo/`: stacked, wide and crown in 7 colours; app icon (yellow crown on Guild, owner's choice); avatar; favicons 16/32/48. The site now has a favicon.

### Rules and pages
- Slides open and close on Guild; section crowns yellow on Guild or ink.
- Light levels written down: website and app use 1–3, marketing may use 4–5.
- Reels use Rubik only (owner's choice); Avenir Next Arabic removed from open decisions.
- Crew sit on white, Guild or ink. Reel text shadow is ink.
- Alert gains a Success variant; Info uses sky, Warning orange, Progress yellow.

### Checks
- `check.mjs` now checks 20 text pairs (4.5:1) and 6 UI pairs (3:1: input borders, focus ring, status colours) in both themes, accepts the Deprecated status, and fails if a page or visual uses a Deprecated token.

### Still open
- Shams: the new look of Captain Koko, or a sixth character. Arabic name of the logo.

## v0.6.0 (21 Dec 2026)

Rewritten to be quick for people to read and easy for agents to use. Asked for by the owner after the design-system-builder review.

### Easier to read
- The site went from 19,070 words on 27 pages to about 4,100 words of guidance on 18 pages. Every page now opens with a one-line purpose, then pictures, tables and Do/Don't.
- Each rule appears once. Merged Spacing, Shape and Elevation & focus into "Space, shape & layers". Moved statuses, roles and evidence labels to one "How we work" page.
- Component pages went from 12 sections to 5: when to use, preview, variants and states, do and don't, code.
- The 42 empty Draft pages are now two plain lists, "Next" and "Later".
- The audience research moved to `docs/research/audience.md` (strategy, not design rules). The full v0.5 site is kept as `full-reference.html`.

### Agentic
- Every page is a markdown file (`docs/*.md`, `components/<Name>/README.md`) that agents read directly. The site is generated from them by `scripts/build-site.mjs`, so the site and the agent files can't disagree.
- `AGENTS.md` adds step lists for an Instagram post, a slide deck, an app screen and reel text.
- New checks: the site is up to date with the pages, and every page stays under 450 words.

### New Proposed tokens (no brand values changed)
- Spacing `space-0-5` 4px, `space-1-5` 12px, `space-3-5` 32px, for screens.
- The screen type scale `ui-display` … `ui-eyebrow`, already described on Typography, is now in `tokens.json`.
- `breakpoint-tablet` 768px and `breakpoint-desktop` 1200px, from the screen grid.
- `duration-fast` 150ms and `duration-base` 200ms, from Alert and Dialog.
- Not added, still needing a decision: success, warning and info colours and a grey scale.

## v0.5.0 (21 Dec 2026)

### Structure (no visual change, checked with before/after screenshots of every page, 2 widths × 2 themes)
- Moved the 16 crew images out of `index.html` into `assets/crew/`, shrinking `index.html` from 3 MB to 272 KB.
- `tokens.json` is now the single source of every value. `tokens.css` and `tokens.js` are generated by `scripts/build.mjs`, and the docs page reads them instead of keeping its own copies.
- Replaced 198 hard-coded brand hex values in the docs with token references.
- Component pages now have unique section IDs (`button-s1`, …). Before, the same 12 IDs were repeated on 5 pages.
- Removed dead code: counters with no element to fill, and an expression that did nothing.

### Fixes
- **`on-accent`**: `{white}` → `{midnight}`. White on orange is 3.3:1 and fails at button size. The page already used Midnight, but the export said white. *Approved by the owner, 21 Dec 2026.*
- **New Proposed token `on-critical`**: light `#FFFFFF`, dark `#182240`. The Danger button label in dark mode was white on `#F97066` (2.79:1) and is now Midnight (5.62:1). Affects Button (Danger) and Dialog (Danger). *Proposed: needs owner approval to become Stable.*
- Sidebar group labels in light mode: `#8A8FA3` (3.03:1) → `text-muted` (5.06:1).
- The token search now shows typed text as text, never as HTML.
- One version number, taken from `tokens.json`. Before, the Overview said v0.4.19 while the sidebar said v0.4.59.
- The Overview page has a heading (`h1`) for screen readers. "Finding your way" now says five sidebar groups, not six.

### Added
- `README.md`, `AGENTS.md` and `CLAUDE.md` so agents know where to start and what they may and may not do.
- `scripts/check.mjs`: checks token names, colour values, 18 contrast pairs in both themes, stale generated files and raw brand hex.
