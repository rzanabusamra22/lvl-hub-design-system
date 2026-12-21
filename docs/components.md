---
id: components
title: Components
group: Components
lead: Build only from what's ready. Anything else: ask the owner first
---

## Ready to use

| Component | Status | For |
|---|---|---|
| [Slide layouts](#slides) | Stable | Decks and slide-style posts |
| [Button](#button) | In review | Actions |
| [Text field](#text-field) | In review | Typing short text |
| [Select](#select) | In review | Picking from a list |
| [Dialog](#dialog) | In review | Decisions and short forms |
| [Alert](#alert) | In review | Messages that stay on screen |

In review means the guidance is written but not signed off. Fine to build with; report problems.

## Next, because the MVP needs them

Card · Empty state · Toast · Top bar · Bottom navigation · Answer card · Trust label · Next step card

## Later

Icon button · Link · Button group · Checkbox · Radio group · Switch · Search field · Date picker · Segmented control · Tabs · Side navigation · Breadcrumbs · Pagination · Stepper · Step progress · Streak badge · Spinner · Skeleton · Question card · Avatar · Character avatar · Avatar group · Badge · Chip · Stat card · Table · Tooltip · Popover · Menu · Bottom sheet · App shell · Page header · Stack · Grid · Divider

Before adding one: check nothing above already does the job, then follow [How we work](#how-we-work).

## Every component, before it moves on

| Check | What |
|---|---|
| Keyboard | Everything works by keyboard, focus is visible and in a logical order |
| Names | Every control has an accessible name that matches its label |
| Visual | Contrast passes in both themes; states never rely on colour alone; nothing clips at 200% zoom |
| Targets | Tap areas at least 44×44 px |
| Arabic | Works right to left, with long Arabic, mixed text, numbers and dates |
