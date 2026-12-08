# Prototype gate — every crafted prototype, 360px

2026-12-07T14:58:50.312Z · **7 PASS / 1 FAIL / 0 error of 8**

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **7 PASS**; full verdict (1–4): **7 PASS**. Failing by criterion: pixel 1, height 0, clip 0, content 0; content n/a (origin not probed) 0; **units not declared 4 of 8** (no repeated-unit family applies: the check did not run on them); pixel criterion met only thanks to alignment (unaligned % over the threshold): 0.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/de-rechtliches-impressum-html-proposed.html` | - | - | stitch-live | chrome | 0 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/de-formulare-probefahrtanfrage-html-proposed.html` | - | - | stitch-live | chrome | 0 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/de-modelle-html-proposed.html` | - | - | stitch-live | chrome | 0.07 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/de-haendlersuche-html-proposed.html` | - | - | stitch-live | chrome | 0.13 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/de-html-proposed.html` | - | - | stitch-live | chrome | 1.38 | - | 1 | 0 | n/a | off 0 hidden 0 missing 0 (3 families checked) | PASS | - |
| `/de-haendler-werkstatt-abb-autohaus-goerlitz-html-proposed.html` | - | - | stitch-live | chrome | 0.69 (1.4) | 3 step(s), 3px (bound 8) | 1 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/de-connect-pro-dienste-connect-pro-html-proposed.html` | - | - | stitch-live | chrome | 0.56 (1.67) | 3 step(s), 3px (bound 8) | 1 | 0 | n/a | off 0 hidden 0 missing 0 (2 families checked) | PASS | - |
| `/de-modelle-transporter-html-proposed.html` | - | - | stitch-live | chrome | 11.72 | - | -25 | 0 | n/a | off 0 hidden 0 missing 0 (3 families checked) | FAIL | pixel 11.72% > 10% |
