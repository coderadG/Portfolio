# Radhika Goel, Portfolio

Personal portfolio of Radhika Goel, an Electrical Engineering undergraduate at IIT Delhi and incoming Digital Intern at Texas Instruments, covering her work in speech AI, low-latency C++ systems, edge AI, and full-stack development.

**Live site:** [portfolio-seven-orpin-85.vercel.app](https://portfolio-seven-orpin-85.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

![Portfolio link preview card](protfolio-website-main/public/og.jpg)

## Overview

The site is a single, dark-themed page that presents Radhika's background to recruiters and engineers in the order they usually want it: who she is, what she has done, what she has built, and how to reach her. It is fully static: there is no backend, database, or API key, and every piece of text comes from one TypeScript data file, so updating the site never requires touching layout code.

## Page sections

The page renders these sections from top to bottom (`app/page.tsx`):

| Section | What it shows |
| --- | --- |
| Hero | Name, headline, tagline, photo, social and resume links, and four headline stats |
| About | Two short paragraphs and a "Now" panel (next role, current interests, leadership) |
| Journey | A dated timeline from joining IIT Delhi to the upcoming Texas Instruments internship |
| Experience | Roles with bullet points, tech stack, and optional links (for example, the TI WiSH traffic simulation) |
| Projects | Featured project cards with award badges, highlights, stack, and live or source links, plus a compact "Also built" row of smaller projects |
| Skills | Grouped skill chips (languages, ML/AI, speech and signals, frameworks, data and cloud, tools) with Devicon logos where available |
| Involvement | Leadership roles (DevClub, Electrical Engineering Society, Himadri House) and honors and scholarships |
| Education | B.Tech details, relevant coursework, and exam milestones |
| Contact | A validated contact form that opens the visitor's email app with the message pre-filled, plus a copy-email button |

A sticky navbar links to the main sections and collapses into a slide-out sheet on mobile. Sections fade in on scroll.

## How it works

```mermaid
flowchart LR
    D[lib/data.ts<br/>all site content] --> C[components/portfolio/*<br/>one component per section]
    U[components/ui/*<br/>shadcn/ui primitives] --> C
    C --> P[app/page.tsx<br/>composes the sections]
    L[app/layout.tsx<br/>fonts, metadata, link preview] --> P
    P --> B[next build<br/>static HTML]
```

- **Content** lives in `lib/data.ts` as typed exports (`profile`, `stats`, `about`, `journey`, `experience`, `projects`, `moreProjects`, `skillGroups`, `leadership`, `honors`, `education`, `navItems`). Section components import from it and contain no hard-coded copy.
- **Rendering** uses the Next.js App Router. The page is prerendered at build time; only small interactive pieces (navbar, contact form, scroll reveal, tooltips, mobile sheet) run as client components.
- **Contact form** validates name, email, and message in the browser, then builds a `mailto:` link to `profile.email`. No form service or server is involved.
- **Link previews** use `public/og.jpg` (1200 x 630) via Open Graph tags set in `app/layout.tsx`.

## Project structure

```
.
├── README.md                      # this file
└── protfolio-website-main/        # the Next.js app (Vercel root directory)
    ├── app/
    │   ├── layout.tsx             # fonts, metadata, Open Graph tags
    │   ├── page.tsx               # composes all sections and the footer
    │   └── globals.css            # Tailwind v4 theme and global styles
    ├── components/
    │   ├── portfolio/             # hero, about, journey, experience, projects,
    │   │                          # skills, involvement, education, contact, navbar
    │   └── ui/                    # shadcn/ui primitives (button, badge, sheet, ...)
    ├── lib/
    │   ├── data.ts                # all site content
    │   └── utils.ts               # cn() class-name helper
    ├── public/
    │   ├── images/radhika.jpg     # hero photo
    │   ├── og.jpg                 # link preview card
    │   └── favicon.png
    └── package.json
```

## Getting started

### Prerequisites

- Node.js 20.9 or later (required by Next.js 16)
- npm

No environment variables are needed.

### Run locally

```bash
git clone https://github.com/coderadG/Portfolio.git
cd Portfolio/protfolio-website-main
npm ci
npm run dev          # http://localhost:4317
```

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server on port 4317 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |

## Updating content

Edit `protfolio-website-main/lib/data.ts` and save; the dev server reloads with the change. Components do not need to be edited for content changes.

| To change | Edit in `lib/data.ts` |
| --- | --- |
| Name, headline, tagline, email, resume link, social links | `profile` (resume is `profile.resumeUrl`) |
| The four hero stats | `stats` |
| About paragraphs and the "Now" panel | `about.paragraphs`, `about.now` |
| Timeline entries | `journey` (set `upcoming: true` for future items) |
| Jobs and internships | `experience` (an entry with empty `points` renders as a compact upcoming role) |
| Featured project cards | `projects` |
| "Also built" row | `moreProjects` (`href` links the card to its repo) |
| Skills | `skillGroups` |
| Leadership and honors | `leadership`, `honors` |
| Degree, coursework, exam results | `education` |
| Navbar links | `navItems` (each `id` must match a section's `id`) |

Field notes for featured projects (`Project` type):

- `icon` picks the cover glyph: `"phone"`, `"chat"`, `"bot"`, `"signal"`, `"speech"`, `"chart"`, or `"globe"`.
- `hue` (0 to 360) tints the cover.
- `badge` adds a tag such as "Built solo"; set `award: true` to show it with a medal icon.
- `links` is a list of `{ label, href, type }`, where `type` is `"live"` or `"code"`.

For skills, each entry is `{ name, icon?, invert? }`. `icon` is a Devicon SVG URL (use the `devicon("...")` helper in the file); skills without one get a built-in fallback icon, and `invert: true` flips dark logos for the dark theme.

Images:

- **Photo:** replace `public/images/radhika.jpg` (portrait, about 4:5).
- **Link preview card:** replace `public/og.jpg` (1200 x 630).
- **Favicon:** replace `public/favicon.png`.

## Deployment

The site is deployed on Vercel. In the Vercel project settings, the **Root Directory** is `protfolio-website-main`; Vercel detects Next.js and needs no other configuration. With Vercel's Git integration, pushes to the production branch redeploy the site. Keep the folder name unchanged, since the deployment's root directory points at it.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) with `tw-animate-css`
- [shadcn/ui](https://ui.shadcn.com) components built on [Base UI](https://base-ui.com)
- [Lucide](https://lucide.dev) icons and [Devicon](https://devicon.dev) logos (loaded from the jsDelivr CDN)
- Geist and Geist Mono fonts via `next/font`
- ESLint (`eslint-config-next`)

## Author

Radhika Goel, [@coderadG](https://github.com/coderadG) · [LinkedIn](https://www.linkedin.com/in/25-radhika-goel/)
