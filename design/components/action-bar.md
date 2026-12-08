---
id: action-bar
version: 0.1.0
lifecycle: interim
---

# Action bar

## 1. Requirements

## 2. Rules and reasons

floating bottom action bar (source: horizontalNbab).
One row per action: a link paragraph (bold = the main action). Hidden at rest; it slides in
once the page is scrolled past the stage (800 px, the header's scrolled threshold) and hides
again at the top. Below 960px only the main action shows, the others sit behind "Mehr".
@ew-exempt "Mehr" toggle label: UI chrome of the bar, not authored text.
Decode tier: template-slotted.
