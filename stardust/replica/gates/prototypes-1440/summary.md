# Prototype gate — every crafted prototype, 1440px

2026-12-07T14:55:15.849Z · **7 PASS / 1 FAIL / 0 error of 8**

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **7 PASS**; full verdict (1–4): **7 PASS**. Failing by criterion: pixel 1 (1 on offsets alone), height 0, clip 0, content 0; content n/a (origin not probed) 0; **units not declared 4 of 8** (no repeated-unit family applies: the check did not run on them); pixel criterion met only thanks to alignment (unaligned % over the threshold): 0.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/de-modelle-html-proposed.html` | - | - | stitch-live | chrome | 0.01 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/de-formulare-probefahrtanfrage-html-proposed.html` | - | - | stitch-live | chrome | 0.01 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/de-rechtliches-impressum-html-proposed.html` | - | - | stitch-live | chrome | 0.03 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/de-haendlersuche-html-proposed.html` | - | - | stitch-live | chrome | 0.13 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/de-connect-pro-dienste-connect-pro-html-proposed.html` | - | - | stitch-live | chrome | 0.94 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (2 families checked) | PASS | - |
| `/de-html-proposed.html` | - | - | stitch-live | chrome | 1.04 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (3 families checked) | PASS | - |
| `/de-haendler-werkstatt-abb-autohaus-goerlitz-html-proposed.html` | - | - | stitch-live | chrome | 0.57 (1.9) | 7 step(s), 8px (bound 8) | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/de-modelle-transporter-html-proposed.html` | - | - | stitch-live | chrome | 1.24 (9.04) | 4 step(s), 34px (bound 8) | 10 | 0 | n/a | off 0 hidden 0 missing 0 (3 families checked) | FAIL | offsets: 4 step(s), 34px total — −22px at y=9186, +4px at y=12232, +4px at y=17780, +4px at y=19962 (bound 8px) |
