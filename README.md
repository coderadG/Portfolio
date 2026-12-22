# Radhika Goel — Portfolio

Personal portfolio of **Radhika Goel**, an Electrical Engineering undergraduate at IIT Delhi and incoming Digital Intern at Texas Instruments. The site covers speech AI, low-latency C++ systems, edge-AI, and full-stack work.

**Live site:** [portfolio-seven-orpin-85.vercel.app](https://portfolio-seven-orpin-85.vercel.app)

![Portfolio link preview](protfolio-website-main/public/og.jpg)

## What's on the site

- **Hero:** headline, résumé link, and four results up front (Inter-IIT bronze, 2nd of 45+ at TI WiSH, top 1.5% in Google's Big Code Challenge, NXP Women in Tech).
- **Experience:** Texas Instruments WiSH program and the incoming Digital Internship.
- **Projects:** four featured cards, each led by its key number:
  - Streaming Hindi→English speech translation (Inter-IIT 15.0 bronze), with a live demo.
  - Real-time voice packet recovery with Reed–Solomon FEC.
  - A C++ limit order book engine.
  - The EES IIT Delhi website, built solo.
  - Plus a short "Also built" list: ChatIITD, a DTMF generator, an I2C controller, a multi-agent LLM assistant, and Artemis.
- **Skills:** a compact grouped list.
- **Involvement:** DevClub, the Electrical Engineering Society, Himadri House, and scholarships.
- **Education and contact:** IIT Delhi, and email, LinkedIn, GitHub, and résumé links.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) components
- [Lucide](https://lucide.dev) icons
- Geist fonts via `next/font`

The page is fully static, with no backend, database, or API keys.

## Run locally

The app lives in [`protfolio-website-main/`](protfolio-website-main).

```bash
cd protfolio-website-main
npm install
npm run dev        # http://localhost:4317
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Updating content

All text is in [`protfolio-website-main/lib/data.ts`](protfolio-website-main/lib/data.ts): profile and links, stats, experience, projects, skills, leadership, honors, and education. Edit that file and the page updates; the components don't need changes.

- **New project:** add an entry to `projects` (featured cards) or `moreProjects` (the "Also built" row). For featured cards, `metric` is the big number on the cover, `icon` picks the cover glyph, `hue` (0–360) tints it, and `badge`/`award` add a tag such as "Bronze medal".
- **New skill:** add a name to a group in `skillGroups`.
- **Resume:** update `profile.resumeUrl`.
- **Photo:** replace `public/images/radhika.jpg` (a portrait, about 4:5).
- **Link preview card:** `public/og.jpg` (1200×630).

## Project structure

```
protfolio-website-main/
  app/                   layout, page, and global theme (globals.css)
  components/portfolio/  page sections: hero, experience, projects, …
  components/ui/         shadcn/ui primitives
  lib/data.ts            all site content
  public/                favicon, photo, and link preview card
```

## Deploy

On Vercel, set the project's **Root Directory** to `protfolio-website-main`. Vercel detects Next.js and builds it with no other settings needed.
