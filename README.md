# Kishore Varma — Portfolio

Personal portfolio website for **Kishore Varma** (`AI Engineer | Software Engineer | Full-Stack & Backend Developer`), built with React, Vite, and Lenis.

## Architecture

- **Centralized Content**: All copy, skills (6 categories), connected LeadXpo employment timeline, education, services, project summaries, case studies, SEO metadata, and verified social links live in `src/data/portfolioData.js`.
- **Pages & Routes**:
  - `/` (`src/pages/Home.jsx`) — Hero, About Me, Technical Expertise, LeadXpo Employment Timeline, Featured Projects & FLOW Flagship Spotlight, Services / What I Build, Education, and Curved Parallax Footer.
  - `/work` (`src/pages/Work.jsx`) — Filterable project showcase with desktop List/Grid toggle.
  - `/work/:slug` (`src/pages/CaseStudy.jsx`) — Deep-dive technical case studies for `FLOW` (`/work/flow`), `MIKEY` (`/work/mikey`), `DROP CHAIN` (`/work/drop-chain`), and `ASC-007` (`/work/asc-007`) with interactive architecture & verified benchmark visualizations.
  - `/about` (`src/pages/About.jsx`) — Engineering focus, LeadXpo timeline, academic background, and technical stack.
  - `/contact` (`src/pages/Contact.jsx`) — Accessible inquiry form and verified profile links.
- **SEO**: `index.html`, `public/assets/og-preview.png`, `public/sitemap.xml`, `public/robots.txt`, and route-aware canonical/OpenGraph updates in `TransitionContext.jsx`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env`:
- `VITE_FORMSPREE_ID` or `VITE_WEB3FORMS_KEY` — enables live contact form delivery.
- `VITE_CONTACT_EMAIL` — optional email link shown in Footer and Contact.
- `VITE_RESUME_URL` — optional verified PDF resume path (e.g. `/Kishore_Varma_Resume.pdf` inside `public/`). No download button is displayed unless this is configured.
