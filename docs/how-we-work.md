---
id: how-we-work
title: How we work
group: Reference
lead: Statuses, changes and evidence. Read this before proposing anything new
---

## Statuses

| Status | Means |
|---|---|
| Draft | Not written yet. Don't build from it |
| In review | Written, waiting for sign-off. OK to build with |
| Stable | Approved |
| Proposed | A token or rule not in the original brand files. Usable, but must stay labelled |
| Deprecated | Replaced. Say why, name the replacement and keep the old guidance until people have moved |

Nothing promotes itself. Stable needs an explicit decision by the owner.

## Proposing a change

1. Check nothing existing already does the job.
2. Use existing tokens. If none fits, propose one; never hard-code.
3. Write it up following the [component](#button) page shape: when to use, preview, variants and states, do and don't, code.
4. Ask the owner. Status goes Draft → In review → Stable.

| Role | Does |
|---|---|
| Contributor | Proposes, uses tokens, notes accessibility and Arabic needs |
| Reviewer | Checks consistency, accessibility, Arabic and RTL |
| Owner | Approves visual decisions and status changes |

No one has been named to these roles yet.

## Evidence labels

| Label | Means |
|---|---|
| Verified | A named source, checked |
| Working hypothesis | An assumption still to test |
| Illustrative | Made up to show a layout. Never evidence |
| Needs checking | Source, date or definition not confirmed |

Never change a number, invent a source or upgrade a hypothesis to fact. Example quotes are never real testimonials.

## Accessibility

The target is WCAG 2.2 AA. Most requirements are written down but not yet tested, so the system doesn't claim compliance.

## Open decisions

1. Success, warning and info colours, and a grey scale.
2. The `--font-display` stack in the site includes Nunito; the token doesn't.
3. Rubik or Avenir Next Arabic for reels.
4. A token for the Reward hover colour.
5. Input border contrast (Text field, Select).
6. Small logo position on Content slides.
7. Who the owner and reviewer are.

Every change is recorded in [CHANGELOG.md](CHANGELOG.md). The long version of this system (v0.5) is kept as [full-reference.html](full-reference.html).
