# Giridharan R — Portfolio

Personal portfolio of **Giridharan R**: AI engineer, cloud developer and B.Tech CSE (Cloud) student at SRM IST.

A single-page site with a bold acid-lime-on-black look. It covers skills, education and leadership, projects, experience, achievements and certifications. All content comes from one data file.

## Features

- **Hero:** name, portrait, quick stats, and a resume download in the header.
- **Now-playing sticker:** an animated Spotify player with a spinning vinyl, an equalizer and a progress bar. Spotify's own player runs hidden and is controlled over `postMessage`.
- **Skills:** sticker chips plus grouped skills, with core strengths highlighted.
- **The Lab:** education and leadership. Clicking the ACM SIGAPP entry opens a club popup with its LinkedIn and Instagram links.
- **Projects:** four cards with cover images, each opening a detailed case view.
- **Experience:** company logos and highlights.
- **Achievements and certifications:** hackathon results and certification badges.
- **Let's build:** a contact card with email and phone.
- **Motion:** marquees, reveal animations and hover effects, all switched off for users who prefer reduced motion.

## Tech stack

- [TanStack Start](https://tanstack.com/start) with TanStack Router (file-based routes, SSR)
- React 19 and TypeScript
- Vite 8 and Nitro (server build and deployment)
- Tailwind CSS v4
- Framer Motion and lucide-react

## Getting started

Requires **Node.js 20.19 or newer**.

```bash
npm install
npm run dev        # http://localhost:8080
```

## Scripts

| Command             | What it does                                      |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Start the dev server                              |
| `npm run build`     | Production build (output in `.output/`)           |
| `npm run preview`   | Preview the production build                      |
| `npm run typecheck` | Type-check with `tsc`                             |
| `npm run lint`      | ESLint + Prettier checks                          |
| `npm run check`     | Typecheck, lint and audit production dependencies |
| `npm run format`    | Format everything with Prettier                   |

To run the production server locally after a build:

```bash
node .output/server/index.mjs   # http://localhost:3000
```

## Editing content

Almost everything on the page is in [`src/components/site/data.ts`](src/components/site/data.ts): profile links, stats, experience, projects, education, leadership and club details, achievements, skills and certifications. Images live in [`src/assets/`](src/assets/), and the downloadable resume is [`public/Giridharan_R_Resume.pdf`](public/Giridharan_R_Resume.pdf).

## Project structure

```text
src/
  components/site/   Page sections (Header, Hero, Sections, Contact, NowPlaying) and data.ts
  components/ui/     Shared UI primitives
  assets/            Portrait, logos, badges, project covers, album art
  lib/csp.ts         Content-Security-Policy and per-request nonce helpers
  routes/            File-based routes (__root.tsx, index.tsx)
  server.ts          Server entry: error handling and security headers
  styles.css         Theme tokens, fonts and animations
public/              Static files (resume, favicon, robots.txt)
vite.config.ts       Vite, TanStack Start and Nitro config, including baseline security headers
vercel.json          Vercel install and build commands
```

## Deploying to Vercel

1. Import the GitHub repo in Vercel.
2. Keep the defaults. `vercel.json` already sets `npm ci` and `npm run build`, and Nitro detects Vercel automatically, writing the deployable output to `.vercel/output`.
3. No environment variables are needed.

To test the Vercel output locally, run `NITRO_PRESET=vercel npm run build`.

## Security

- **Content-Security-Policy with a fresh nonce on every request.**
  - Scripts may only come from the site itself or carry that request's nonce. No `unsafe-inline` or `unsafe-eval` for scripts.
  - Only the Spotify player may be framed, and the site itself can't be framed by other sites.
- **Baseline headers on every response:** `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`.
- **No server endpoints:** there are no forms or server functions, and no secrets or environment variables.
- **Spotify messages are checked:** only messages from the Spotify embed's own window and origin are accepted.
- **Dependencies:** `npm audit` reports 0 vulnerabilities. Run `npm run check` before deploying.

## Links

- LinkedIn: [linkedin.com/in/giridharan-r-971137256](https://www.linkedin.com/in/giridharan-r-971137256)
- GitHub: [github.com/Girirraju](https://github.com/Girirraju)
- LeetCode: [leetcode.com/u/girirraju](https://leetcode.com/u/girirraju)
