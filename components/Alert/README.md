---
id: alert
title: Alert
group: Components
status: In review
lead: A message that stays on screen until it no longer applies
---

<!-- visual: preview-alert -->

## When to use

- **Use** for messages that should stay visible: a new answer, a finished step, a failed post.
- **Don't use** for decisions that block progress (use a Dialog), ads or announcements.

## Variants (Proposed)

| Variant | Background · dot | Use | Dismiss |
|---|---|---|---|
| Info | `tint-guild` · `guild` | News and tips | Yes |
| Progress | `tint-lime` · `xp-lime` | A real step finished (our "success") | Yes |
| Warning | `tint-orange` · `orange` | Needs attention soon | Yes |
| Critical | `tint-critical` · `critical`, title `critical-text` | Failed or blocking | No: stays until fixed |

Flat tint, `radius-md`, 14–16 px padding, no border or shadow. One size; fills its container.

## Do and don't

- **Do:** say what happened, then what to do ("Your question wasn't posted. Check your connection and try again."). Show the icon dot every time. Place it next to what it's about; page-wide ones at the top. At most three, most serious first, `space-1` apart.
- **Don't:** use Progress for ordinary success or to push engagement. Don't rely on colour alone.

## Code

Added after load: `role="status"` for Info and Progress, `role="alert"` for Warning and Critical. The dot is `aria-hidden`. Close button `aria-label="Dismiss"`; a dismissed alert stays dismissed for the session.

```html
<div class="lh-alert levelup" role="status">
  <span class="dot" aria-hidden="true">↑</span>
  <div><b>You finished your first budget</b><p>Next: open a savings account.</p></div>
</div>
```

Tokens: `tint-guild` `tint-lime` `tint-orange` `tint-critical` `guild` `xp-lime` `orange` `critical` `critical-text` `text-primary` `text-body` `radius-md`
