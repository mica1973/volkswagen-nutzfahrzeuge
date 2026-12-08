---
id: dealer-profile
version: 0.1.0
lifecycle: interim
---

# Dealer profile

## 1. Requirements

## 2. Rules and reasons

dealer stage + contact card (source: mydealer stage feature app, settled).
Rows are classified by content, never by index:
- stage: [picture | kicker paragraph, h1 dealer name,
  rating paragraph "4.7 | <a>n Bewertungen</a>"]
- logo: [picture | responsibility paragraph (impressum link)]
- departments: [label paragraph | list of department names] → listbox (switchable)
- contact: [address link (maps), phone link]
- opening hours (any number): [days | times "07:00 - 18:00 Uhr"]
- actions: [link paragraphs] → pill buttons
Opening state ("Jetzt geöffnet - 18:00 Uhr") is computed from the authored hours (Europe/Berlin).
The page's sections with `id` section metadata get that id (anchor targets such as
#mydealer-reviews).
Template overrides for `template: dealer` pages (section rhythm) live in dealer-profile.css.
Decode tier: template-slotted.
@ew-exempt opening-state line: computed from the authored hours, not authored text.
