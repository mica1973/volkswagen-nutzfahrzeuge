---
id: content-slider
version: 0.1.0
lifecycle: interim
---

# Content slider

## 1. Requirements

## 2. Rules and reasons

detail slider of the program pages (source content slider section).
Rows, classified by content:
- [copy paragraphs] — intro copy above the slider;
- [list] — filter chips ("Alle (8)", "Laderaum (2)", …; the first is selected);
- [picture | h3 with link] — one slide: square image card, title linking to the detail layer.
1 / 2 / 3 slides per view (0 / 560 / 1280) with faded neighbours, prev/next arrows from 560px,
lentil pager below 560px, "n von n Details" count. Variant `no-chips`: no filter row.
Chip filtering is not wired: the slide categories are not part of the capture (dynamic surface).
@ew-exempt "n von n Details" count: generated slider status, not authored text.
Decode tier: reconstructive (repeat group = one slide per row).
