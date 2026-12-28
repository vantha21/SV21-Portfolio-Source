# SV21 — Sear Vantha Portfolio

A responsive personal portfolio for Sear Vantha, built with **Next.js 14**, **React 18**, **TypeScript**, **Tailwind CSS**, and **Lucide icons**.

The portfolio is a bold poster gallery on a dark interface with code-green accents. It has seven sections: banner, work (all posters, with filters and a full-size view), about, skills, experience and education, FAQ, and contact.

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

Text and lists are in `app/content.ts`; the layout is in `app/page.tsx`:

- Edit `facts`, `skills`, `experience`, `education` and `faqs` in `app/content.ts`.
- Edit the headline, biography, email, phone, and Telegram link in `app/page.tsx`.
- To add a poster, put a WebP file in `public/img/posters/` with its group's prefix (for example `p01_` for Lay's), then add its name, width and height to `app/poster-sizes.ts`. Groups and filters are in `posterGroups` in `app/content.ts`.
- Review all personal details and dates before publishing.

## Design system

- `app/globals.css`: layout and responsive styles.
- `app/poster-wall.tsx`: the poster rows, filters and full-size view.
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
