# Radhika Goel — Portfolio

Personal portfolio of **Radhika Goel**, an Electrical Engineering undergraduate at IIT Delhi and incoming Digital Intern at Texas Instruments. The site covers speech AI, low-latency C++ systems, edge-AI, and full-stack work.

**Live site:** [portfolio-seven-orpin-85.vercel.app](https://portfolio-seven-orpin-85.vercel.app)

![Portfolio link preview](protfolio-website-main/public/og.jpg)

## What's on the site

- **Journey:** a numbered timeline from joining IIT Delhi to the upcoming TI internship.
- **Experience:** Texas Instruments WiSH program (2nd of 45+ teams) and the incoming Digital Internship.
- **Projects:**
  - Streaming Hindi→English speech translation (Inter-IIT 15.0 bronze), with a live demo.
  - Real-time voice packet recovery with Reed–Solomon FEC.
  - A C++ limit order book engine.
  - The EES IIT Delhi website, built solo.
  - Smaller projects: ChatIITD, a DTMF generator, an I2C controller, a multi-agent LLM assistant, and Artemis.
- **Skills:** languages, ML/AI, speech and signals, frameworks, data and cloud, and tools.
- **Involvement:** DevClub, the Electrical Engineering Society, Himadri House, and honors and scholarships.
- **Education and contact:** IIT Delhi, exam results, and a contact form that opens the visitor's email app.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) components
- [Lucide](https://lucide.dev) and [Devicon](https://devicon.dev) icons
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

All text is in [`protfolio-website-main/lib/data.ts`](protfolio-website-main/lib/data.ts): profile and links, stats, journey, experience, projects, skills, leadership, honors, and education. Edit that file and the page updates; the components don't need changes.

- **New project:** add an entry to `projects` (featured cards) or `moreProjects` (the "Also built" row). For featured cards, `icon` picks the cover glyph, `hue` (0–360) tints the cover, and `badge`/`award` add a tag such as "Bronze medal".
- **New skill:** add `{ name, icon? }` to a group in `skillGroups`. `icon` is any Devicon SVG URL; skills without one get a built-in icon.
- **Resume:** update `profile.resumeUrl`.
- **Photo:** replace `public/images/radhika.jpg` (a portrait, about 4:5).
- **Link preview card:** `public/og.jpg` (1200×630).

## Project structure

```
protfolio-website-main/
  app/                   layout, page, and global theme (globals.css)
  components/portfolio/  page sections: hero, journey, experience, projects, …
  components/ui/         shadcn/ui primitives
  lib/data.ts            all site content
  public/                favicon, photo, and link preview card
```

## Deploy

On Vercel, set the project's **Root Directory** to `protfolio-website-main`. Vercel detects Next.js and builds it with no other settings needed.
