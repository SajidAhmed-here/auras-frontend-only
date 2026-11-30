# Auras Production — static website

The public website for Auras Production as a fully static site: Next.js 16, React 19, TypeScript and Tailwind CSS 4. `npm run build` writes plain HTML, CSS, JavaScript and images to `out/`. It needs no server or database, so it runs on Vercel, GitHub Pages, Netlify or any static host.

This is a standalone copy of the `frontend/` app from the `auras-website` repository. The content that the CMS used to serve is now stored in this repository.

## Run it locally

Requires Node.js 22 or later.

```bash
npm ci
npm run dev        # development server at http://localhost:3000
npm run build      # static site in out/
npm run preview    # serve out/ at http://localhost:3000
```

## Editing content

| What | Where |
|---|---|
| All text: pages, services, products, navigation, FAQs, footer, contact details | `src/content/content.json` |
| Images (logos, icons, screenshots, illustrations) | `public/media/library/` |

Change a file, then rebuild or push. Vercel and the GitHub Pages workflow rebuild automatically on every push.

`content.json` keeps the structure of the CMS API: `site` holds site-wide settings, `pages` the built-in pages, and `services`, `products` and `projects` the detail pages. Their `*_list` entries hold the cards that list pages show. When you add or rename an item, update both its detail entry and its card in the matching list.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Next.js and needs no build settings.
3. Under **Environment Variables**, set `SITE_URL` (for example `https://aurasproduction.com`). Set `ALLOW_INDEXING=true` once this is the real public site.
4. Deploy. To use your own domain, add it under **Settings → Domains**.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository, with `main` as the default branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds the site and publishes it.

The workflow handles a project site at `https://<user>.github.io/<repository>/`, including the path prefix. Optional repository variables, set under **Settings → Secrets and variables → Actions → Variables**: `SITE_URL`, `ALLOW_INDEXING` and `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`.

## Settings

All settings are optional and are read at build time. `.env.example` lists them.

| Variable | Purpose |
|---|---|
| `SITE_URL` | Public address, used for canonical links, the sitemap and social previews. |
| `ALLOW_INDEXING` | `true` lets search engines index the site. Any other value blocks them in `robots.txt`. |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | A form service that accepts JSON, for example a free [Formspree](https://formspree.io) form (`https://formspree.io/f/<id>`). Without it, the contact form opens the visitor's email app with the message filled in, addressed to the contact email in `content.json`. |
| `NEXT_PUBLIC_BASE_PATH` | Path prefix for a GitHub Pages project site (`/<repository>`). The workflow sets it, so leave it empty everywhere else. |

## What differs from the CMS version

- **Content** comes from `content.json` instead of the Django API. Changes need a rebuild, which a push triggers.
- **Contact form** posts to a form service if one is configured, and otherwise opens an email. Without a server there is no inquiry inbox.
- **Category filters** on Work and Products (`?category=…`) and the service pre-selection on Contact (`?service=…`) run in the browser.
- **Removed**, because they need a server: draft previews, the cache revalidation webhook and the `/api/contact` route.
- **Not included yet:** the privacy and terms pages, which were unpublished drafts, and Work case studies (the CMS only had labelled sample concepts). To add case studies, put them in `projects` and `project_list.results` in `content.json`, and restore `src/app/work/[slug]/page.tsx` from the `auras-website` repository, adding `generateStaticParams` the same way `src/app/products/[slug]/page.tsx` does.
- **`scripts/flatten-prefetch.mjs`** runs after every build. It works around a Next.js 16 static-export bug where link prefetches request flat files that the build writes as nested folders. Without it, static hosts answer those prefetches with 404.
