# POP INDEX — V1

POP INDEX is a curated index of remarkable objects related to pop culture. Its value lies in the specific object, edition and story, not the license alone.

## Stack

- Astro 5
- TypeScript
- Static output only
- No backend / no SSR

## Local

```bash
npm install
npm run dev
npm run check
npm run build
```

## Production

- Canonical: `https://pop-index.com`
- Host: Render Static Site
- Branch: `main`
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `SITE_URL=https://pop-index.com`

## Product surfaces

- `/` — Home
- `/objects/` — Browse
- `/universes/pop-lives-here/`
- `/universes/retro-play/`
- `/objects/[slug]/` — Object pages

The four surfaces are structurally frozen for V1.
