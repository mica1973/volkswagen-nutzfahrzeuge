---
id: form
version: 0.1.0
lifecycle: interim
---

# Form

## 1. Requirements

## 2. Rules and reasons

request form surface of the source form feature app (test drive, quote, contact).
Submission is not wired (stardust/dynamic-features.md rows 8 and 16: no backend, no captcha);
the UI ships with a "no backend connected" status on submit.
Variant `test-drive`: the four-step test-drive request wizard. Rows, classified by content:
- [<ol> step labels] — the step navigation (one item per step).
- [h2] — starts an authored step panel (step 1 = the first h2, and so on).
- [label | <ul> option labels] — a select field; the first one is required.
- [label | select] — a dependent select, enabled once the previous select has a value.
- [label | button] — the step's next button label ("zu Schritt 2/4").
Steps without an authored panel get the app's own controls (dealer search, date, contact).
@ew-exempt kind cells (select / button): control configuration, not displayed.
@ew-exempt option list items: rendered as the native <option>s of the select (a select cannot
  host authored nodes); app controls of steps 2-4 and the generated next/back labels.
Decode tier: reconstructive (rows classified by content, authored nodes moved into slots).
