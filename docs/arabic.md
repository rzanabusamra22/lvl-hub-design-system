---
id: arabic
title: Arabic & RTL
group: Foundations
lead: Arabic is designed first, never translated. Rubik sets every Arabic role
---

## Pairing

<!-- visual: ar-pairing -->

| Role | Latin | Arabic |
|---|---|---|
| Display | Fredoka 600 | Rubik 700 (800 for reels) |
| Text | Nunito Sans 400 / 700 | Rubik 400 / 500 |
| Labels | DM Mono 400 | Rubik 500, no tracking |

Those display weights are for slides and reels. **On the website and app**, Arabic titles are lighter: Rubik 500 for the main headline, 600 for section titles.

## Arabic scale

Same names with an `ar-` prefix. Same sizes as Latin, taller lines for dots and descenders.

<!-- visual: ar-scale -->

## Rules

- **Do:** set Arabic in Rubik at every size, align right, use bold or size for emphasis, add short vowels only where meaning needs them (وامشِ).
- **Don't:** add letter-spacing, fake caps or italics, stretch words with kashida (ـــ), or let Arabic fall back to the system font.
- Write Arabic first, then adapt. Never auto-translate or rewrite a member's words.

## Numbers, dates and money

| Value | Write it | Rule |
|---|---|---|
| Salary | الراتب: 3,200 ₪ | Western digits in the app; amount and symbol together |
| Progress | 3 من 5 خطوات | The same pattern everywhere |
| Percentage | وفّرت 25% | % stays attached |
| Negative | -150 ₪ | Isolate so the minus stays in front |
| Date | 16 نوفمبر (11) 2026 | يناير…ديسمبر with the month number. No 03/04/2026 |

Eastern Arabic digits (٢) are allowed in social posts if the writer prefers. Never mix the two in one piece.

## Mixed Arabic and English

- English words inside Arabic stay in Nunito Sans at the same size and weight, wrapped in `<bdi>`.
- Emails, URLs and phone numbers are always `dir="ltr"`. A member's text uses `dir="auto"`.
- Never switch a whole Arabic sentence to LTR because it contains English.

```html
<p lang="ar" dir="rtl">حدّث الـ<bdi>CV</bdi> على <bdi>LinkedIn</bdi>؟</p>
<input type="email" dir="ltr">
```

## Mirroring

<!-- visual: rtl-demo -->

| Mirrors | Never mirrors |
|---|---|
| Layout, navigation, reading order | Logo, crown, brand shapes |
| Back and forward arrows | Play, pause, checkmarks, clocks |
| Progress bars (fill from the right) | Emails, phone numbers, links |
| Icon position in buttons and fields | Charts, unless the meaning needs it |

Use logical CSS (`margin-inline-start`, never `margin-left`). Never flip all SVGs with one CSS rule.

## Forms

Arabic names RTL; free text `dir="auto"`; email, URL and phone LTR. Labels above the field, never replaced by a placeholder. Errors in clear Arabic under the field, never by colour alone.

## Reels

<!-- visual: reel-title -->

| Part | Spec (1080×1920) |
|---|---|
| Title | Rubik 800, 90 px, white, fixed at the top |
| Subtitle | Rubik 500, 54 px, under the title |
| Legibility | Soft ink text shadow, no box. The only soft shadow in the brand |

Check every frame on bright and dark footage, and keep text clear of captions and buttons in the platform's preview.
