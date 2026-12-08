
## replica — Phase 1 extract (2026-12-07)
- Flow: replica — the design is kept.
- extract --prep --dynamics --pages over the 100 site-plan pages: 100/100 live, no headed fallback, consent auto-dismissed.
- Types: landing 4, program 13, article 28, listing 8, form 6, static 13, dealer 25, unique 3. 31 module candidates.
- Suspect: /de/haendlersuche/details.html renders header/breadcrumb/footer only (needs a dealer id) — as the live page is.

## preserve-direction — spec promoted, register and dynamic surface (2026-12-07)

- stardust/current/design/ copied verbatim to design/ (+ root DESIGN.md/PRODUCT.md links, .hlxignore'd); design-validate 0 errors.
- Register: R-01 proprietary VW Head / VW Text faces (deferred, licensing alert at deploy). Otherwise pure replica.
- Dynamics: detect over 8 type pages (96 findings, reach over 100), plan with --chrome --martech --target-origin → 99 rows, curated to 15 in stardust/dynamic-features.md + plan. No decided-out rows (hands-off).
- Martech: server HTML shows no Launch/OneTrust; 2 gtag (DC-…) routes recorded, CMP = owner decision; scripts/martech.js scaffolded with everything off.

## recreate — landing archetype de-html gated (2026-12-07)

- de-html: 1440 0.48 % Δh 0 · 360 1.40 % Δh −1 · clipped 0 · cap-probe PASS · motion 7/8; round cap reached at both widths with accept-residual (carousel clone CTAs, live-session drift on video label / "Mehr" button). Canon stardust/prototypes/canon.css authored (fonts, tokens, header, footer, shared modules). Prototype source + builder in stardust/replica/build/de-html/.
- Remaining archetypes: listing, unique, static, program, article, form, dealer (brief: stardust/replica/archetype-brief.md).
- listing de-modelle-html gated: 1440 0.01 % Δh 0 · 360 0.07 % Δh 0 · clipped 0 · cap-probe PASS · motion 5/5 (CSS hovers, no JS). Canon requests: .topbar--solid, .mtile → canon.
- article de-connect-pro-dienste-connect-pro-html gated: 1440 0.33 % Δh 0 · 360 0.18 % Δh −1 · clipped 0 · cap-probe PASS · motion 15/15; accept-residual at round cap (live-session drift on video label / floating "Mehr"). 5 canon requests.
- form de-formulare-probefahrtanfrage-html gated: 1440 0.00 % Δh 0 · 360 0.00 % Δh 0 · clipped 0 · cap-probe PASS · motion 5/5 (submission not wired). Canon request: .topbar--solid + .bc.
- static de-rechtliches-impressum-html gated: 1440 0.03 % Δh 0 · 360 0.00 % Δh 0 · clipped 0 · cap-probe PASS · motion 1/1. Unmeasured: two-column split point between 560–959 px.
- program de-modelle-transporter-html: round cap accept-residual at both widths — 1440 0.75 % Δh +10 clipped 1 · 360 0.66 % Δh −25 clipped 0 · cap-probe PASS. Root cause: live custom-solutions feature app randomizes its conversion set per visit (live self-variance 31/48 px). Final build (post-cap, uncounted) 0.19 % / 0.81 %. Recheck at the published-origin gate. 4 canon requests, 3 unit families added.
- unique de-haendlersuche-html gated: 1440 0.13 % Δh 0 · 360 0.13 % Δh 0 · clipped 0 · cap-probe PASS · motion 0/0 (live hovers dead). Live page state depends on the dealer cookie mydealer-dealer-id=20315 in the shared live session; hidden map a11y text carried verbatim; no map below 960 px as live.
- dealer de-haendler-werkstatt-abb-autohaus-goerlitz-html gated: 1440 0.57 % Δh 0 · 360 0.69 % Δh −1 · clipped 0 · cap-probe PASS · motion 11/11 (map + list loaders not reproduced; map ships static). Captures need --consent 'button:has-text("Alle Akzeptieren")' (Cookie Einstellungen modal). 2 canon requests.
- Prototype table (gate-all --stage prototype, gates/prototypes-{1440,360}/): 7 PASS / 1 FAIL at both widths. The fail is the program archetype's accepted residual (live custom-solutions app randomizes per visit): 1440 aligned 1.24 % Δh +10, 360 11.72 % Δh −25. Recheck at the published-origin gate.
- Recreate closed: 8/8 archetypes approved. Next: Phase 5 handoff (migrate → deploy → rollout), publish decision = publish.

## migrate plan — render clusters planned, archetypes rendered (2026-12-07)

- Plan (stardust/migrate/plan.json, units in stardust/migrate/progress.json): 8 Path A archetypes rendered to stardust/migrated/ and advanced to `migrated`; 92 Path A′ siblings in 15 render clusters (≤ 8 each), each rendered only after its template's archetype unit is done in C-deliver. Gated-archetype precondition met: all 8 types have a gate result at 1440 and 360 (program carries a logged residual with cause).

## A-inventory — 100 pages in coverage (2026-12-07)

- stardust/rollout/coverage: 100 rows — 8 archetypes pending, 92 content-pending siblings (grouped by type until their render clusters write sidecars naming the archetype). DA org aemcoder, site 0c262195, ref main; live host main--0c262195--aemcoder.aem.live.

## B-block — 16 distinct blocks recorded, plan built representative-first (2026-12-07)

- 16 distinct module blocks (39 instances → 16 conversions): hero, teaser, cards, columns, accordion, carousel, model-tiles, video, newsletter, usp, feature-app, form, dealer-search, dealer-profile, dealer-contacts, dealer-reviews. Default content (no block): section-group heads, single-column text (`scs`), ordered lists, link lists (`more`); breadcrumbs ride inside hero; header/footer stay chrome (C0 foundation).
- Mapping: landing de [hero teaser columns video model-tiles accordion carousel cards newsletter feature-app]; listing de/modelle [model-tiles]; article connect-pro [hero video teaser newsletter accordion cards]; form probefahrtanfrage [hero form]; static impressum [hero columns]; program transporter [hero teaser usp carousel feature-app cards video newsletter columns accordion]; unique haendlersuche [dealer-search]; dealer goerlitz [dealer-profile cards carousel teaser dealer-contacts dealer-search dealer-reviews].
- Prototype classes folded: stage/bst/bstage/hstage/pf__stage → hero; pt/hsec/hf/tot/emv/dl-tease/dl-cross → teaser; et/cso/dl-offers/dl-more/dl-ed → cards; twocol/tcs/aw/ft → columns; xc/acc → accordion; cs/csw/lcf/gsl/mg/dl-slider → carousel; mofa cartile + mtile → model-tiles; ti/eq/viz → feature-app; hs-app + dl-map → dealer-search.
- plan.json: 8 archetypes carry convert/reuse (connect-pro converts 6, form 1, dealer 5, de 3, transporter 1; modelle, haendlersuche, impressum reuse only); 92 content-pending siblings have no blocks yet. Archetype sidecars have `template: null`, so coverage groups each archetype under its own slug (16 templates) rather than its page type.

## B2-dynamic — inventory re-verified on a fresh 13-URL probe, 2 rows added (2026-12-07)

- dynamics-detect re-run on the 8 archetypes plus the 5 earlier dynamic probe URLs (13 pages, 108 findings vs 96); dynamics-plan re-run with `--target-origin https://main--0c262195--aemcoder.aem.live --migrated stardust/migrated --martech stardust/martech` (108 draft rows, authproxy host-bound 8/8, 6 already delivered).
- New evidence reconciled: hCaptcha on the test-drive form → row 16 `form-captcha` (rebuild-native, needs-backend); client-rendered test-drive page (main empty at load) → row 17 `cr-testdrive-page` (static-snapshot, needs-human-capture). The other 11 new findings (agkn/lighthouselabs tags, feature-app hosts, authproxy user/personalData, cookie-layer toggles, JS-wired select form, connect-pro.io locale param false positive) were added as evidence on rows 1–4, 8, 9.
- dynamic-features.md: 17 rows, every row dispositioned; register still empty (no owner decided-out statement in a hands-off run).
- Martech: spec-martech evidence (stardust/martech, 8 pages) already on record; contract rebuilt identical apart from the timestamp (2 gtag routes, no CMP, all disabled), so scripts/martech.js was not re-scaffolded.

## C-deliver — foundation unit (2026-12-07)

- C0 foundation by one subagent: styles (canon lift) + tokens.css, self-hosted VW fonts (R-01 licensing alert in fonts/LICENSING.md + conversion log), favicon, head.html, header/footer blocks, /nav + /footer published, martech.js loaded with every part off. Chrome-parity vs live impressum on the preview /nav: round 1 32/29 deltas → round 2 footer parity 37/37 at both widths, header colour-only (the /nav doc carries no `header-style: solid`), icons 4/4 and 5/5. Frozen 26 files (styles, fonts, head.html, scripts, header, footer, icons). Page contract: metadata `header-style: solid`; section metadata `anchor`; a `footnotes` block moves into the footer disclaimer.
- archetype-landing done: /de live; 12 blocks; gate (preview) 1440 5.93 % Δh −80 px · 360 4.84 % Δh −5 · clipped 0; content/units rows waived by override (live session state, no-break spans); header crop high from stage-slide variance, chrome-parity 0; 4 foundation requests queued.

## C-deliver — archetype-listing unit (2026-12-07)

- /de/modelle live; new block breadcrumb, variants model-tiles `grid` and columns `links`; gate (preview) 1440 1.97 % Δh 0 · 360 0.5 % Δh +16 · clipped 0; chrome parity 0; /de re-gated unchanged after the shared-block edits; 1 foundation request queued (listing spacing). The /de title carries SVG `<title>` text and goes back to the landing cluster unit to regenerate.

## C-deliver — archetype-dealer unit (2026-12-07)

- /de/haendler-werkstatt/abb-autohaus-goerlitz live; new blocks dealer-profile, dealer-services, dealer-contacts, dealer-search (reusable by the dealer search page), dealer-reviews; variants carousel `offers`, teaser `split`/`compact`, cards `text-only`/`compact`; gate (preview) 1440 2.53 % Δh −24 (override: 3 links inside the live map frame) · 360 2.92 % Δh +1 (re-gated after cluster-landing's cards change); /de re-gated unchanged; 2 foundation requests (per-template section spacing, section id without anchor).

## C-deliver — cluster-landing unit, not done (2026-12-07)

- /de/marke, /de/california-welt, /de/unternehmen rendered and live; new blocks single-column, mood-gallery, focus-teaser, usp; variants hero `basic`, accordion `faq`, cards `links`, columns `cards`. Gate rows FAIL on content MISSING (2–7) and units at the round cap: 1440 9.33/12.45/34.11 %, 360 7.95/5.9/28.52 % (marke: cinemagraphs, uncaptured vehicle-finder app −535 px). Siblings gate with the consent flag.
- /de title fixed (capture title, re-published); /de 360 re-gate 18.38 % (was 4.84 %), everything below model-tiles shifted ~13 px — shared-block edits from the listing/dealer/landing units suspected. Unit recorded failed with a resume note; next session fixes the rows and /de 360 before cluster-landing is done.

## C-deliver — session paused at the budget boundary (2026-12-07)

- Runner answered stop (session spend cap). cluster-listing and cluster-dealer were stopped mid-gate (their gate jobs ended by recorded PID); both stay `running` in progress.json with a resumeFrom note — pages already deployed are re-verified, not re-authored. Open: cluster-landing gate rows + /de 360 regression (unit failed, resume note).

## C-deliver — cluster-listing unit (2026-12-07)

- 7/7 siblings live and migrated; no new blocks (contracts added for feature-app `conversions`, cards `grid`, teaser `stage`). No row passes the bar: uncaptured feature apps (configurator, vehicle search, shuffled conversion results, offer carousels) and article pagination; accept-residual recorded at the round cap for every page at both widths. Open: variance probe, content-count on 4 pages.

## C-deliver — cluster-landing unit (2026-12-07)

- Resumed and done: MISSING 0 on all three siblings at both widths; marke gained the vehicle-finder tiles, transcript link and gallery links. Rows pass with units-only overrides except marke 360 (17.03 %, accept-residual: cinemagraph frames, video bar). The /de 360 "regression" was a reference re-frozen with `--consent` while the source served personalised model order; references restored, /de back to 4.84 % Δh −5. Open: content-count on the siblings; three new blocks lack blocks.json rows.

## C-deliver — archetype-static unit (2026-12-07)

- /de/rechtliches/impressum live; no new blocks (variants hero `headline`, breadcrumb `from-560`, single-column `copy`, columns `copy`); gate (preview) 1440 0.03 % Δh 0 · 360 0.01 % Δh 0; chrome parity 0 but the geo dealer name; 1 foundation request (trailing metadata section keeps the last section's margin). Sibling encoder at stardust/.work/archetype-static/probes/gen-static.mjs.

## C-deliver — archetype-article unit (2026-12-07)

- /de/connect-pro-dienste/connect-pro live; variants only (single-column, cards, teaser, accordion, action-bar, newsletter, hero basic CTA); gate (preview) 1440 1.09 % Δh −14 · 360 3.99 % Δh +54; content/units via recorded overrides (footnote-button headings, no-break spans); every restoreAtDelivery entry works. 2 foundation requests (icons, footer disclaimer hyphenation). Encoder stardust/.work/archetype-article/probes/gen-article.mjs.

## C-deliver — archetype-form unit (2026-12-07)

- /de/formulare/probefahrtanfrage live; new block `form` (submission and hCaptcha not wired, per dynamic-features); gate (preview) 1440 0.00 % Δh 0 · 360 0.00 % Δh 0; chrome parity 0. Open content item: the capture holds step 1 only, so the step 2–4 labels and the "Keine Präferenz" option are authored placeholders, not source strings — to be replaced by a capture of the later steps or removed at C-final. Encoder stardust/.work/archetype-form/probes/gen-form.mjs.

## C-deliver — archetype-program unit (2026-12-07)

- /de/modelle/transporter live; blocks 9 (new tech-data, content-slider; feature-app `solutions` variant); gate (preview) 1440 8.23 % Δh +88 · 360 6.61 % Δh +78; content/units via recorded overrides (randomized custom-solutions app, footnote buttons, video transcript link). Encoder stardust/.work/archetype-program/probes/gen-program.mjs (feature-app content from the settled prototype). design-validate open: 2 errors from earlier units (cards "of", teaser look "heading stage").

## C-deliver — archetype-unique unit (2026-12-07)

- /de/haendlersuche live; dealer-search `app` variant + breadcrumb reused, no new block; gate (preview) 1440 0.53 % Δh 0 · 360 0.25 % Δh 0 (content override: map-iframe links); dealer archetype re-gated unchanged. Map = live Google embed (row 12), search/filter static until backend access (row 3). Encoder stardust/.work/archetype-unique/gen-unique.mjs covers breadcrumb + app only — extend for meine-bestellungen and haendlersuche-details.

## C-deliver — cluster-dealer unit (2026-12-07)

- 24/24 dealer siblings live; 25/25 (incl. archetype) pass at 1440 and 360 (1440 mean 5.0 % max 9.82 %, 360 mean 4.4 % max 9.34 %); overrides: map-iframe links, split-span teaser link (denk, atzinger). New variants carousel `stock`, feature-app `stock-search`. Later edits to shared blocks (dealer-search, teaser, carousel, feature-app) stale these rows — C-final gate-all re-runs them.

## C-deliver — cluster-static unit (2026-12-07)

- 12/12 static siblings live and passing at 1440 (0.69–4.84 %) and 360 (1.4–9.75 %); new blocks steps, table (cookie table scrolls at 360). datenschutz: content-only override (source heading split by empty bold tag) + accept-residual at 1440. Session 7 ends here (runner stop): next units cluster-program, cluster-unique, cluster-article, cluster-form, then gate-all and final.

## C-deliver — cluster-unique unit (2026-12-08)

- /de/meine-bestellungen and /de/haendlersuche/details live; variants only (breadcrumb `covered`, single-column `status`, action-bar `pinned`, dealer-search `details`); round 3 gate 1440 0.14–0.28 % Δh ≤1 · 360 0–0.78 % Δh ≤1, run on aem.page (aem.live edge served pre-push block files under max-age) — aem.live recheck at gate-all. /de/haendlersuche and connect-pro re-gated after the shared-block edits (override passes). Logged deviations: "Anmelden" linked to the myVolkswagen login; visually hidden h1 on details. Foundation request filed: action-bar main action never buttonized on release bars (single-paragraph cells unwrapped).

## C-deliver — session paused inside cluster-program (2026-12-08)

- cluster-program: 12/12 rendered, deployed and published; only id-california-cruise gated (override pass, 1440 3.18 % · 360 9.57 % Δh +184). The other 11 wait for the new feature-app variants (saved, offers, trims; committed in this checkpoint) to be served on aem.live, then gate through stardust/.work/cluster-program/gate-one.sh, plus a transporter re-gate. Dealer contact frames (session-picked dealer) left out as personalisation. Runner answered stop at the cluster-unique boundary. Remaining after program: cluster-article, cluster-form, gate-all, final.

## C-deliver — cluster-form unit (2026-12-08)

- cluster-form: 5/5 live, blocks 4 (new variants form accordion, hero editorial; DSA reuses feature-app form), gate 1440 0.02–2.9 % · 360 0–7.21 %, overrides 0. Gated against a side branch `cluster-form` (later rounds aem.page); main re-measured at gate-all. Accordion page delivered at lowercase /de/formulare/angebotsanfrage-accordion. cluster-program re-gated at 1440: 0/12 pass (content + height) — fix rounds in flight; cluster-article in flight.

## C-deliver — cluster-program unit (2026-12-08)

- cluster-program: 12/12 live + transporter archetype pinned in coverage; fixes hero `notes-layer` (source disclaimer layer open on the stage), columns mp4 cell video + `lists` dash list, `footnotes program` long-link wrap (360 footer Δh +2204 → −625), stage portrait crop; gate 13/13 per width delivered (1440: 11 override-pass, 2 accept-residual; 360: 10 override-pass, 3 accept-residual), side branch `cluster-program` must reach main; 2 foundation requests (footer note column, plus the earlier discl-scroll one).

## C-deliver — session paused inside cluster-article (2026-12-08)

- cluster-program done (13 rows per width: 1440 11 override-pass / 2 accept-residual, 360 10 / 3). cluster-article: 1440 cap spent (4 pass, 14 override-pass, 9 fail — 4 fixed but ungated, need rounds.mjs decide); 360 not yet gated; resume state in units.cluster-article.resumeFrom. Runner answered stop (elapsed). Remaining: cluster-article, gate-all, final (uppercase-path redirects, scorecard).

## C-deliver — cluster-article unit (2026-12-08)

- cluster-article: 27/27 live; fixes hero `notes-layer` on article stages, encoder anchorModel layouts (autonomous-driving), power-teaser eyebrow safe-word join, `columns lists` / `single-column lists` dash lists, table comparison row-header column (360), cards text-teasers eyebrow pill + three-up, grid highlight 3:4 (360); gate 27/27 per width delivered (1440: 4 pass, 16 override-pass, 7 accept-residual after an extend round for 4 pages on instrument evidence; 360: 6 pass, 14 override-pass, 7 accept-residual), 360 fix rounds on side branch `cluster-article-2` (aem.page) — block commits 07b2e23..d52f823 must reach origin/main; requests 0.

## C-deliver — gate-all unit (2026-12-08)

- C-final queue applied before the table: 6 missing icons (electric, login, profile, mail, customer-center, timer from captured assets), styles.css `.discl-scroll` min-height 0, footer note p/a `overflow-wrap: anywhere`; the other 10 requests stay as the delivered, gated scoped overrides (decision in foundation-requests.md); foundation re-frozen (32 files). Published-origin table on aem.live: 1440 100/100 (25 pass, 75 override-pass), 360 100/100 (46 pass, 54 override-pass); coverage updated from both summaries (100 deployed, gate pass).
- Overrides added: 7 listing accept-residual decisions promoted from rounds.json (both widths); 360 source drift after capture (dealer review counts 12→13 / 55→56, dealer stock Taigo, /de/modelle ID. Buzz tile tag) and marke accept-residual. A `--consent` run re-froze the archetype references (de-html, de-modelle, transporter 360 regressed to 18.6 / units / 27.7 %); restored from git and re-run without the flag. Wide 2560 report (live origin, no probes): 61 pages over 10 % or off in height.

## C-deliver — final unit, phase end (2026-12-08)

- final: foundation-freeze check unchanged (32 files); update-coverage --gate from all-1440 and all-360 (100/100 rows matched, 0 flips); gate-evidence filled 100 sidecars (per-round stale notes on de-html, marke, unternehmen, california-welt are superseded by the published-origin table). C-deliver ended 19/19 units. Next: D-site — redirects for the two uppercase source paths (/de/elektrisch-und-autonom/elektromobilitaet-VWNDE-6286, /de/formulare/Angebotsanfrage_Accordion), sitemap verify-origin, then E verify, E2, F optimize, library + site index, H, I.

## D-site (2026-12-08)

- Redirects sheet `/redirects.json` (from stardust/redirects.tsv, 104 rows): source root 301s to /de.html, so `/` and `/index.html` → /de; every source `.html` URL → its page; the two mixed-case sources (elektromobilitaet-VWNDE-6286, Angebotsanfrage_Accordion) → their lowercase delivered paths. Migrated files of those two renamed to the delivered paths and their coverage rows' `path` corrected (an inventory re-run was tried and reverted: it rebuilt 102 rows, 92 stale). nav/footer got a `Robots | noindex` metadata row and were re-published; served sitemap 100 = assembled 100. da-library: 28 blocks (109 variants), 16 templates, config library tab.

## D2-dynamic (2026-12-08)

- parity.json: 17 rows / 26 checks (+ martech contract). Self rows done: datalayer-settings, cr-slots, site-config-json, dealer-map; header-menu (modal only while open) and header-search (form → /search?q=, widgets/search, helix-query.yaml + helix-sitemap.yaml, /search "Suche" page with coverage row, sitemap served 101 = 101). dynamics-check pre-push 22/27 — the 5 failures need the pushed code (account/menu/search dialogs, /query-index.json 404, search query); mocked replay: search 7 vs source 8 (source searches the whole VW site, scoped to our 100 pages), one top-3 title differs. dynamics-check.mjs now sets exitCode on failure. Owner batch: consent + tag routes (all disabled), form backend + hCaptcha, sign-in/order portal, feature apps, listings index vs curated, de-AT/de-CH, search scope/ranking, runtime iframe src, test-drive capture.

## E-full-site (2026-12-08)

- verify.mjs --all: 101/101 verified after three fixes — id-buzz-storys breadcrumb `/de/elektrisch-und-autonom` (out of scope) repointed to the source URL; /search got `<h1>Suche</h1>`; verify.mjs skips `/widgets/` (code-served widget link). Render check (1440, live) on 8 archetypes + /search: appear, sections, 0 pageerrors; transporter had 3 broken icons → 12 icons added to /icons (5 from captured assets, 7 fetched from the source statics/icons path the captures reference); `:car:` (meine-bestellungen action bar) has no source asset under any probed name — residual. Home hero auto-advances; dealer offers slider has no autoplay on the source. Foundation re-frozen 44 files. Live search widget JS/CSS sit behind a CDN-cached 404 (age from 12:36, max-age 7200) — replay dynamics-check before H.

## E2-link-audit (2026-12-08)

- 103 live docs (101 pages + nav + footer), 175 distinct internal hrefs → all 200 after redirects. localize-links: 1 localized (datenschutz `…/index.html` → /de, republished); 573 absolute source links kept (scope extension, decision in direction.md, list stardust/rollout/e2-scope-extension.txt). Source debt: vw-connect.html 404, /neuwagengarantie-pdf-download 404, a multivan `__cslider` deep link 403 — broken on the source itself, left as is. --check exit 0; verify 101/101; served sitemap 101 = 101.

## F-optimize + G-aem (2026-12-08)

- optimize.mjs (rollout baseline; impeccable judgment pass and marketing sources not run): P1 0, P2 101 (JSON-LD missing), P3 3; 8 shared-with-source informational. G: autofix-aem changed no files; the captured source JSON-LD (verbatim, merged into one @graph where a page had two) went into a `json-ld` metadata row on 100 pages → deploy-batch 100/100, live `application/ld+json` confirmed. Accepted with notes: /search JSON-LD (no source), /search title "Suche" (no source copy), two shared dealer descriptions (source has none). Final scorecard health 100/100, 0 open; verify 101/101.

## H-report + I-dashboard (2026-12-08)

- report.md with summary block and 11 Owner actions; coverage blocks ledger corrected (16/16 deployed — cluster units had not recorded them); site-index.mjs (101 pages, 20 open items; root AGENTS.md/README.md stardust sections); learnings.md 5 entries. Dashboard 101/101. Open before handoff end: dynamics-check replay of header search once the aem.live CDN 404 for /widgets/search/search.{js,css} expires (~14:36Z), then done-check.

## replica handoff — header parity (2026-12-08)

- chrome-compare (profile replica) live /de at 1440 + 390 vs header-contract: exit 2, 43 errors / 40 warnings, round 2 of 3. Classed in stardust/chrome/header-decisions.json: 16 instrument (empty scroll samples, no outside-click, 390 skipped controls — probes in .work/chrome/probe), 11 owner (dealer panel vw-feature-services, sign-in account-commerce, search header-search, survey martech-tag-stack), 15 accept-residual (no drawer animation, sub-levels as link lists, open-state geometry). Fix: header.js keyboard open moves focus into the drawer (re-frozen) — `keyboard@1440 Menü [key]` unclassed until the round-3 re-run after the push.
- Still open for done-check: header parity round 3 after push; dynamics-check search replay after the aem.live CDN 404 on /widgets/search/* expires.
