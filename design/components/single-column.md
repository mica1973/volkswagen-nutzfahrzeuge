---
id: single-column
version: 0.1.0
lifecycle: interim
---

# Single column

## 1. Requirements

## 2. Rules and reasons

editorial single column (source: single-column section).
One row per slot, in reading order:
- text: headline (h2 / h3), paragraphs, lists, link paragraphs;
- quote: a blockquote (large pull quote with the source's quote mark and rule);
- media: a picture, or a paragraph with an .mp4 link (+ optional disclaimer paragraphs
  "<sup>n</sup>" / "n. text"). A plain link = muted looping inline video (cinemagraph,
  plays while visible); an italic link = video player (paused, round play control).
Variants size the media: default 50vw, `large` 80vw, `wide` 66vw, `full` full bleed.
@ew-exempt video link text: rendered as the video's aria-label (accessible description).
Decode tier: template-slotted (authored nodes move into slot wrappers by role).
