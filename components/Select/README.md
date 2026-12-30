---
id: select
title: Select
group: Components
status: In review
lead: Lets people pick from a list: a topic, a city, a field of study
---

<!-- visual: preview-select -->

## When to use

- **Use** for 5 or more options, or when space is tight.
- **Don't use** for 2–4 options (use radio buttons) or to trigger actions (use a menu).

## Variants

| Variant | Behaviour | Build it as |
|---|---|---|
| Single | Picking closes the list | Native `<select>` where possible |
| Multi | Choices show as removable pills; list stays open | Listbox with `aria-multiselectable="true"` |
| Searchable | Search box for lists over 10; says "No fields match 'xyz'" when empty | Editable combobox with a listbox |

Trigger matches Text field: 44 px in the app, 58 px with 18 px text on the website. Trigger border 2 px `line-input`. List: `surface-card`, 2 px `line`, `radius-md`, max 320 px tall. Options 40 px, `radius-sm`; hover `surface-sunk`; selected `tint-accent` with a check in `accent-text`.

## Do and don't

- **Do:** put the most used options first and "Other" last. Pre-select a sensible default. Keep options short and parallel. On phones, open as a bottom sheet.
- **Don't:** use it for fewer than 5 options or hide actions inside the list.

## Code

Keyboard: arrows move, Enter picks, Esc closes and returns focus to the trigger. A custom list must build all of this; a native `<select>` gets it free.

```html
<label for="topic">Topic</label>
<select id="topic" class="lh-input"><option>Career</option><option>Money</option></select>
```

Tokens: `surface-card` `surface-sunk` `tint-accent` `accent-text` `line` `line-input` `focus-ring` `radius-sm` `radius-md`
