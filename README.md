# Orange County Web Works

Corporate technology consulting and web development website built with Astro and Tailwind CSS.

## Local development

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev -- --host 0.0.0.0
```

The development server normally uses port 4321. In GitHub Codespaces, open the forwarded port.

## Build and checks

```sh
npm run check:build
npm run preview -- --host 0.0.0.0
```

The build writes to `dist/`; Astro regenerates `.astro/`. Neither directory should be committed.

## Project organization

- `src/pages/`: existing website routes, consulting services, industries, insights, local landing pages and portfolio.
- `src/components/`: shared UI, contact form, project showcases, live demo components and website quote calculator.
- `src/data/`: pricing, capability content, industry content, articles, photo sources and demo metadata.
- `src/content/locations/`: location-specific content.
- `public/`: brand assets, client screenshot, robots.txt and sitemap.xml.
- `scripts/check-build.mjs`: static build verification.
- `docs/`: image source credits and launch checklist.

The production domain is https://orangecountywebworks.com. Keep the lockfile, sitemap and established public routes. The client screenshot is local; source stock photos are processed into responsive WebP images during builds. The procurement solution uses a locally hosted animated walkthrough with company-branded copy and no personal repository links. Warehouse Automation is intentionally excluded from the portfolio.

Contact and booking integrations are configured in the existing components and pricing data. See `docs/launch-checklist.md` for manual integration checks before releases. Never commit secrets or customer records.
