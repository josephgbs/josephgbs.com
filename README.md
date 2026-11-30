# josephgbs.com

Personal portfolio. Angular 21 (standalone, signals, zoneless), Tailwind CSS v4, prerendered to static HTML.

- English at `/`, Spanish at `/es` (content in `src/app/i18n/content.ts`).
- Projects are data: add an entry to `src/app/data/projects.ts` and its images to `public/projects/<slug>/`.
- Light/dark theme: tokens in `src/styles.css`; the initial theme is applied by the inline script in `src/index.html`.
- Parallax and scroll reveal: `src/app/core/motion.ts` (off with `prefers-reduced-motion`).

## Commands

```bash
nvm use 24
npm start        # dev server on :4200
npm test         # Vitest
npm run build    # static site in dist/josephgbs/browser
```

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
3. Build command `npm run build`, output directory `dist/josephgbs/browser`, env var `NODE_VERSION=24`.
4. Custom domains → add `josephgbs.com` (and `www`, redirected to the apex).

`public/_headers` sets caching and security headers.
