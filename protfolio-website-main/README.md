# Radhika Goel — Portfolio

Personal portfolio site for Radhika Goel, Electrical Engineering undergraduate at IIT Delhi and incoming Digital Intern at Texas Instruments. It is a single page covering her journey, experience, projects, skills, campus involvement, education, and a contact form.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui.

## Run locally

```bash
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

All text lives in [`lib/data.ts`](lib/data.ts): profile and links, hero stats, about, journey, experience, projects, skills, leadership, honors, and education. Edit that file and the page updates. You don't need to touch the components.

- **New project:** add an entry to `projects` (featured cards) or `moreProjects` (the "Also built" row). For featured cards, `icon` picks the cover glyph, `hue` (0–360) tints the cover, and `badge`/`award` add a tag such as "Bronze medal".
- **New skill:** add `{ name, icon? }` to a group in `skillGroups`. `icon` is any [devicon](https://devicon.dev) SVG URL; skills without one get a built-in fallback icon.
- **Resume:** update `profile.resumeUrl`.
- **Photo:** replace `public/images/radhika.jpg` (portrait, about 4:5).

## Contact form

The form validates input and then opens the visitor's email app with the message drafted to `profile.email`. It needs no backend or API keys, so it works on any static host.

## Structure

```
app/                   layout, page, global theme (globals.css)
components/portfolio/  page sections (hero, journey, experience, projects, …)
components/ui/         shadcn/ui primitives
lib/data.ts            all site content
public/                favicon, photo, and link preview card (og.jpg)
```

## Deploy

Deploys as-is to Vercel or any Next.js host. The link-preview card is `public/og.jpg`.
