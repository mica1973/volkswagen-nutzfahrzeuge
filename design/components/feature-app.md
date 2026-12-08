---
id: feature-app
version: 0.1.0
lifecycle: interim
---

# Feature app

## 1. Requirements

## 2. Rules and reasons

embedded application surfaces of the source (feature apps). The authored cells
carry the app's headings and copy; the app's controls are rendered here. Integrations are
not wired (stardust/dynamic-features.md): controls render in their settled zero state.
Variants:
- `quicksearch`: one cell [heading] — quick search for vehicles available at dealers.
- `trade-in`: rows [title, subtitle] [account title, benefit list, login label]
  [card title, text, duration] x2 — vehicle trade-in valuation.
@ew-exempt app controls (filter, field, option, tab and button labels): integration UI of a
  live feature app, not authored body text.
Decode tier: template-slotted.
