# Rules for agents working with the LVL HUB design system

These rules apply to any AI agent (Claude Code, Claude chat, others) that builds screens, posts, decks or graphics for LVL HUB, or that changes this repo. They come from the project's engineering rules (CLAUDE.md, Engineer Mind skills) applied to design.

## Before you build anything
1. Read `README.md`, then the page for the component you need in `index.html`.
2. Use only **Stable** or **In review** components. A **Draft** isn't ready: say so and ask the owner.
3. Build the **Arabic, right-to-left** version first, then English.

## When you build
- **Token names, never raw values.** Write `var(--orange)`, never `#F25C14`. The same goes for sizes, radii and fonts. Values live only in `tokens.json`.
- **If no token fits, don't invent one.** Stop, propose a new token with its name, value, use and reason, mark it **Proposed**, and ask.
- **Proposed tokens** can be used, but say in your summary which ones you used.
- **Check contrast in both themes** against the real token values: 4.5:1 for text, 3:1 for large text (24 px+), control borders and focus rings.
- **Label evidence.** Example names, quotes and numbers are *Illustrative*. Facts get a named source, or they're marked *Needs checking*. Never invent a source or a statistic.
- **Characters** (Ziko, Dana, Abu LvL, Al-Ostaz, Captain Koko) follow their May and Must-not rules on their crew pages. Al-Ostaz never speaks except through captions, and Captain Koko's claims are always framed as "is it true?".

## Never without the owner's approval
- Change a token's value or status, rename a token, or delete one
- Promote anything from Proposed or Draft to Stable
- Add a new colour, font or effect to the brand
- Edit `tokens.css` or `tokens.js` by hand: they're generated from `tokens.json`

## When you change this repo
1. One change at a time. Keep structure changes (refactors) and behaviour changes (fixes, new values) in separate commits.
2. Changed `tokens.json`? Run `node scripts/build.mjs`.
3. Always run `node scripts/check.mjs`. It must pass before you commit.
4. Add a line to `CHANGELOG.md`: what changed, the old and new value, why, what it affects, and who approved it.
5. Afterwards, suggest `/code-reviewer`, and `/ux-reviewer` for anything a user will see.
