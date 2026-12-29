# `agent.md` — Raunak Pandey Portfolio Project Guide

This document is the single source of truth for any AI coding agent or developer working on the `pRaunak` portfolio. Read this file **before** making any change, and update it **after** completing each phase.

---

## 1. Project Identity & Scope

- **Owner:** Raunak Pandey — Cloud, DevOps & Platform Engineer
- **Live URL:** `https://praunak.vercel.app/`
- **Local Path:** `/home/raunak_dev/Projects/pRaunak`
- **Stack:** React 19, TypeScript 5.8, Vite 6.2, Tailwind CSS v4, Lenis, Framer Motion (`motion`), Lucide React, Vercel Analytics, pure Web Audio API.
- **Core Goal:** Cinematic, scroll-driven portfolio inspired by continuous storybook motion (sky → clouds → paper → blueprint → night flight → ocean), keeping **100% of Raunak's real content, links, PDFs, blogs, and case studies**.

---

## 2. Strict DevOps Boundary (DO NOT TOUCH)

Raunak is a DevOps Engineer and owns all infrastructure, containerization, and CI/CD. **Never modify, delete, rename, or regenerate:**

- `Dockerfile`
- `.dockerignore`
- `nginx.conf`
- `.git/` or any Git config/hooks
- `.github/` workflows or CI/CD pipelines
- AWS / EC2 / Docker Hub configs or runbooks inside `public/docs/*_RUNBOOK.md`
- Deployment settings or secrets

Allowed scope: **application code and UI assets only** (`index.html`, `package.json` frontend deps, `src/`, `public/cursors/`, `public/signature-raunak.png`).

---

## 3. Clean Architecture & File Map

```text
pRaunak/
├── AGENTS.md                         # Points coding agents to this guide
├── index.html                        # Fonts (Bricolage Grotesque, Space Grotesk, Caveat, JetBrains Mono)
├── public/
│   ├── signature-raunak.png          # White-ink alpha mask of Raunak's uploaded signature
│   ├── raunak-cutout.png             # Transparent studio portrait cutout
│   ├── docs/                         # Project guide, resume PDF & read-only DevOps runbooks
│   ├── projects/glassbox/            # Case study screenshots
│   └── cursors/                      # paper, paper-hover, sky, sky-hover, night, night-hover, drag (.svg)
└── src/
    ├── main.tsx                      # Entry point
    ├── App.tsx                       # Lenis, scroll state, View Transitions day/night, hash router
    ├── index.css                     # Design tokens, keyframes, layout & responsive motion styles
    ├── data.ts                       # Single source of truth for resume, projects, blogs, links
    ├── types.ts                      # TypeScript interfaces
    ├── lib/
    │   ├── audio.ts                  # Web Audio ambient loop and eight UI sound effects
    │   ├── navigation.ts             # Chapter definitions, project links and case-study return positions
    │   └── viewport.ts               # Sticky scroll progress, motion preference and focus restoration
    └── components/
        ├── SignatureLoader.tsx       # Full-screen signature stroke reveal + curtain lift
        ├── SkyAtmosphere.tsx         # Shared stars, shooting meteors & fireflies layer
        ├── SkyNavbar.tsx             # Glassmorphic pill nav, morphing blob, chapter progress, toggles
        ├── MascotR.tsx               # "r" mascot + sun/moon dot (Hero -> Top-Left Dock -> Footer)
        ├── PaperPlane.tsx            # 3D-banking SVG origami plane + serpentine dotted trail
        ├── HeroScene.tsx             # Blue sky hero, breathing cloudbank, CTAs & socials
        ├── FaceRevealScene.tsx       # 3D cloud-parting portrait sandwich + pointer parallax
        ├── About.tsx                 # Word-by-word scrub, bio, subpage panels, Offerings, Paint Wipe
        ├── WorkDeck.tsx              # Sticky 3D fanned/circular project deck (drag/swipe/keys)
        ├── CircularDeck.tsx          # Shared project and blog carousel motion and controls
        ├── Projects.tsx              # Case study subpages loaded on demand
        ├── Education.tsx             # Scroll-locked horizontal flight timeline (Edu + Skills)
        ├── Blogs.tsx                 # Blog carousel and animated Markdown reader
        ├── Learning.tsx              # Microsoft Learn subpage dashboard
        ├── RoadAhead.tsx             # Road Ahead subpage view
        ├── Contact.tsx               # Copy-email toast, rolling CTAs & social chips
        └── UnderwaterFooter.tsx      # Ocean waves, bubbles, IST clock, interactive "raunak" wordmark
```

