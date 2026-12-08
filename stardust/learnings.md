# Learnings — volkswagen-nutzfahrzeuge.de replica run

- **Mixed-case source paths.** Two source URLs (…-VWNDE-6286.html, Angebotsanfrage_Accordion.html) were migrated under their original file names while EDS delivered them lowercase; coverage, sitemap check and done-check then disagreed. Fix at migrate time: write the migrated file at `safePath()`; a later `inventory.mjs` re-run on a delivered tree rebuilt 102 rows (92 stale) and had to be reverted.
- **CDN-cached 404 for new code.** Requesting a widget/icon URL on aem.live before the code push reached it cached a 404 for 2 h (max-age 7200) that the admin cache purge did not clear. Never probe new code paths on the live host before the push has synced; check aem.page first.
- **Missing icons only surface in a browser.** The pixel table passed while 12 `:icon:` names had no file in /icons; a render check on the first page of each template (broken `img`) found them. Diff the `:name:` tokens in content against /icons at C0.
- **Blocks ledger lag.** Cluster units deployed blocks without recording them in coverage/blocks.json (6/16 shown converted); record `--block <id> --status deployed` at each cluster end.
- **JSON-LD.** The source's structured data was not carried into the metadata at deploy; the optimize baseline flagged 101 pages. Carry the captured JSON-LD in the metadata block at encode time.
