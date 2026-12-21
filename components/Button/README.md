---
id: button
title: Button
group: Components
status: In review
lead: Starts an action on this screen: ask a question, save an answer, finish a step
---

<!-- visual: preview-button -->

## When to use

- **Use** for an action on the current screen or in a dialog.
- **Don't use** to go to another page (use a link) or to switch a setting (use a switch).

## Variants

| Variant | Fill · label | Use |
|---|---|---|
| **Primary** | `accent` · `on-accent` (white on Guild) | The one main action per screen |
| **Secondary** | none, 2 px `line-input` border · `text-primary` | Alternatives next to a primary |
| **Ghost** | none · `text-primary`; hover `surface-sunk` | Cancel, Show more |
| **Reward** | `spark` · `on-spark` (ink on yellow), crown allowed | Only for a real outcome: Mark step done. One per screen |
| **Danger** (Proposed) | `critical` · `on-critical` | Irreversible: Delete question. Always confirm with a Dialog |

## Sizes and states

| Size | Height | Use |
|---|---|---|
| sm | 36 px | Cards, tables (give it a 44 px tap area) |
| md | 44 px | Default |
| lg | 56 px | Mobile main action, hero |

| State | Looks like |
|---|---|
| Hover / pressed | `accent-hover` / `accent-pressed`, moves down 1 px |
| Focus | 3 px `focus-ring`, 2 px gap |
| Loading | Spinner, same width, repeat clicks ignored, `aria-busy="true"` |
| Disabled | `surface-sunk` fill, `text-muted` label, plus nearby text saying what's needed |

After loading: success shows in an Alert (never Reward styling); failure re-enables the button, says how to fix it and keeps what was typed.

## Do and don't

- **Do:** start with a verb, 1–3 words, sentence case ("Delete question", not "OK"). Put the primary at the end of a group, `space-1` apart. Mirror icon and order in Arabic.
- **Don't:** use yellow or orange for the main action, shadows, gradients or all caps. Don't leave a button stuck disabled.

## Code

Use a native `<button>`. Icon-only buttons need `aria-label`. Minimum width 96 px.

```html
<button class="lh-btn primary">Ask a question</button>
```
```css
.lh-btn { height: 44px; padding: 0 22px; border: 0; border-radius: var(--radius-pill); font: 800 16px/1 var(--font-text); }
.lh-btn.primary { background: var(--accent); color: var(--on-accent); }
.lh-btn.primary:hover { background: var(--accent-hover); }
```

Tokens: `accent` `on-accent` `accent-hover` `accent-pressed` `spark` `on-spark` `line-input` `critical` `on-critical` `text-primary` `surface-sunk` `text-muted` `focus-ring` `radius-pill` `space-1`
