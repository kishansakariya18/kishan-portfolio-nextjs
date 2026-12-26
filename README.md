# kishan-portfolio-nextjs

**Kishan Sakariya — Interactive Portfolio**

Live portfolio: [kishan-sakariya-portfolio.vercel.app](https://kishan-sakariya-portfolio.vercel.app/)

A static-export Next.js App Router portfolio, with TypeScript, React, and Lucide icons. Includes dark/light mode, responsive navigation, interactive hero, command palette, terminal, categorized skills, career timeline, project filters, quick-preview dialogs, seven indexable case-study pages, interactive architecture diagrams, PDF view/download, and contact draft generation.

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Update the profile
- Edit `data/profile.ts` for approved professional content and project slugs.
- Edit `data/project-architecture.ts` for illustrative project workflows and design decisions. Diagrams describe documented technologies without exposing internal production topology.
- Project detail pages are generated from these files at build time.
- A public-safe resume is included at `public/resume.pdf`; the website uses this PDF for viewing and downloading.
- The public PDF omits the personal phone number and does not include date of birth. The professional email and profiles remain.
- Public indexing is enabled in `app/layout.tsx`, with a sitemap, canonical URLs, and social-sharing metadata.
- Regenerate the social card after updating the headline or portrait: `node scripts/social-card.mjs`.
- Vercel Web Analytics is included via `@vercel/analytics/next`; enable it in the Vercel dashboard for page-view collection.
- The contact form opens a mailto email draft; it does not send automatically.

## Build and deploy to Vercel
```bash
npm install
npm run typecheck
npm run build
```
Push the project to a GitHub repository, import it at https://vercel.com/new, choose the Next.js framework preset, and deploy. Next.js creates the static build in `out/`. No backend, database, or environment variables are needed for this version. Alternatively use the Vercel CLI after installing and authenticating: `npx vercel`.

The portfolio is deployed on Vercel with a public-safe resume. Before the public launch, verify the accuracy of the content and ensure all information in the PDF is intended to be public.
