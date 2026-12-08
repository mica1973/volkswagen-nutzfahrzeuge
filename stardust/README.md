# Site guide — www.volkswagen-nutzfahrzeuge.de → main--0c262195--aemcoder.aem.live

> Generated 2026-12-08 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-07 to 2026-12-08. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 101 pages in `content/` (101 verified).
- **Blocks:** 32 in `blocks/`. **Redirects:** 104 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `teaser` block, and what do I re-check if I change it?"
- "Build a new `article` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.volkswagen-nutzfahrzeuge.de, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/de/besitzer-und-service/digitale-extras` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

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

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| third-party tags, analytics and pixels (46 hosts: Adobe Analytics/ECID, Google Tag Manage… | scaffolded-awaiting-owner | owner enables routes in stardust/martech-contract.json (all disabled); scripts/martech.js ships off |
| source consent manager (VW one-hub cookie layer; no OneTrust/Launch found in server HTML) | scaffolded-awaiting-owner | owner names the CMP id/script in martech-contract.json consent.cmp |
| VW feature-app / one-hub services (15 hosts: cms-victor-bff, feature-app.io gsl/mofa/dcc/… | interim | undecided — revisit at rollout: settled DOM ships as content; live feature apps need VW backend access |
| first-party session APIs /app/authproxy/vwn-de(-cidk)/authenticated | interim | sign-in backend on the new host (host-bound: 404 on target); signed-out state ships |
| lead/contact forms (test drive, quote, dealer contact, DSA, newsletter; Salesforce/Pardot… | interim | production endpoint + field mapping; UI ships with "no backend connected" capture |
| locale variants de-DE / de-AT / de-CH | interim | scope of the locale trees — only de-DE pages in scope; alternates kept as links |
| card listings (models, services, california world) | interim | index-driven or editorially curated? — authored rows ship (editorial) until decided |
| sign-in / account links, order portal, commerce signals | interim | auth/commerce on new host? — links to the source app kept (not decided-out: owner statement needed) |
| form protection: hCaptcha antibot on the test-drive form (js/api/newassets.hcaptcha.com) | interim | site key + server-side verification live with the form backend (row 8); interim form ships without captcha and without a connected backend |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary brand faces self-hosted (licensing alert) — deferred (`stardust/replica/inconsistency-register.md`)
- **Decision:** Decision — E2 link audit: scope extension → repoint to source (2026-12-08) (`stardust/direction.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| accordion | expandable items | 44 | media*, faq*, flat, teasers, own-head*, two-up* |
| action-bar | floating bottom action bar | 32 | release, pinned* |
| breadcrumb | page trail | 26 | from-560, covered* |
| cards | editorial teaser cards | 70 | text-only*, compact*, related, text-teasers, links*, blank-head, three-up*, offer, grid, highlight*, lists* |
| carousel | horizontal card gallery | 27 | offers*, single*, stock* |
| columns | two-column section | 27 | wide-last, wide-first, lists*, cards, links, copy |
| content-slider | detail slider of the program pages | 19 | no-chips |
| dealer-contacts | contact persons by department | 22 | — |
| dealer-profile | dealer stage + contact card | 25 | — |
| dealer-reviews | customer reviews | 22 | — |
| dealer-search | dealer map + dealer list | 27 | details*, app |
| dealer-services | the dealer's service overview | 25 | intro* |
| feature-app | embedded application surfaces of the source | 21 | band*, offers*, visualizer, config, trims*, plain*, light*, form*, saved*, inline*, advisor, solutions, trade-in, conversions, stock-search*, quicksearch |
| focus-teaser | media beside a teaser text | 31 | media-left |
| footnotes | the page's numbered disclaimers | 39 | program* |
| form | request form surface of the source form feature app | 4 | test-drive, accordion |
| hero | stage | 67 | basic*, headline, notes-below, notes-layer*, editorial |
| model-tiles | model recommendation slider | 3 | grid |
| mood-gallery | image / cinemagraph mosaic | 13 | right |
| newsletter | dark sign-up band | 31 | modellfinder*, cta |
| single-column | editorial single column | 49 | copy, medium, wide, large, toolbar, numbered, full, lists*, status* |
| social-links | "Folgen Sie … auf Social Media" | 10 | — |
| steps | numbered step-by-step list | 4 | timeline* |
| table | data table | 3 | — |
| teaser | editorial teaser | 76 | heading, split*, compact*, light, rich, stage |
| tech-data | model key figures under the program stage | 13 | — |
| usp | dark highlight card with three media + copy items | 17 | — |
| video | looping brand video, optionally beside copy | 1 | — |

In `blocks/` but used by no content document: widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| article | — | — |
| dealer | — | — |
| form | — | — |
| landing | — | — |
| listing | — | — |
| program | — | — |
| static | — | — |
| unique | — | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
- `stardust/learnings.md` holds notes for the tool's maintainers (0 pending), not open items for this site.
