# Dynamics parity check — https://main--0c262195--aemcoder.aem.live — 2026-12-08T12:38:36.795Z

Replayed 27 checks over 18 features · pass 26 · fail 1. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| third-party tags, analytics and pixels (46 hosts) | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 23 gated host pattern(s) before consent |  |
| third-party tags, analytics and pixels (46 hosts) | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 23 gated host pattern(s) before consent | maps.google.com:301×1 www.google.com:200×27 maps.gstatic.com:200×2 maps.googleapis.com:200×15 fonts.googleapis.com:200×2 fonts.gstatic.com:200×2 |
| source consent manager (VW one-hub cookie layer) | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 5 gated host pattern(s) before consent |  |
| VW feature-app / one-hub services (15 hosts) | A | interim | dom-count | PASS | 2 × main .feature-app (min 2) |  |
| VW feature-app / one-hub services (15 hosts) | A | interim | consent-gate | PASS | no request to 5 gated host pattern(s) before consent |  |
| first-party session APIs /app/authproxy/vwn-de(-cidk)/authenticated | A | interim | click-dialog | PASS | dialog 400px · heading "Hallo Besucher" · 0 fields · Escape closes: true |  |
| first-party session APIs /app/authproxy/vwn-de(-cidk)/authenticated | A | interim | no-page-errors | PASS | none on 1 page(s) |  |
| CMS/app settings object dataLayer | A | done | no-page-errors | PASS | none on 3 page(s) |  |
| client-rendered React slots (personalization default, anchor wrappers) | CR | done | dom-count | PASS | 15 × main .section (min 12) |  |
| client-rendered React slots (personalization default, anchor wrappers) | CR | done | dom-count | PASS | 25 × main .section (min 5) |  |
| first-party data files (global-config, feature-apps, mydealer-config, navigation-flyout) | D | done | dom-count | PASS | 143 × header #nav-drawer a[href] (min 20) |  |
| lead/contact forms (test drive, quote, dealer contact, DSA, newsletter) | F | interim | dom-count | PASS | 8 × .form form input, .form form select, .form form textarea (min 8) |  |
| lead/contact forms (test drive, quote, dealer contact, DSA, newsletter) | F | interim | dom-count | PASS | 1 × .form form (min 1) |  |
| locale variants de-DE / de-AT / de-CH | I18N | interim | dom-count | PASS | 5 × main a[href*="connect-pro.io"] (min 5) |  |
| card listings (models, services, california world) | L | interim | dom-count | PASS | 11 × .model-tiles a (min 11) |  |
| card listings (models, services, california world) | L | interim | dom-count | PASS | 5 × .cards li (min 5) |  |
| iframe without src (runtime-injected embed: Salesforce chat FileUploadFrame) | V | interim | consent-gate | PASS | no request to 2 gated host pattern(s) before consent |  |
| embedded map service (dealer search/details) | V | done | dom-count | PASS | 2 × main a[href*="google"][href*="maps"] (min 2) | maps.google.com:301×1 www.google.com:200×27 maps.googleapis.com:200×15 maps.gstatic.com:200×2 fonts.googleapis.com:200×2 fonts.gstatic.com:200×2 |
| embedded map service (dealer search/details) | V | done | dom-count | PASS | 3 × main a[href*="maps"] (min 3) |  |
| sign-in / account links, order portal, commerce signals | X | interim | dom-count | PASS | 1 × main a[href*="vwid.vwgroup.io"] (min 1) |  |
| header menu flyout + mobile drawer | M | pending push | click-dialog | PASS | dialog 525px · heading "" · 0 fields · Escape closes: true |  |
| header search | S | pending push | fetch-json | PASS | 200 · 100 rows · keys columns,data,offset,limit,total,:type |  |
| header search | S | pending push | search-query | FAIL | 0 results (source 8) · no results · expected "/de/modelle/crafter" MISSING · count 0 vs source 8 · top-3 titles differ — source: der crafter: die robuste lösung für ihr business / konfigurator: hier gestalten sie ihr nutzfahrzeug / auf- & umbauten für gewerbekunden fix konfiguriert · here: (none) |  |
| header search | S | pending push | click-dialog | PASS | dialog 1440px · heading "Suche" · 1 fields · Escape closes: true |  |
| form protection: hCaptcha antibot on the test-drive form | F | interim | consent-gate | PASS | no request to 1 gated host pattern(s) before consent |  |
| test-drive request page is client-rendered (main empty at load) | CR | interim | dom-count | PASS | 10 × .form form input, .form form select, .form form textarea (min 10) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |

## Features without checks
