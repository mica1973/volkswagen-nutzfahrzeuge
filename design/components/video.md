---
id: video
version: 0.1.0
lifecycle: interim
---

# Video

## 1. Requirements

## 2. Rules and reasons

looping brand video, optionally beside copy.
One row: [copy | video link] (copy first = 8|16 split) or a single [video link] cell.
The video link (an .mp4 href) becomes a muted, looping, inline <video>; its link text is the
accessible description. Autoplays while visible on wide screens (unless reduced motion);
the round control starts / stops the animation.
@ew-exempt video link text: rendered as the video's aria-label (accessible description).
Decode tier: template-slotted.
