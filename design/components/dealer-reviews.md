---
id: dealer-reviews
version: 0.1.0
lifecycle: interim
---

# Dealer reviews

## 1. Requirements

## 2. Rules and reasons

customer reviews (source: car.advisor reviews feature app, settled).
Rows, classified by content:
- head: [heading]
- score: [average "4.7" | count paragraph "7 Bewertungen"]
- category (any number): [category name | average]
- distribution (any number): [label "5 Sterne" | share "85.7%"]
- powered by: [text | picture]
- filters: [list of categories (first = all) | list of star options (first = all)]
- review (any number): [stars 1–5 | date | category | text]
Filters switch the shown reviews by category and stars (restoreAtDelivery).
Decode tier: reconstructive (repeat groups = categories, distribution bars, reviews).
