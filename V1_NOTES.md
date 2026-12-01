# POP INDEX V1 — implementation notes

This package applies the latest POP BRAIN + Brand / Marketing decisions without changing the validated product architecture.

## Applied

- Brand renamed to **POP INDEX** everywhere visible and in metadata.
- Canonical target changed to `https://pop-index.com`.
- Hosting documentation aligned with the existing **Render Static Site**.
- V4 palette: Index Black `#080808`, Cream `#F6F4E8`, Pop Red `#FF3B3B`, Radio Yellow `#FFD200`, Culture Violet `#8A5BFF`, Electric Blue `#2D6BFF`.
- Typography: Space Grotesk for display/headlines, Inter for UI/body.
- Supplied V4 POP INDEX wordmark used in the global header.
- Home brand copy updated to:
  - `Pop culture. Remarkable objects.`
  - `A curated index of design, editions and objects worth discovering.`
  - `Explore the index →`
- Home / Browse / Universe / Object structure remains unchanged.
- Existing official catalogue photography remains the source of product visuals.
- OG image and favicon updated for POP INDEX.
- Product source images recompressed for repository weight; Astro continues to generate responsive variants at build time.

## Still external to code

- Registrar / DNS completion for `pop-index.com`.
- Plausible account snippet once the domain is added there.
- Final production smoke test after Render deploy.
