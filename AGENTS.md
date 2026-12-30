# Rules for agents

These rules apply to any AI agent that builds screens, posts, decks or graphics for LVL HUB, or changes this repo.

## Before you build

1. Read `README.md`, then the page for what you're building.
2. Use only **Stable** or **In review** components. Anything else isn't ready: say so and ask the owner.
3. Build the **Arabic, right-to-left** version first, then English.

## While you build

- **Token names, never raw values.** `var(--accent)`, never `#4E41A6`; the same for sizes, radii and fonts.
- **No token fits? Don't invent one.** Propose it with name, value, use and reason, mark it Proposed, and ask.
- **Say which Proposed tokens you used** in your summary.
- **Check contrast in both themes** from the real values: 4.5:1 for text; 3:1 for 24 px+ text, borders and focus rings.
- **Label evidence.** Examples are Illustrative; facts name a source or say Needs checking. Never invent a source or a number.
- **Characters** follow `docs/crew.md` and their May and Must-not rules.

## Step lists

| Job | Steps |
|---|---|
| **Instagram post** | Arabic first, social voice (`docs/brand.md`) · at most two accents, approved pairings only, any light level 1–5 (`docs/colour.md`) · small logo in a bottom corner, same corner across a series (`docs/logo.md`) · optional: one brand shape behind the content, one character leading (`docs/layout.md`, `docs/crew.md`) · no hashtags · facts with source |
| **Slide deck** | Only the seven layouts (`components/Slides/README.md`) · open and close on Guild · one message per slide, at most five bullets · never shrink type to fit |
| **App screen** | Load `tokens.css` · semantic tokens (`surface-*`, `text-*`, `accent`) · light levels 1–3 only, white page · cards without borders (`docs/layout.md`) · screen type (`ui-*`) and spacing tokens · Arabic titles in Rubik 500, section titles 600 · components from `components/` · empty, loading, error and success states · one main button · works RTL and at phone width |
| **Reel text** | Rubik 800 90 px title, Rubik 500 54 px subtitle, white with the soft ink shadow (`docs/arabic.md`) · no logo on screen · motto in the caption, not on screen |

## Never without the owner's approval

- Change a token's value or status, rename or delete a token.
- Promote anything to Stable.
- Add a colour, font or effect to the brand.
- Edit generated files by hand: `tokens.css`, `tokens.js`, `index.html`.

- **Never use Deprecated tokens** (old v0.6 names) in anything new. The list is in `docs/how-we-work.md`.

## When you change this repo

1. One change at a time. Keep cleanup and behaviour changes in separate commits.
2. Run `node scripts/build.mjs` and `node scripts/build-site.mjs`, then `node scripts/check.mjs`. It must pass.
3. Add a line to `CHANGELOG.md`: what changed, old and new value, why, what it affects, who approved it.
4. Then suggest `/code-reviewer`, plus `/ux-reviewer` for anything people will see.
