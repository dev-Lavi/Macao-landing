<div align="center">

<img src="public/assets/logo-owl.svg" alt="Macao, the MacaoAI owl mascot" width="96" height="96" />

# MacaoAI — Landing Page

**Speak a new language before you land.**

The marketing site for **MacaoAI**, a voice-first AI language tutor for Android.
Macao the owl talks with you in 20 languages, corrects you gently, and sends you on
travel missions — this page exists to explain that in about ninety seconds.

[![Next.js](https://img.shields.io/badge/Next.js-15.5-000000?logo=nextdotjs&logoColor=white)](#tech-stack)
[![React](https://img.shields.io/badge/React-19.1-149ECA?logo=react&logoColor=white)](#tech-stack)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](#tech-stack)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?logo=tailwindcss&logoColor=white)](#tech-stack)

<sub>No backend · no analytics · no cookies — just the page.</sub>

<img src="public/assets/og-image.png" alt="MacaoAI social preview: Macao the owl with speech bubbles, tagline and app preview" width="760" />

</div>

---

## What this repository is

This is the **front-end marketing site only**. The Android application —
Kotlin, Compose, Gemini-backed conversations, the whole product — lives in
[**dev-Lavi/Macao-Ai**](https://github.com/dev-Lavi/Macao-Ai).

| | |
|---|---|
| **Audience** | Travel-ready adults who freeze when it is time to actually speak |
| **Goal** | One job: get a curious visitor to install the app |
| **Build** | Static content in the App Router; no API routes, no data fetching |
| **Docs** | [`DESIGN_AND_PRODUCT_DOCS.md`](DESIGN_AND_PRODUCT_DOCS.md) — design tokens, copy deck and the reasoning behind every section |

## Page anatomy

The page follows a *problem → promise → proof → action* arc. Each row is one component
composed in [`app/page.tsx`](app/page.tsx).

| # | Section | Component | What it does |
|---|---|---|---|
| 1 | Header | `site-header` | Brand, anchor navigation, download CTA |
| 2 | Hero | `hero` | "Speak a new language before you land." + trust line |
| 3 | Language strip | `language-marquee` | 20 native language names, scrolling |
| 4 | Product preview | `preview-section` | Coded phone mockup of a live AI Talk conversation |
| 5 | Problem | `problem-section` | Tapping is not talking; scripted dialogues repeat |
| 6 | Features | `features` | Six mechanics, from voice tutor to leaderboards |
| 7 | How it works | `how-it-works` | Three steps to a first conversation |
| 8 | Missions | `missions` | Real-world roleplay: airport, ryokan, pharmacy |
| 9 | Analytics | `analytics-section` | CEFR level, four-axis fluency, streak heatmap |
| 10 | Languages | `languages` | Full 20-language grid, RTL and romanization notes |
| 11 | Final CTA | `final-cta` | Download for Android + reassurances |
| 12 | Footer | `site-footer` | Logo, nav, copyright |

## Tech stack

- **[Next.js 15](https://nextjs.org/)** (App Router, React Server Components) with React 19
- **TypeScript** in `strict` mode — `npm run typecheck` is the gate
- **Tailwind CSS 3.4** with a project-owned token layer in [`tailwind.config.ts`](tailwind.config.ts)
- **Hand-authored SVG** illustrations and generated PNG mascots — no stock imagery, no icon package
- Fonts served from Google Fonts (Inter) and Fontshare (Clash Grotesk), preconnected in `app/layout.tsx`

## Getting started

Requires **Node.js 18.18+** (Next.js 15 minimum) and, ideally, [Bun](https://bun.sh) — the lockfile is `bun.lock`.

```bash
bun install        # or: npm install
bun run dev        # http://localhost:3000
```

Production build:

```bash
bun run build
bun run start
```

| Script | Purpose |
|---|---|
| `dev` | Next dev server with hot reload |
| `build` | Production build into `.next/` |
| `start` | Serve the production build |
| `typecheck` | `tsc --noEmit` over the app and components |

## Project structure

```
.
├── app/
│   ├── layout.tsx            # fonts, metadata, skip link, theme colour
│   ├── page.tsx              # section composition — start here
│   └── globals.css           # Tailwind layers + base typography
├── components/
│   ├── site-header.tsx       ├── features.tsx
│   ├── hero.tsx              ├── how-it-works.tsx
│   ├── language-marquee.tsx  ├── missions.tsx
│   ├── preview-section.tsx   ├── analytics-section.tsx
│   ├── phone-mockup.tsx      ├── languages.tsx
│   ├── problem-section.tsx   ├── final-cta.tsx
│   ├── site-footer.tsx       ├── icons.tsx
│   └── reveal.tsx            # scroll-reveal wrapper, respects reduced motion
├── public/assets/            # owl art, SVG decorations, og-image, favicon
├── scripts/generate-assets.py# regenerates the PNG mascots from the SVG sources
├── tailwind.config.ts        # colours, type scale, radii, shadows, keyframes
├── DESIGN_AND_PRODUCT_DOCS.md
└── next.config.mjs
```

## Design system

The palette is warm paper rather than tech blue — deliberately calm, because the product
sells "no stage fright".

| Token | Value | Use |
|---|---|---|
| `bg` | `#F7F4F2` | Page background |
| `cream` / `sand` | `#F5F0E8` / `#EFE7DD` | Alternating section bands |
| `espresso` | `#2E1B13` | Primary text |
| `brown` | `#5C3D2E` | Secondary text, borders, quiet UI |
| `orange` | `#E8572A` | Primary CTA and accents |
| `gold` | `#FFBF00` | Streaks, stars, achievement moments |

Typography: **Clash Grotesk** for display headlines, **Inter** for body copy. Both are
declared once in `tailwind.config.ts` as `font-display` and `font-sans`; the type ramp
(`display-xl` → `caption`) uses `clamp()` so headings scale without breakpoint hops.

Full rationale, copy deck and section-by-section spec: [`DESIGN_AND_PRODUCT_DOCS.md`](DESIGN_AND_PRODUCT_DOCS.md).

## Configuration before going live

| What | Where | Note |
|---|---|---|
| Canonical URL | `siteUrl` in `app/layout.tsx` | Used for `metadataBase` and Open Graph URLs. Currently `https://macaoai.app` — set it to the real domain before deploying. |
| Download link | `APP_DOWNLOAD_URL` in `components/final-cta.tsx` | Points at the shared Drive build folder until the Play Store listing exists. Swap one constant when it ships. |
| Social preview | `public/assets/og-image.png` | 1392×752, referenced with dimensions in the metadata for stable unfurls. |

## Deployment

The site has no server-side dependencies, so any Node host works — Vercel, Cloudflare
Pages via a Next adapter, or a plain box running `bun run build && bun run start`.

There is intentionally **no** `output: "export"` in `next.config.mjs`: the App Router
metadata and font setup are simpler to keep on a Node runtime. Add it only if you need
purely static hosting, then verify the font `<link>` tags in `app/layout.tsx` still
render in the exported HTML.

## Contributing

- Keep copy changes in sync with `DESIGN_AND_PRODUCT_DOCS.md` — it is the source of truth.
- Use the existing tokens and component primitives; a new hex value in a component is a bug.
- Every image needs real `alt` text; decorative SVGs get `alt=""` and `aria-hidden`.
- Respect `prefers-reduced-motion` — `reveal.tsx` and the marquee already do.
- Before opening a PR: `bun run typecheck && bun run build`.

---

<div align="center">
<sub>Built for learners who would rather speak. © 2026 MacaoAI</sub>
</div>
