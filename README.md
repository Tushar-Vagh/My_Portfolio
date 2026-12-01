# Tushar Vagh — Developer Portfolio

Interactive full-stack developer portfolio for **Tushar Vagh**, highlighting AI-powered fintech engineering work across React.js, ASP.NET Core, Node.js, SQL Server, and LLM workflows.

**Live Site:** https://tushar-vagh.github.io/My_Portfolio/

---

## Features

- **Hero & Interactive Stack Matrix**
  - Sequential typing reveal for name, role, and tagline (`src/sections/Hero.jsx`, `src/components/TypedTextBlock.jsx`)
  - 4-layer interactive **Stack Matrix** card (`Frontend`, `Backend`, `Data`, `AI & Payments`) persisted across reloads in `sessionStorage` (`src/components/StackMatrixCard.jsx`)
  - PCB circuit-trace & radiant blue light-ray backdrop (`src/components/StackMatrixBackdrop.jsx`)
  - Live `GMT+5:30` local clock, smooth project jump CTA, and direct PDF resume download
- **About & Metrics (`01 ABOUT`)**
  - Responsive portrait + animated light-ray frame paired with scroll-triggered typed summary and animated metric counters (`src/sections/About.jsx`)
- **Selected Projects (`02 PROJECTS`)**
  - Horizontal scrollable card strip with wheel-on-hover scrolling, category filters (`Featured`, `All`, `AI & Fintech`, `Full-Stack`, `ML / Academic`), and progress indicator (`src/sections/Projects.jsx`)
  - Detailed **Case Study Modal** with challenge/architecture breakdown and links (`src/components/ProjectCaseStudyModal.jsx`)
- **Experience, Education & Certifications (`03 EXPERIENCE`)**
  - Scroll-animated timeline covering industry experience and on-site deployments alongside academic credentials and verified certifications (`src/sections/Experience.jsx`)
- **Technical Capabilities (`04 SKILLS`) & Contact (`05 CONTACT`)**
  - Grouped technology stack (`src/sections/Skills.jsx`)
  - One-click email copy-to-clipboard with toast confirmation and social links (`src/sections/Contact.jsx`)
- **Interactive CRT Terminal Overlay**
  - Press `` ` `` (backtick) or click the top-right terminal trigger to launch a built-in CLI (`src/components/TerminalOverlay.jsx`)
- **Motion, Cursor & Accessibility**
  - Smooth scrolling via **Lenis**, custom magnetic desktop cursor with subtle hover glow (`src/components/CustomCursor.jsx`), and full `prefers-reduced-motion` fallbacks (`src/hooks/useReducedMotion.js`)

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React 19, Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animation | GSAP + ScrollTrigger, Framer Motion |
| Smooth Scroll | Lenis (`lenis`) |
| Linting | Oxlint (`oxlint`) |
| Deployment | GitHub Pages + GitHub Actions |

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages CI/CD build & deploy workflow
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── profile.png
│   ├── resume.pdf
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── CustomCursor.jsx
│   │   ├── Footer.jsx
│   │   ├── GrainOverlay.jsx
│   │   ├── MotionProvider.jsx
│   │   ├── ProjectCardVisual.jsx
│   │   ├── ProjectCaseStudyModal.jsx
│   │   ├── ProjectLinks.jsx
│   │   ├── StackMatrixBackdrop.jsx
│   │   ├── StackMatrixCard.jsx
│   │   ├── TerminalOverlay.jsx
│   │   └── TypedTextBlock.jsx
│   ├── data/
│   │   └── content.js          # Profile, stats, experience, projects, skills, certifications
│   ├── hooks/
│   │   ├── useLocalTime.js
│   │   ├── useMediaQuery.js
│   │   ├── useReducedMotion.js
│   │   └── useSmoothScroll.js
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Skills.jsx
│   │   └── Contact.jsx
│   ├── utils/
│   │   ├── confetti.js
│   │   ├── projectLinks.js
│   │   └── themeTransition.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- **Node.js** `22.x` (or `>= 20`) and **npm**

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Tushar-Vagh/My_Portfolio.git
cd My_Portfolio

# 2. Install dependencies
npm install

# 3. Start Vite dev server
npm run dev
```

With `base: '/My_Portfolio/'` set in `vite.config.js`, the local server is served at:
`http://localhost:5173/My_Portfolio/`

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite development server with HMR |
| `npm run lint` | Run Oxlint across the codebase |
| `npm run build` | Build production assets into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Interactive Terminal Commands

Open the terminal overlay using the `` ` `` key (or top-right trigger button):

| Command | Action |
| --- | --- |
| `help` | List all available commands |
| `about` | Print profile summary & metrics |
| `projects` | List all projects with quick selection |
| `ai360` | Show AI360 architecture summary |
| `skills` | Display grouped technical stack |
| `experience` | View work & field deployment timeline |
| `education` | Show degrees, achievements & certifications |
| `contact` | Print email, LinkedIn & GitHub links |
| `resume` | Download `Tushar_Vagh_Resume.pdf` |
| `theme <mode>` | Switch theme (`neon`, `amber`, `light`, `default`) |
| `sudo hire me` | Trigger confetti + launch email client |
| `matrix` / `coffee` | Easter eggs |
| `clear` | Clear terminal history |

---

## Deployment (GitHub Pages)

This repository is preconfigured to auto-deploy to **GitHub Pages** on every push to `main`:

1. [vite.config.js](vite.config.js) sets `base: '/My_Portfolio/'` and [src/data/content.js](src/data/content.js) / [index.html](index.html) resolve public assets relative to Vite's `BASE_URL`.
2. [.github/workflows/deploy.yml](.github/workflows/deploy.yml) runs `npm ci`, builds `dist/` with Node 22, and publishes using `actions/deploy-pages@v4`.
3. In repository **Settings → Pages**, ensure **Source** is set to **GitHub Actions**.

---

## Customization

- Update profile info, bio, stats, experience timeline, projects, skills, education, and certifications in [`src/data/content.js`](src/data/content.js).
- Replace [`public/profile.png`](public/profile.png), [`public/resume.pdf`](public/resume.pdf), or [`public/og-image.png`](public/og-image.png) to update your portrait, downloadable CV, and link preview image.
