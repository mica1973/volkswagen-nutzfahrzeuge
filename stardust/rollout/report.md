# Rollout report — www.volkswagen-nutzfahrzeuge.de → AEM Edge Delivery (replica)

```
rollout — www.volkswagen-nutzfahrzeuge.de → aem-eds (main--0c262195--aemcoder.aem.live)
Pages       101 total · 101 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale  (100 migrated + /search)
Templates   8 page types, all delivered: landing, listing, article, form, static, program, unique, dealer (+ search)
Blocks      16 module blocks deployed (+ header, footer, widget chrome); DA library 28 blocks / 109 variants / 16 templates
Quality     health 100/100 · open P1 0 / P2 0 / P3 0 (4 accepted with notes; 8 shared-with-source, informational)
Pixel table prototypes 7/8 PASS at 1440 and 360 (program: accepted residual, live app randomizes per visit)
            deployed 1440 100/100 (25 pass, 75 override-pass) · 360 100/100 (46 pass, 54 override-pass) — gates/all-{1440,360}/summary.md
            wide 2560 (report only): 61 pages over 10 % or off in height
Design      drift not run (advisory)
To deliver  none
Content     0 pages awaiting content track
```

## Delivery notes

- Redirects sheet `/redirects.json`: `/` and `/index.html` → `/de` (the source root 301s to /de.html), every source `.html` URL → its page, two mixed-case source paths → lowercase pages. Served sitemap 101 = assembled 101; nav/footer carry `Robots: noindex`.
- Links: 175 internal hrefs all 200; links to source pages outside the 100-page scope point to the source site (list: stardust/rollout/e2-scope-extension.txt).
- Structured data: each page's source JSON-LD ships verbatim in its metadata.
- Dynamic parity (stardust/qa/dynamics-report.md): 17 features, 27 checks. Search, menus and the account dialog are code-native; forms, sign-in, feature apps, locale switch and tags ship their interim tier.

## Owner actions

- Tags and consent: the source's analytics, tag and consent setup is carried over in `scripts/martech.js` with every part switched off; switch parts on in `stardust/martech-contract.json` (guide: stardust/martech-handoff.md).
- Forms: connect the production form backend (Salesforce/Pardot) and the hCaptcha site key; the form UI ships without submission.
- Sign-in, order portal and commerce links still lead to the existing VW apps; decide whether they move to the new host.
- VW feature apps (configurator, trade-in, dealer services) ship as captured snapshots; grant access or confirm the snapshot tier.
- Listings: confirm teaser listings stay editorially curated or move to the query index.
- Locales: de-AT and de-CH variants are kept as links to the source; decide whether they are migrated.
- Search: confirm the search scope (the new search covers these 100 pages; the source searches the whole VW site).
- Fonts: the VW proprietary typefaces are self-hosted as captured; confirm the web-font licence covers the new host (fonts/LICENSING.md, register R-01).
- Review the test-drive request page and the one runtime-injected iframe whose source could not be captured.
- Source debt: three links are broken on the current site too (vw-connect.html, /neuwagengarantie-pdf-download, a Multivan slider deep link); the "Modelle entdecken" action-bar icon on /de/meine-bestellungen has no source asset.
- Dealer pages without their own description share a generic one; add per-dealer descriptions if wanted.