---

## 4. Naming & Cleanup Rules (Every Phase)

1. **Naming Conventions:**
   - Components: `PascalCase.tsx` (`FaceRevealScene`, `WorkDeck`, `UnderwaterFooter`)
   - Utilities: `camelCase.ts` (`src/lib/audio.ts`)
   - CSS classes: semantic BEM-style prefixes (`.rnav-*`, `.mascot-*`, `.guide__*`, `.depth__*`, `.deck__*`, `.journey__*`)
   - Scroll CSS variables: `--p`, `--come`, `--lit`, `--part`, `--say`, `--paint`, `--jp`, `--mx`, `--my`
2. **Cleanup After Every Phase:**
   - Remove unused imports, dead variables, commented-out code, and orphaned styles.
   - Verify no reference-brand names, URLs, or personal text leaked into the repo.
   - Run `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) before moving to the next phase.
3. **Accessibility:**
   - Respect `@media (prefers-reduced-motion: reduce)`.
   - Keep `aria-label`, `aria-pressed`, `aria-current`, and keyboard navigation working on all interactive elements.

---

## 5. Lifecycle Phases & Current Status

| Phase | Scope | Status |
| --- | --- | --- |
| **Phase 0** | Plan, audit existing repo, define DevOps boundary & create `agent.md` | Approved |
| **Phase 1** | Design tokens, fonts, custom SVG cursors, signature mask & Web Audio engine | Approved |
| **Phase 2** | Preloader (`SignatureLoader`), `SkyNavbar`, `SkyAtmosphere`, `MascotR`, `PaperPlane` | Approved |
| **Phase 3** | `HeroScene`, `FaceRevealScene` (3D cloud sandwich), `About` (scrub + SVG paint wipe) | Approved |
| **Phase 4** | `WorkDeck` (3D circular deck), `Education` (horizontal flight timeline), `Blogs`, `Contact`, `UnderwaterFooter` | Approved |
| **Phase 5** | `App.tsx` wiring: Lenis smooth scroll, View Transitions radial theme wipe, hash routing & subpages | Complete |
| **Phase 6** | Final cleanup audit, TypeScript check (`npm run lint`), production build (`npm run build`), update `agent.md` | Complete |

### Final pass for motion prompts 6–10

| Prompt | Verified behavior |
| --- | --- |
| **6. Portrait reveal** | Scroll stages, pointer parallax, mobile portrait card, and a static reduced-motion layout |
| **7. About and paint wipe** | Word-by-word reveal, paint progress, and keyboard focus and exact scroll restoration for the three detail panels |
| **8. Project deck** | Keyboard and pointer controls, mobile swipe, case-study links, and return to the selected card |
| **9. Education timeline** | Centered stops, paper-plane handoff, and focus on the destination card in the static layout |
| **10. Theme, audio, and footer** | Radial theme transition and fallbacks, user-initiated audio playback, looping waves, and the live IST clock |

---

## 6. Verification Checklist

- [x] `npm run lint` passes with 0 errors
- [x] `npm run build` passes cleanly
- [x] Headless Chrome checks pass for desktop, 320 px mobile, keyboard, reduced motion, subpage navigation, and Web Audio activation
- [x] Zero DevOps files modified (`Dockerfile`, `nginx.conf`, `.dockerignore`, workflows, runbooks untouched)
- [x] Zero `<canvas>`, zero WebGL, zero Lottie, zero external audio files required
- [x] Live portfolio links, resume and report contents, blog posts, and case studies preserved
- [x] `agent.md` created and updated with final architecture
