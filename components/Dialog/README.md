---
id: dialog
title: Dialog
group: Components
status: In review
lead: Pauses the task to ask for a decision or a short input
---

<!-- visual: preview-dialog -->

## When to use

- **Use** to confirm something important, or for a short form of 1–4 fields.
- **Don't use** for long forms (use a page) or success messages (use an Alert).

## Variants

| Variant | Closes with |
|---|---|
| Default: information, one or two actions | Esc, scrim, close button, its buttons |
| Confirmation: title is a question, buttons name the action | Its buttons (Esc not decided) |
| Danger: can't be undone; main action is the Danger button | Its buttons only. The safe action cancels |
| Form: 1–4 fields, stays open until it saves | Esc, scrim, close button. Never lose unsaved changes silently |

Sizes: 440 px for confirmations, 560 px for forms, full-width bottom sheet on phones. Container `surface-card`, `radius-lg`, 2 px `line`, 28 px padding, `scrim` behind, no shadow.

## Do and don't

- **Do:** write the title as the question ("Delete your question?"). Say what will be lost, in numbers people care about. Offer a friendly way out ("Keep it"). Put the main action last.
- **Don't:** use "Yes / No", open a dialog on page load, stack dialogs, add a shadow, or use it to celebrate.

## Code

On open, focus moves inside (for Danger, to the safe action, never the destructive one) and stays there; on close it returns to the trigger. Opening animation 200 ms, off for reduced motion.

```html
<dialog class="lh-dialog" aria-labelledby="t">
  <h3 id="t">Delete your question?</h3>
  <p>Its 3 answers will be deleted too.</p>
  <button class="lh-btn ghost">Keep it</button>
  <button class="lh-btn danger">Delete question</button>
</dialog>
```

`role="dialog"` (`alertdialog` for Danger), `aria-modal="true"`, close button `aria-label="Close"`. `showModal()` gives focus trapping and Esc; Danger must block Esc.

Tokens: `scrim` `surface-card` `line` `text-primary` `text-body` `radius-lg` `critical` `on-critical`
