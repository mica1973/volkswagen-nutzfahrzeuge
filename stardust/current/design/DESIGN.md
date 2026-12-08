---
name: "Volkswagen Nutzfahrzeuge"
colors:
  background: "#f6f5f2"
  surface: "#ffffff"
  text: "#1b2236"
  primary: "#293043"
  text-secondary: "#484e5f"
  border: "#d0d1d5"
  surface-muted: "#e5e6e8"
  accent: "#ccbdab"
  accent-hover: "#733e01"
  highlight: "#ffd100"
  black: "#000000"
  border-strong: "#a1a4ac"
typography:
  h1:
    fontFamily: "\"vw-head\", sans-serif"
    fontSize: "47.712px"
    fontWeight: 200
    lineHeight: 1.2
    letterSpacing: "-0.6342px"
  h2:
    fontFamily: "\"vw-head\", sans-serif"
    fontSize: "34.496px"
    fontWeight: 200
    lineHeight: 1.2
    letterSpacing: "-0.3699px"
  h3:
    fontFamily: "\"vw-head\", sans-serif"
    fontSize: "25.856px"
    fontWeight: 200
    lineHeight: 1.2
    letterSpacing: "-0.1971px"
  h4:
    fontFamily: "\"vw-head\", sans-serif"
    fontSize: "25.856px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.1971px"
  h5:
    fontFamily: "\"vw-head\", sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.2
  h6:
    fontFamily: "\"vw-head\", sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "\"vw-text\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  primary: "12px"
  secondary: "8px"
  pill: "100px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
  "64": "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0px 32px"
  button-secondary:
    textColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    padding: "0px 32px"
  button-compact:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "32px"
    padding: "0px 20px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.primary}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.secondary}"
---

<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-07T10:58:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/ (100 records)
    - stardust/replica/sizing.json
    - stardust/migration.json
  synthesizedInputs: []
  stardustVersion:  0.10.0
-->

# Volkswagen Nutzfahrzeuge — current design (descriptive)

## Overview

The German Volkswagen Nutzfahrzeuge site (AEM, VW "ngw18" front end with React feature apps) is a calm, premium automotive
brand surface: a warm light-beige canvas (#f6f5f2), white cards, deep navy-ink text (#1b2236) and a single dark
"midnight" action colour (#293043). Large headlines are set in VW Head **Light (200)** with a **Bold (700)** emphasis span
inside the same line ("Reichweite **und Ladelösungen**"), the signature typographic gesture. Pages open on a full-bleed
media stage (photo, looping video, or an auto-rotating carousel on the home page), then alternate editorial sections —
teaser rows, focus teasers, content sliders, accordions — over the beige canvas, closing with a related-teaser row,
newsletter teaser and a dense footer with legal disclaimers. Copy addresses the reader formally ("Sie") and every vehicle
mention carries WLTP/CO₂ footnotes as superscript references.

## Colors

- **Background** #f6f5f2 (light beige, `--sd-vw-light-beige_sdColor`) — page canvas on every page.
- **Surface** #ffffff — header bar, cards, panels, form fields.
- **Text** #1b2236 (dark blue) — body and headings; **secondary text** #484e5f (slate gray).
- **Primary** #293043 (midnight) — solid pill buttons, links, outline buttons, icons.
- **Accent** #ccbdab (warm beige) — hover background of buttons; link hover text turns orange-brown #733e01.
- **Borders** #d0d1d5 (hairlines, footer rules), stronger #a1a4ac (inputs, outline rings).
- **Muted surface** #e5e6e8 — skeleton/loading panels (shimmer gradient #e7e8ea → #fff → #e7e8ea).
- **Highlight** #ffd100 — small promotional badges ("Störer") only.
- Black #000 under stage media; overlay rgba(17,25,46,0.6) for text-on-image scrims.

## Typography

- **VW Head** (`vw-head`; light 200, regular 400, bold 700) for all headings; **VW Text** (`vw-text`; 400/700) for body,
  links and buttons. Files captured under `stardust/current/assets/fonts/` (private licence — verify before redeploy).
- Desktop 1440: H1/stage 47.712px/1.2 weight 200, tracking -0.634px; section H2 34.496px/200; teaser H3 25.856px (200 or
  700) and 18.08px; eyebrow-style H2 14.08px/700 with +0.5px tracking. Mobile 360: 40 / 28 / 22.08 / 18.08px.
- Body 16px/24px; lead copy 20.496px/30.744px (18.08px/27.12px mobile); compact UI text 16px/18.4px.
- The scale is fluid and ad-hoc (~1.33–1.43 steps), not a named modular scale.

## Layout

- 64px white top bar (VW roundel + "Nutzfahrzeuge" wordmark; Menü / Modelle / Konfigurieren / Schnell verfügbare
  Fahrzeuge; dealer selector, search, account) above a full-bleed stage.
- Content caps (`stardust/replica/sizing.json`): 1163px on the home stage panel; text-only teasers cap at 940px; module
  caps vary per template (295–900px) — candidates for the inconsistency register.
- Breadcrumb below the stage on 73 pages; sections stack vertically on an 8px rhythm.
- Measured breakpoints: 1440 and 360.

## Elevation & Depth

Almost flat. Cards use a faint warm shadow `rgba(49,25,2,0.06) 0 2px 4px`; outline rings `#a1a4ac 0 0 0 1px`; a slightly
stronger `rgba(0,0,0,0.12) 0 2px 8px` on raised flyouts. Depth otherwise comes from photography and dark gradient scrims
over stage media.

## Shapes

Radius 12px on cards and media tiles (cross-page mode), 8px on inputs and small tiles, 20px/32px on compact pills and
chips, 100px fully rounded pill buttons, 50% circular icon buttons (carousel arrows, bullets).

## Components

System components (from `stardust/migration.json`, 31 candidates): site header (100 pages), site footer (100), breadcrumb
(73), stage (56; simple-stage text variant on 20 legal/form pages), editorial-teaser rows (67), related teasers
"Das könnte Sie auch interessieren" (61), next-best-action buttons (32), heading section, single/two-column sections,
content slider, focus teaser, accordion/FAQ, highlight gallery, mood gallery, power teaser, USP, video, newsletter teaser,
similar-models row, technical data, dealer services / contacts / finder teaser, forms, and a promotional flyout layer
(Transporter 5-year warranty) that opens over the stage on some pages. Many sections are client-rendered feature apps
(configurator, stock search, dealer map) that show skeleton placeholders until hydrated.

Buttons: primary = solid #293043, white text, 100px radius, 0 32px padding; secondary = transparent with a 1px #293043
outline; both turn warm beige #ccbdab with #1b2236 text on hover.

## Do's and Don'ts

- Do keep the Light/Bold split headline and the beige canvas — they carry the brand register.
- Do keep pill buttons and 12px cards; never introduce sharp corners or new accent colours.
- Do keep every footnote/superscript disclaimer reference and the footer disclaimer block verbatim.
- Don't flatten the home carousel stage or the looping stage videos into a static image.
- Don't render the promo flyout as page content; it is a dismissible layer.
- Don't use #ffd100 beyond small badges.
