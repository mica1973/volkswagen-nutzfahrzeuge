# Inconsistency register — volkswagen-nutzfahrzeuge.de replica

Everything not listed here is frozen; any design delta found by the gate is a
defect, not an improvement.

## R-01 — Proprietary brand faces self-hosted (licensing alert)

- **Evidence:** extract captured 5 font files under stardust/current/assets/fonts/
  (vwhead-bold, vwhead-light, vwhead-regular, vwtext-bold, vwtext-regular .woff2) —
  Volkswagen corporate typefaces (VW Head / VW Text), proprietary.
- **Finding:** the faces are licensed to the brand; self-hosting them on the new
  origin needs the owner's licence confirmation (fonts policy, deploy § 4 principle 2).
- **Minimal change:** none visual — the captured faces ship as-is with deploy's
  licensing alert (fonts/LICENSING.md); a metric-matched Linux fallback sits after
  the brand family only.
- **Status:** deferred
- **Where:** all page types (global typography)
