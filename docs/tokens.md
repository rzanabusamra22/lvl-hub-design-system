---
id: tokens
title: Tokens
group: Reference
lead: Every value in the system. They live in tokens.json and nowhere else
---

<!-- visual: token-export -->

<!-- visual: token-table -->

## How they fit together

| Layer | Examples | Use in |
|---|---|---|
| Brand | `orange` `midnight` `space-4` `radius-md` | Brand visuals, slides, illustrations |
| Semantic | `surface-page` `text-primary` `accent` `focus-ring` | Components and screens. They switch for dark mode |

- Prefer semantic tokens in components. Never copy a value into code.
- Names say what a token is for: `surface-` + purpose, `text-` + level, colour + state (`orange-hover`), `ar-` + role.
- **Proposed** tokens can be used; say so. Only the owner makes them Stable.
- Never rename or remove a token without a migration decision.

## Changing a token

1. Edit `tokens.json`, then run `node scripts/build.mjs` and `node scripts/check.mjs`.
2. Add a line to `CHANGELOG.md`: name, old value, new value, why, what it affects, who approved it.
