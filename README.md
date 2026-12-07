# OBSIDIAN X

**MONISH MS · Independent Developer & Technology Partner**

Official website · [builtbymonish.dev](https://builtbymonish.dev)

OBSIDIAN X is Monish MS’s portfolio for independent development and technology partnerships. It presents his work, approach, and enquiry options in English and Kannada.

The site includes light and dark themes, a Three.js hero sculpture, GSAP motion with reduced-motion support, and optional interactive sound. VERIXA Intelligence and DOCMINT are products in development. Their portfolio showcases are interactive demonstrations.

## Stack

Astro, TypeScript, Tailwind CSS, GSAP, and Three.js.

## Local development

Use Node.js 22.23.4 or newer and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
```

Build and preview the production artifact with its static response headers.

```sh
SITE_ORIGIN=https://builtbymonish.dev pnpm build
node scripts/preview-static.mjs
```

## Deployment

Cloudflare Workers Static Assets serves `dist/` at the official domain. The production build runs from `main` with `SITE_ORIGIN` set to the official HTTPS origin. The build generates the static response headers, sitemap, and robots.txt.
