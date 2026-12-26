# kishan-portfolio-nextjs

**Kishan Sakariya — Interactive Portfolio**

Live portfolio: [kishan-sakariya-portfolio.vercel.app](https://kishan-sakariya-portfolio.vercel.app/)

A static-export Next.js App Router portfolio, with TypeScript, React, and Lucide icons. Includes dark/light mode, responsive navigation, interactive hero, command palette, terminal, categorized skills, career timeline, project filters and case-study dialogs, PDF view/download, and contact draft generation.

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Update the profile
- Edit `data/profile.ts` for approved professional content.
- A public-safe resume is included at `public/resume.pdf`; the website uses this PDF for viewing and downloading.
- Phone number and date of birth were removed from the public resume. The professional email and profiles remain.
- Public indexing is enabled in `app/layout.tsx`.
- The contact form opens a mailto email draft; it does not send automatically.

## Build and deploy to Vercel
```bash
npm install
npm run typecheck
npm run build
```
Push the project to a GitHub repository, import it at https://vercel.com/new, choose the Next.js framework preset, and deploy. Next.js creates the static build in `out/`. No backend, database, or environment variables are needed for this version. Alternatively use the Vercel CLI after installing and authenticating: `npx vercel`.

The portfolio is deployed on Vercel with a public-safe resume. Before the public launch, verify the accuracy of the content and ensure all information in the PDF is intended to be public.
