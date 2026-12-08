---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-07T11:58:16Z
  againstInput: https://www.volkswagen-nutzfahrzeuge.de/de.html
  readArtifacts:
    - stardust/current/design/
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.volkswagen-nutzfahrzeuge.de/de.html,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: stardust/current/design/ → design/ (at 2026-12-07T11:58:16Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(1 entry, deferred — no visual delta; pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

## Decision — E2 link audit: scope extension → repoint to source (2026-12-08)

Scope is fixed at the 100 captured pages (`stardust/.labs/site-plan.json`; all 100 are `stardust/state.json` rows and all are delivered, `site.captureGaps` empty). Hands-off run, no owner to extend the caps, so every internal target outside that set is a SCOPE EXTENSION and stays/was repointed to its absolute source URL `https://www.volkswagen-nutzfahrzeuge.de/<path>` (609 distinct source paths — 249 pages plus app/deep-link suffixes — across content + nav/footer; list: `stardust/rollout/e2-scope-extension.txt`). No captured page is repointed; no new page delivered. Three repointed targets are dead on the source itself (`/de/besitzer-und-service/software-konnektivitaet-und-apps/vw-connect.html` 404, `/neuwagengarantie-pdf-download` 404, a multivan `__cslider` deep link 403) — carried faithfully as source debt.
