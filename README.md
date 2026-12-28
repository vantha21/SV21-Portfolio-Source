# SV21 — Sear Vantha Portfolio

A responsive personal portfolio for Sear Vantha, built with **Next.js 14**, **React 18**, **TypeScript**, **Tailwind CSS**, and **Lucide icons**.

The portfolio presents graphic design, software development, and AI/creative technology work in a premium dark interface with code-green accents. It includes selected projects, a visual gallery, experience, education, skills, milestones, FAQs, and contact links.

## Run locally

Requirements: Node.js 18.17+ (Node.js 20 LTS recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Customize

Most portfolio content is maintained in `app/page.tsx`:

- Update the biography, work history, education, and achievements.
- Edit the `projects`, `skills`, and `techStack` arrays.
- Update email, phone, Telegram, and social links in the contact section.
- Replace or add artwork in `public/img/` and update `imageCategories`.
- Review all personal details and dates before publishing.

## Design system

- `app/globals.css`: base layout and responsive styles.
- `app/sv21-theme.css`: every color, as named tokens for dark and light mode. Change the green here.
- `app/motion.css`: the one "smooth rise" animation. Speed, distance and easing are at the top. The tools circle's spin speed is `--spin-time`.
- `app/use-rise-on-scroll.ts`: plays the rise when scrolling down or up. Add `data-rise` to any element to animate it.
- The dark theme is enabled by default; the header theme control switches to the light presentation.

## Deploy with Vercel

1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and import the repository.
3. Keep the detected Next.js settings and deploy.
4. Add your production domain in Vercel and update `metadataBase` in `app/layout.tsx`.

## Notes

This is a front-end portfolio. The contact links open email, phone, or Telegram; there is no database-backed contact form or CMS.
