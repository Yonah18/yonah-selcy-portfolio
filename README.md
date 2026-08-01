# Yonah Selcy — Portfolio

A modern, animated, fully responsive portfolio built with React (Vite), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

Build for production:

```bash
npm run build
npm run preview
```

## Editing your content (no code changes needed)

All content lives in `src/data/*.json`:

| File | Controls |
|---|---|
| `profile.json` | Name, roles, taglines, contact links, stats |
| `education.json` | Education timeline |
| `experience.json` | Work experience cards |
| `skills.json` | Skill cards, category, proficiency % |
| `projects.json` | Project cards + modal details |
| `certifications.json` | Certification grid |
| `achievements.json` | Achievements / leadership cards |

Edit these JSON files and the site updates automatically — no component code needs to change.

## Assets to add

Drop these files into `public/` (site falls back gracefully if missing):

- `public/profile-photo.jpg` — your headshot for the Hero section
- `public/resume.pdf` — your resume (powers all "Download Resume" buttons)
- `public/projects/*.png` — project screenshots referenced in `projects.json`
- `public/certs/*.png` — certificate images referenced in `certifications.json`
- `public/favicon.svg` — already included with a placeholder "YS" mark
- `public/og-image.png` — social share preview image (1200×630 recommended)

## Contact form (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. Create an email service + template
3. Open `src/components/Contact.tsx` and replace:
   - `YOUR_EMAILJS_SERVICE_ID`
   - `YOUR_EMAILJS_TEMPLATE_ID`
   - `YOUR_EMAILJS_PUBLIC_KEY`

## Live coding stats

The Coding Profiles section pulls **GitHub** stats live from the public GitHub REST API using the username in `profile.json`. LeetCode and HackerRank don't offer official public APIs — the cards link out to your profiles, with room to wire up a third-party LeetCode stats API later if you want live numbers there too.

## Deployment

Config files are included for all three:

- **Vercel** — `vercel.json` (SPA rewrites already set up). Push to GitHub, import the repo in Vercel, done.
- **Netlify** — `netlify.toml` (build command + redirects already set up).
- **GitHub Pages** — run `npm run build`, then deploy the `dist/` folder (e.g. with the `gh-pages` package, or GitHub Actions).

## What's included vs. left for you

**Included:** Hero with typing animation, About with animated counters, animated education timeline, filterable/searchable skills with progress bars, experience timeline, filterable/searchable project grid with detail modal, filterable certifications grid, achievements grid, live GitHub stats card, EmailJS contact form, dark/light mode, scroll progress bar, back-to-top button, loading screen, 404 page, SEO meta tags, JSON-driven content, mobile-first responsive design throughout.

**Left as extension points** (the brief's full feature list was very large — these are the pieces to add next, and the JSON/component architecture is built to make that easy): photo gallery + lightbox, testimonials carousel, in-site PDF resume preview, particle/cursor-glow effects, and LeetCode/HackerRank live stats via a third-party API. Ask and these can be built out next.
