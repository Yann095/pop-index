# POP INDEX — PRE-LAUNCH

## Canonical production target

- Domain: `https://pop-index.com`
- Canonical host: `pop-index.com` (no `www`)
- Host: Render Static Site
- Repository: `Yann095/pop-index`
- Production branch: `main`
- Build command: `npm run build`
- Publish directory: `dist`
- Environment: `SITE_URL=https://pop-index.com`

## Architecture

Static Astro only. No SSR, no backend, no Worker, no runtime database.

## Analytics

Plausible remains the launch analytics choice. Existing Home links include tagged-event hooks for:

- Home to Object
- Home to Universe
- Home to Browse

Merchant links are external/outbound links and should be measured with Plausible outbound-link tracking once the site is added to the Plausible account.

## Security

Known Astro / sharp / esbuild audit findings remain deferred for the static launch. Do not run `npm audit fix --force` as part of deployment.
