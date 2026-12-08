# Dynamic features plan — volkswagen-nutzfahrzeuge.de

Static first, then wire. Every row of stardust/dynamic-features.md has a disposition; the static migration never waits on this plan.

| phase | deliverable | authoring contract | verification | owner decision | effort |
|---|---|---|---|---|---|
| D1 chrome | header menu flyout + mobile drawer, header search widget over /query-index.json (helix-query.yaml) | nav document from navigation flyout; search widget, no authored rows | chrome-compare vs header contract at 1440/360; search-query parity check | none | M |
| D2 content snapshots | settled DOM of React slots, feature-app bands, listing cards ship as authored content | authored rows in blocks | gate-all content diff | listing index vs curated | S |
| D3 forms | form blocks rebuilt from captured fields; submission shows "no backend connected" | form definition per page; hCaptcha (row 16) deferred to the backend wiring; client-rendered test-drive capture checked non-blank (row 17) | form renders + local capture at 1440/360 | production endpoint + field mapping | M |
| D4 martech | scripts/martech.js scaffolded, every route disabled; GTM gtag routes recorded | stardust/martech-contract.json | dynamics-check martech feature | enable CMP + routes | S |
| D5 embeds | dealer map embeds as URLs; runtime iframe resolved from capture | embed links | presence check | none | S |
| D6 account/locale | sign-in / account / order links deep-link to the source app; locale alternates as links | links in nav/content | link check | auth on new host; locale scope | S |
