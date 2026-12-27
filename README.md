# Aryan Acharya — Developer Portfolio

Production-ready, responsive developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Motion**, **GSAP + ScrollTrigger**, **Lenis**, **Three.js / React Three Fiber**, and **React Router**.

Configured for static deployment on **Netlify** (preserving `https://aryanacharya.netlify.app/`).

## Features

- **Dark & Light Themes**: Refined editorial dark mode as default with persisted light theme toggle (`localStorage`).
- **Custom AA Monogram & Branded Loader**: SVG stroke-drawn loader shown once per session without artificial delays (respects `prefers-reduced-motion`).
- **Interactive 3D Hero**: Lazy-loaded React Three Fiber WebGL mesh with mouse reactivity on desktop and lightweight SVG fallback on mobile or WebGL-less devices.
- **Data-Driven Architecture**: All profile info, experience, skills, projects, education, certifications, social links, tools, and blog articles live in typed files under `src/data/`.
- **OIMS & Telemedicine Case Studies**: Dedicated detail pages (`/projects/:slug`) for all six OIMS websites plus preserved internship and personal projects.
- **Interactive System Architecture & SDET Pipeline**: Clickable SVG architecture diagram for the telemedicine platform and 6-stage quality engineering workflow.
- **Preserved Utilities & Writing**: Rebuilt the 4 browser developer tools (`/tools`) and preserved the index of all 8 original blog articles (`/writing`).
- **Netlify Ready**: SPA redirect rules, caching/security headers, and Netlify Forms integration with validation and honeypot protection.

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── resume/              # Place Aryan-Acharya-Resume.pdf here
├── src/
│   ├── components/
│   │   ├── animations/      # CustomCursor, MagneticButton, RevealText, SpotlightCard
│   │   ├── architecture/    # ArchitectureDiagram, TestingWorkflow
│   │   ├── common/          # AAMonogram, LoadingScreen
│   │   ├── layout/          # Footer
│   │   ├── navigation/      # Navbar, ScrollProgress
│   │   ├── projects/        # BrowserMockup
│   │   └── three/           # HeroScene (lazy-loaded WebGL)
│   ├── context/             # ThemeContext
│   ├── data/                # Centralized typed content files
│   ├── hooks/               # useDocumentMeta, useReducedMotion, useScrollSpy
│   ├── pages/               # HomePage, ProjectsPage, ProjectDetailsPage, ToolsPage, WritingPage, NotFoundPage
│   ├── sections/            # Hero, About, Experience, Skills, Projects, Architecture, Testing, Education, Resume, Contact
│   ├── styles/              # Design tokens & global CSS
│   ├── types/               # Shared TypeScript interfaces
│   ├── utils/               # Helper utilities
│   ├── App.tsx
│   └── main.tsx
├── netlify.toml
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

> **Note:** Your original static HTML portfolio files are preserved untouched inside the nested `portfolio-main/` subfolder as a local backup (ignored in `.gitignore`).

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell where script execution policies restrict `npm.ps1`, use `npm.cmd run dev`.

## Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

Output is generated in `dist/`.

## Updating Content

Edit the typed files under `src/data/`:

- `src/data/profile.ts` — Name, headline, bio, email, availability, resume settings.
- `src/data/experience.ts` — Wipro, OIMS IT, BCS, and independent roles.
- `src/data/projects.ts` — All OIMS, internship, and personal case studies (adding an entry automatically adds it to `/projects` and `/projects/:slug`).
- `src/data/skills.ts` — Categorized skills labeled by `Production`, `Project`, or `Practicing`.
- `src/data/education.ts` — Degree entries.
- `src/data/certifications.ts` — Certifications & training.
- `src/data/socials.ts` — LinkedIn, GitHub, and email links.
- `src/data/blogs.ts` — Technical writing archive index.

### Updating Your Resume PDF

Your resume PDF is already placed at `public/resume/Aryan-Acharya-Resume.pdf` with `resumeAvailable: true` in `src/data/profile.ts`. Replace that PDF anytime to update the live preview and download button.

### Adding Authentic Project Screenshots

1. Save real desktop screenshots (and optional mobile screenshots) under `public/images/projects/`.
2. Update `screenshots.desktop`, `screenshots.mobile`, and set `screenshots.isLiveCapture: true` in `src/data/projects.ts`.

## Deploying to Netlify

`netlify.toml` is pre-configured:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`
- **SPA Redirects:** `/* -> /index.html` (status `200`)
- **Forms:** Static blueprint `<form name="contact" netlify netlify-honeypot="bot-field" hidden>` is included in `index.html` so Netlify Forms automatically detects submissions after deployment.

No environment variables or running Node.js server are required.

### Manual Netlify Dashboard Checklist

1. Confirm your existing Netlify site (`aryanacharya.netlify.app`) points to your GitHub repo and deployment branch.
2. Under **Site configuration → Build & deploy**, confirm build command is `npm run build` and publish directory is `dist` (`netlify.toml` sets both automatically).
3. Under **Forms**, verify the `contact` form is detected after your first deploy and enable email notifications if desired.
4. Confirm there are no conflicting legacy redirects in Netlify UI overriding `/* -> /index.html 200`.
