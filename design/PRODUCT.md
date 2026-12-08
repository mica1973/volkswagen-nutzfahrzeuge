<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-07T10:56:28Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/pages/ (100 records)
  synthesizedInputs: []
  stardustVersion:  0.10.0
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred — from navigation, CTAs and page inventory._
Business owners, fleet managers and tradespeople buying or leasing commercial vehicles (Transporter, Crafter, Caddy
Cargo, ID. Buzz Cargo, Amarok); private buyers of camper and family vans (California, Multivan, Caravelle); existing
owners looking for service, parts, dealers and digital services; body-builders and industry customers.

## Product Purpose

Official German site of Volkswagen Nutzfahrzeuge: present the model range, drive configuration, quotes, test drives and
dealer contact, and support owners with service, Connect Pro fleet services and accessories.

## Positioning

_provenance: inferred — from hero and section copy._
Reliable, premium partner for work and leisure on four wheels: "Mehr Überblick, bessere Planung, weniger Standzeit";
electrification (ID. Buzz) and the iconic Bulli heritage (75 Jahre Bulli) sit beside pragmatic business benefits.

## Capabilities and Constraints

- Feature apps: configurator, stock vehicle search, dealer search map, dealer microsites (25 captured), forms (test drive,
  quote, dealer contact, DSA), order portal, login (myVolkswagen) — client-rendered via same-site JSON endpoints
  (/de.feature-apps.json, /de.global-config.json, /de.navigation-flyout.json, authproxy).
- Legal: WLTP/CO₂ disclaimers on vehicle content; cookie consent manager; extensive legal pages.

## Brand Commitments

- Register: **brand** (marketing/landing-led site).
- Personality observed: calm, premium, precise, warm-neutral; formal "Sie" voice.
- Anti-references observed: no saturated colour blocks, no sharp corners, no heavy shadows, no playful type.

## Evidence on Hand

- Page records + rendered DOM + screenshots: stardust/current/pages/, stardust/current/assets/screenshots/
- Brand surface: stardust/current/_brand-extraction.json; computed styles: stardust/current/_computed-styles.json
- Fonts: stardust/current/assets/fonts/ (vw-head 200/400/700, vw-text 400/700); logo: stardust/current/assets/logo.svg
- Crawl log with vision check and dynamic surface: stardust/current/_crawl-log.json
- Module candidates and page types: stardust/migration.json; content caps: stardust/replica/sizing.json

## Product Principles

_provenance: inferred — from page structure._
- Lead with the vehicle (full-bleed stage), then benefits, then the next best action (configure, request quote, find dealer).
- Every claim with a consumption figure carries its footnote.

## Accessibility & Inclusion

Skip links ("Zum Hauptinhalt springen", "Zum Footer springen"), an accessibility statement page, alt text on stage
imagery; light-weight 200 headlines on beige are the main contrast risk to watch.
