---
id: text-field
title: Text field
group: Components
status: In review
lead: Lets people type short text: a question title, a field of study, an email
---

<!-- visual: preview-text-field -->

## When to use

- **Use** for free text on one line, or several with Multiline.
- **Don't use** for a known list (use Select) or dates (use a date picker).

## Variants and states

| Variant | Notes |
|---|---|
| Default | One line, 44 px, `radius-sm`, 2 px `line-input` border (4.6:1), `surface-card` fill |
| On the website | 58 px tall, 18 px text. The app keeps 44 px and 16 px |
| With icon | Leading icon (search, @) or trailing action (clear, show password) |
| Multiline | Starts at 3 rows, grows to 8, then scrolls, with a character count |
| Read-only | Can be copied, not changed. `surface-sunk` fill |

| State | Change |
|---|---|
| Hover | Border `text-muted` |
| Focus | `focus-ring` |
| Error | Border `critical`, message in `critical-text` below |
| Disabled | `surface-sunk` fill, `text-muted` text |

## Do and don't

- **Do:** always show a visible label above the field: a short noun ("Field of study"). Write errors as fixes ("Add the part after @", not "Invalid input"). Check when people leave the field and on submit; after a failed submit, focus the first error and keep everything typed.
- **Don't:** use the placeholder as the label, show errors before someone types, block paste, or float the label away.
- Arabic fields accept RTL; emails and phone numbers stay LTR.

## Code

Link label with `for`/`id`, hint and error with `aria-describedby`; errors set `aria-invalid="true"`. Set `autocomplete` and `inputmode`.

```html
<div class="lh-field">
  <label for="study">Field of study</label>
  <input id="study" class="lh-input" aria-describedby="study-hint">
  <span id="study-hint" class="hint">So we match you with your field</span>
</div>
```

Tokens: `surface-card` `surface-sunk` `line-input` `text-primary` `text-muted` `focus-ring` `critical` `critical-text` `radius-sm` `space-1`

The resting border uses `line-input` (4.6:1 light, 5:1 dark), above the 3:1 needed for input edges.
