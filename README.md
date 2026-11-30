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

## Deploy (Cloudflare Workers static assets)

Workers Builds is connected to this repo: every push to `main` runs `npm run build` and `npx wrangler deploy`, which serves `dist/josephgbs/browser` as configured in `wrangler.jsonc`. Node version comes from `.nvmrc`.

`public/_headers` sets caching and security headers. Regenerate the social images with `bash tools/og/render.sh`.
