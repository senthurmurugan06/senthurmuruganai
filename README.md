# Senthur Murugan — Futuristic 3D Developer Portfolio

A charcoal and lavender single-page portfolio built with **React + TypeScript + Vite + Tailwind CSS**, featuring a **interactive 3D developer scene** with rotation controls and a switchable sculpture, scroll-reveal animations, a validated contact form, and full responsive behaviour from 1920px down to 375px.

**🟢 Live:** [ai-enthusiast-portfolio-ten.vercel.app](https://ai-enthusiast-portfolio-ten.vercel.app) · **📦 Repo:** [github.com/senthurmurugan06/senthurmuruganai](https://github.com/senthurmurugan06/senthurmuruganai)

![Hero — desktop](docs/screenshot-hero-desktop.png)

---

## Table of contents

- [Highlights](#highlights)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Configuration — what to edit](#configuration--what-to-edit)
- [Contact form setup](#contact-form-setup)
- [Regenerating the generated assets](#regenerating-the-generated-assets)
- [Deployment (Vercel)](#deployment-vercel)
- [Day-to-day maintenance workflow](#day-to-day-maintenance-workflow)
- [Troubleshooting & Vercel logs](#troubleshooting--vercel-logs)
- [Accessibility & performance notes](#accessibility--performance-notes)
- [Licensing notes](#licensing-notes)

---

## Highlights

- **Six sections** — Hero, About, Featured Projects, Skills, Research, Contact — plus a sticky navbar with scroll-spy and an animated mobile menu, and a full footer.
- **Real 3D, zero external models** — the character, holographic brain, orbital rings and platform are built procedurally from primitives, so the repo has no third-party GLB/licence risk. The 3D is **lazy-loaded** (`React.lazy`) and **code-split**; three.js never enters the initial bundle.
- **Performance minded** — three.js lives in its own chunk (≈918 KB raw / ≈242 KB gzip, loaded only for the hero scene), the main bundle gzips to ≈138 KB, canvases pause when scrolled out of view, and images are lazy-loaded.
- **Social profiles** — GitHub and LinkedIn open in a new tab. YouTube displays a coming-soon notice until a channel URL is supplied.
- **Validated contact form** — inline per-field validation, sending/success/error states, EmailJS delivery with a private recipient and a LinkedIn alternative.
- **Responsive 1920 → 375px**, keyboard accessible, `prefers-reduced-motion` respected (animations, parallax and 3D motion all disable).
- **SEO ready** — semantic HTML, meta description, Open Graph/Twitter card, JSON-LD `Person` schema, favicon.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Desktop](docs/screenshot-hero-desktop.png) | ![Mobile](docs/screenshot-hero-mobile.png) |

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript (strict), Vite 8 |
| Styling | Tailwind CSS 4 (CSS-first `@theme` design tokens) |
| 3D | Three.js + @react-three/fiber + @react-three/drei |
| Animation | Framer Motion (+ CSS keyframes) |
| Icons | Lucide React (brand glyphs inlined from simple-icons, CC0) |
| Forms | EmailJS (optional), dynamic-imported so it never bloats the bundle |
| Tooling | `tsc -b` type-checking, ESLint-free minimal config, `npm run build` = type-check + bundle |

## Getting started

```bash
# 1. Install dependencies (Node 20+)
npm install

# 2. Start the dev server
npm run dev            # → http://localhost:5173

# 3. Type-check + production build
npm run typecheck
npm run build          # → dist/
npm run preview        # serve dist/ locally
```

Optional environment variables are documented in [`.env.example`](.env.example) — copy it to `.env.local` if you want to wire up the contact form. **`.env` files are gitignored and must never be committed.**

## Project structure

```
portfolio/
├── index.html                  # SEO meta, JSON-LD, Google Fonts, OG image
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── og-cover.png        # 1200×630 social card (generated)
│   │   ├── logos/              # 8 skill logos (simple-icons CC0 + 2 custom SVGs)
│   │   └── projects/           # project visuals (generated)
│   └── resume/Senthur-Murugan-Resume.pdf   # the real, supplied resume
├── scripts/                    # asset generators (Python + Pillow/NumPy)
│   ├── generate-mri-visual.py
│   ├── generate-og-cover.py
│   ├── generate-pdfworld-visual.py
│   └── resume.txt              # plain-text source (optional resume re-build)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx  Hero.tsx  About.tsx  Skills.tsx
│   │   ├── Projects.tsx  Research.tsx  Contact.tsx  Footer.tsx
│   │   ├── DeveloperScene.tsx  DeveloperCharacter.tsx  HolographicBrain.tsx
│   │   ├── OrbitalRings.tsx  Platform.tsx  FloatingLaptop.tsx  Background3D.tsx
│   │   └── Reveal.tsx  SectionHeading.tsx  GlowButton.tsx  Toaster.tsx …
│   ├── data/                   # ← ALL editable content lives here
│   │   ├── site.ts             # name, tagline, nav, EmailJS keys, resume
│   │   ├── projects.ts         # featured project(s), tags, url/repo (null = toast)
│   │   ├── skills.ts           # 8 skill cards + brand colours
│   │   ├── research.ts         # academic work and project status
│   │   └── socialLinks.ts      # GitHub/LinkedIn/YouTube (url: null = toast)
│   ├── hooks/                  # useActiveSection, useTilt
│   ├── utils/                  # cn, toast, spriteTexture
│   └── index.css               # @theme tokens, glass/neon utilities, reduced-motion
└── docs/                       # screenshots used by this README
```

## Configuration — what to edit

Everything personal is data-driven. You should never need to touch a component.

| I want to… | Edit |
| --- | --- |
| Change my name / tagline / location | `src/data/site.ts` → `siteConfig` |
| Swap the resume file | replace `public/resume/Senthur-Murugan-Resume.pdf` |
| Add / edit projects (title, tags, image, links) | `src/data/projects.ts` — set `url`/`repo` to enable the buttons |
| Reorder or restyle the 8 skill cards | `src/data/skills.ts` (`accent` drives the neon hover colour) |
| Edit academic work | `src/data/research.ts` |
| Enable social profile buttons | `src/data/socialLinks.ts` → replace `url: null` |
| Change the navbar items | `src/data/site.ts` → `nav` (add the matching `<section id>` too) |
| Tweak colours / fonts / glow | `src/index.css` → `@theme` block |
| Update the SEO description / OG image | `index.html` (meta tags) + `public/images/og-cover.png` |

> **Rule of thumb:** no email address, social URL, project link, metric or publication is invented anywhere in this repo. Unconfigured values are `null`/empty and the UI says so plainly.

## Contact form setup

Production builds use the public EmailJS identifiers in `src/data/site.ts`. Development defaults to LinkedIn. Any environment override replaces the whole set, so incomplete settings also fall back to LinkedIn.

1. Connect an email service at [EmailJS](https://www.emailjs.com/) and create a template.
2. In **To Email**, enter the destination address directly in the EmailJS dashboard. Do not use a template variable for the recipient. Set **Reply To** to `{{from_email}}`. Use `{{from_name}}`, `{{subject}}` and `{{message}}` for the content.
3. Restrict allowed origins to your site in EmailJS. Never put private keys or the destination address in browser code or Vite variables.
4. To override the production defaults in Vercel, add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`, then redeploy. For local testing, use an ignored `.env.local` based on `.env.example`.
5. Verify delivery in the receiving inbox. Replies can reveal the sending address, so use an alias if needed.

## Regenerating the generated assets

All artwork is original and procedurally generated — re-run these if you want to tweak them:

```bash
python3 scripts/generate-mri-visual.py       # → public/images/projects/brain-tumor-segmentation.jpg
python3 scripts/generate-pdfworld-visual.py  # → public/images/projects/pdfworld.jpg
python3 scripts/generate-og-cover.py         # → public/images/og-cover.png

# Resume: the served PDF is the real supplied resume
# (public/resume/Senthur-Murugan-Resume.pdf). To rebuild a plain-text version instead:
cupsfilter -m application/pdf scripts/resume.txt > public/resume/Senthur-Murugan-Resume.pdf
```

Requires Python 3 with `pillow` and `numpy` (both preinstalled on macOS).

## Deployment (Vercel)

**This repo is deployed and verified:**

| | |
| --- | --- |
| Production URL | https://ai-enthusiast-portfolio-ten.vercel.app |
| Project | `senthur-murugan-s-projects/ai-enthusiast-portfolio` |
| GitHub repo | https://github.com/senthurmurugan06/senthurmuruganai |

> Note: the shorter `ai-enthusiast-portfolio.vercel.app` alias is claimed by an unrelated account on Vercel, so the canonical/OG URLs in `index.html` point at the `-ten` production URL above. If you rename the project, update `index.html` and `src/data/projects.ts` to match.

### Option A — Git integration (recommended)

1. Push this repository to GitHub (see below).
2. In [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Vercel auto-detects **Vite**: Framework `Vite`, Build Command `npm run build`, Output Directory `dist`. No changes needed.
4. Add any `VITE_*` environment variables under **Settings → Environment Variables** → **Deploy**.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel                 # first run: link the project (accept the defaults)
vercel --prod          # deploy to production
```

### Pushing to GitHub (first time)

```bash
git init
git add .
git commit -m "feat: futuristic 3D AI enthusiast portfolio"
git branch -M main
git remote add origin https://github.com/<you>/ai-enthusiast-portfolio.git
git push -u origin main
```

> Never commit `.env`, `.env.local` or any secrets — they are already covered by `.gitignore`.

## Day-to-day maintenance workflow

1. Edit content in `src/data/*.ts` (not components).
2. `npm run typecheck && npm run build` — both must pass.
3. `npm run dev` and check the section you changed at 1440px **and** 375px.
4. Commit with a meaningful message, push to `main`.
5. Deploy: `vercel deploy --prod --yes` (≈30–60s). Or connect the GitHub repo in Vercel for auto-deploys on push. Check `vercel logs` if it fails.
6. When screenshots change materially, refresh `docs/*.png` and this README updates itself visually.

## Troubleshooting & Vercel logs

| Symptom | Fix |
| --- | --- |
| Build fails on `tsc` | Run `npm run typecheck` locally and fix the reported line — Vercel runs the same command. |
| Blank page after deploy | Open the deployment → **Logs** → check for a runtime error; confirm `dist/` is the output directory. |
| 404 on the resume or images | Verify the file exists under `public/` (paths are root-absolute, e.g. `/resume/…`). |
| Contact form says "not connected" | Add the `VITE_EMAILJS_*` variables **and redeploy** — env vars are baked in at build time. |
| 3D scene not appearing | Check the browser console; WebGL may be disabled. The rest of the page still works. |
| Fonts look wrong | The site loads Space Grotesk and JetBrains Mono from Google Fonts; a blocked CDN falls back to system fonts. |

CLI equivalents:

```bash
vercel logs <deployment-url>   # tail a deployment's logs
vercel ls                     # list recent deployments
```

## Accessibility & performance notes

- Semantic landmarks (`header`/`nav`/`main`/`section`/`footer`), skip-to-content link, `aria-current` scroll-spy, `aria-expanded` menu toggle, labelled form fields with `aria-invalid`/`aria-describedby` errors.
- `prefers-reduced-motion: reduce` disables scroll-reveal transforms, parallax, floating animations and blinking cursors.
- 3D canvases pause via `IntersectionObserver` when off-screen; canvases are `alpha` and layered over CSS gradients so the page still reads if WebGL fails.
- Fonts are preconnected; images use `loading="lazy"` + `decoding="async"`.

## Licensing notes

- **Skill logos** — Python, TensorFlow, PyTorch, C++, React and Next.js marks come from [simple-icons](https://simpleicons.org) (CC0). SQL and Data Science use custom-drawn SVGs in `public/images/logos/`.
- **Brand glyphs in buttons** (GitHub, LinkedIn, YouTube, X) are inlined simple-icons paths — `lucide-react` ships no brand icons.
- **All other imagery** (MRI visual, OG card, 3D scene) is procedurally generated by the scripts in `scripts/` — original work, no third-party assets.
- Replace brand marks with your own if you need trademark-sensitive usage.

---

Built with React · TypeScript · Three.js · Tailwind CSS · Framer Motion
