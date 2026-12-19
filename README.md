# Anshu Prajapati — AI Engineer Portfolio

Next.js 15 (App Router) portfolio for [anshu.tech](https://anshu.tech). Every page is generated as static HTML, so it loads fast and search engines can read all of it.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

## Where things live

| What | File |
|---|---|
| All content: projects, jobs, badges, skills, links | `lib/data.ts` |
| Page markup (server-rendered, crawlable) | `app/page.tsx` |
| Animations and interactivity | `components/Effects.tsx` |
| Styles, light and dark themes | `app/globals.css` |
| SEO: metadata, sitemap, robots, OG image | `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` |
| Résumé downloads | `public/resume/` |

To update the résumé, replace the two files in `public/resume/` and keep the same file names.

## Deploy (GitHub Pages)

The `Deploy to GitHub Pages` workflow builds a static export and publishes it at
anshu.tech (custom domain; falls back to `https://anshuu-prajapati.github.io/anshu-portfolio/` when none is set) whenever changes are pushed
to `master`. The Pages build uses the repository path as its base path so links,
résumé downloads, and generated metadata work at that URL. The existing
`anshu.tech` server deployment remains separate.

To use a custom domain instead, configure its DNS with GitHub Pages and update
the Pages build URL and base path in `.github/workflows/pages.yml`.

## Ranking checklist

- Put `https://anshu.tech` in the website field of your GitHub, LinkedIn, LeetCode, Kaggle, Hugging Face and X profiles. These backlinks plus the `sameAs` structured data tie your profiles to this site.
- Keep the page title and the H1 ("Anshu Prajapati, AI Engineer") as they are; they target the search "Anshu Prajapati AI Engineer".
