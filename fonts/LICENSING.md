# Font licensing — REQUIRED BEFORE GOING LIVE (register R-01)

The brand faces below were self-hosted as captured from www.volkswagen-nutzfahrzeuge.de
for replica fidelity. They are proprietary Volkswagen AG corporate typefaces. Confirm the
webfont / embedding licence for this domain before the site is used in production.

| File | Family | Weight | Foundry / owner | Status |
|---|---|---|---|---|
| vwhead-light.woff2 | vw-head | 200 | Volkswagen AG (proprietary) | licence to confirm |
| vwhead-regular.woff2 | vw-head | 400 | Volkswagen AG (proprietary) | licence to confirm |
| vwhead-bold.woff2 | vw-head | 700 | Volkswagen AG (proprietary) | licence to confirm |
| vwtext-regular.woff2 | vw-text | 400 | Volkswagen AG (proprietary) | licence to confirm |
| vwtext-bold.woff2 | vw-text | 700 | Volkswagen AG (proprietary) | licence to confirm |

Remove path: delete the five `.woff2` files and every `@font-face` in `styles/fonts.css`.
The stacks (`--font-head`, `--font-text` in design/tokens) then render the metric-matched
`vw-head-fallback` / `vw-text-fallback` faces declared in `styles/styles.css`.
