# SV21 — Sear Vantha Portfolio

A responsive, dark premium personal portfolio built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. Open the project folder in VS Code.
4. Open the terminal and run:

```bash
npm install
npm run dev
```

5. Visit http://localhost:3000

## Customize before publishing

Search in `app/page.tsx` and update:

- Project names, descriptions, categories and tags.
- About section biography.
- GitHub and LinkedIn profile URLs.
- Contact email (`hello@searvantha.com` is a placeholder).
- Project links.

Replace the CSS project artwork with your real project screenshots when ready.

## Deploy

Push the project to GitHub and import the repository into Vercel. The default Next.js build settings should be detected automatically.

## Design tokens

The core colors, typography, spacing, borders and responsive styles are defined in `app/globals.css`. Tailwind color aliases are in `tailwind.config.ts`.

## Notes

This is a front-end starter implementation. It does not include a CMS, database, contact form backend, analytics, or a custom domain.
