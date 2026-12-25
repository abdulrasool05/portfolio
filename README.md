# Abdul Rafay Rasool — Developer Portfolio

Interactive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- **Floating Glassmorphic Navbar** with `IntersectionObserver` scroll-spy and a smooth `layoutId` active indicator pill.
- **Command Palette (`Ctrl+K` / `⌘K`)** for quick navigation, copying email, toggling Dark/Light mode, and opening social links.
- **Dark & Light Themes** powered by `next-themes` with animated toggle and reduced-motion accessibility.
- **Pointer-Responsive Hero & Spotlight Cards** with subtle spring physics and magnetic CTA buttons.
- **Scroll-Linked Co-op Timeline** with Kinaxis and DistillerSR logos and dates — cleanly architected so bullet points can be added later with zero UI edits.
- **Filterable Projects Showcase & Detail Modal** with bespoke architectural previews for each project.
- **One-Click Copy Email** and clean responsive layout across desktop and mobile.

## Project Structure

```text
src/
├── app/                  # Root layout, fonts, metadata, global styles, home page
├── components/
│   ├── layout/           # Floating Navbar, Footer
│   ├── sections/         # Hero, AboutBento, ExperienceTimeline, ProjectsSection, ProjectModal, SkillsSection, ContactSection
│   └── ui/               # Reusable primitives (ThemeProvider, ThemeToggle, MagneticButton, SpotlightCard, SectionHeading, ScrollProgress, CommandPalette, ProjectVisual)
├── data/                 # Strongly typed content modules (edit content here!)
│   ├── profile.ts
│   ├── experience.ts
│   ├── projects.ts
│   └── skills.ts
├── lib/                  # Shared Framer Motion presets & cn() utility
└── types/                # TypeScript domain interfaces
public/
└── logos/                # Scalable SVG logos (Kinaxis, DistillerSR, uOttawa)
```

## Updating Co-op Details Later

Open `src/data/experience.ts` and add a `highlights` array (and optional `techStack`) to any entry:

```ts
{
  id: 'kinaxis',
  // ...existing fields
  highlights: [
    'Describe your key impact here.',
  ],
  techStack: ['TypeScript', 'React'],
}
```

The timeline card will automatically reveal an expandable details section.

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Free, Zero-Maintenance Deployment (Vercel)

1. Push this folder to a new GitHub repository (e.g., `portfolio`).
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Import your repository and click **Deploy** — Vercel auto-detects Next.js, deploys on a free tier, and automatically redeploys on every `git push`.
