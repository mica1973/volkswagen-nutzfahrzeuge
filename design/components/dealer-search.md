---
id: dealer-search
version: 0.1.0
lifecycle: interim
---

# Dealer search

## 1. Requirements

## 2. Rules and reasons

dealer map + dealer list (source: mydealer Google map feature app; also the
dealer search page's app). Rows, classified by content:
- map: [one link to a Google Maps URL carrying ll=<lat>,<lng> (or @lat,lng) and z=<zoom>]
  → the live Google map (embed, loaded when near the viewport), a pin with the first dealer's
  name, the authored link kept as the "open in Google Maps" link
- dealer (any number): [name paragraph (bold), list of tags | address paragraph, route link,
  phone link, website link] → a dealer card in the list panel (first = selected)
- any other row (e.g. a search head on the dealer search page) → the panel head, as authored
Below 960px a List / Map switch toggles the views (List first); from 960px the map fills the
band with the list panel on top (collapsible).
Decode tier: reconstructive (repeat group = one dealer per row).
@ew-exempt List / Map switch labels and the pin label: UI chrome and a presentational copy of
the authored dealer name (aria-hidden), not authored text.

Look `app` (the dealer search page, app shell under the solid bar): the head row is
[heading (page title), field label paragraph, suggestion paragraph, filter paragraph] in that
order → title, search field, suggestion list, filter chip, then the List / Map switch; dealer
rows also take, classified by content: an opening-hours paragraph, a score paragraph (a bare
number) with a reviews paragraph (…Bewertung…), and a link paragraph (contact CTA). The map is
the live embed from 960px (and in the Map view below); the search field's value is a
presentational copy of the selected dealer's name (@ew-exempt).
