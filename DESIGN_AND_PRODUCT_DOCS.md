# MacaoAI — Design & Product Documentation

> Source of truth for the MacaoAI marketing site. Everything below was extracted from the
> existing Android application ([dev-Lavi/Macao-Ai](https://github.com/dev-Lavi/Macao-Ai)) — its README, `theme/Color.kt`, `theme/Type.kt`,
> `onboarding/OnboardingScreen.kt`, `auth/AuthComponents.kt`, and the Compose screen layer
> (`HomeScreen`, `ConversationScreen`, `SituationMissionScreen`, `AnalyticsScreen`,
> `LeaderboardScreen`, `ProfileScreen`) — then translated to web primitives.
>
> **Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · hand-authored SVG + generated PNG assets.

---

## 1. Product Overview

### 1.1 What MacaoAI is

MacaoAI is a **voice-first, AI-powered language-learning Android app**. Instead of tapping
multiple-choice answers, learners **speak** — with an infinite AI tutor ("Macao the Owl"),
inside real-world travel missions, and through pronunciation drills on a gamified learning
map. Progress is measured by CEFR level and a four-axis fluency score, not just XP.

Tagline candidates used across the app: *"Speak fluently without the stage fright."*

### 1.2 Target audience

| Segment | Need | What MacaoAI gives them |
|---|---|---|
| **Travel-ready adults (22–40)** | Survive a trip abroad — airport, hotel, pharmacy | 5-step situation missions localized to real places (Haneda, Ryokan Sakura, Matsumoto Kiyoshi) |
| **Speaking-anxious learners** | Practice without embarrassment | Judgment-free, infinitely patient AI voice partner that corrects gently |
| **Habit-driven learners** | Stay consistent | Streaks, freezes, daily XP, heatmap, global leaderboard |
| **Self-assessors** | Know if they are actually improving | CEFR A1–C2 dashboard, fluency score, error rate, pronunciation accuracy |
| **Polyglot explorers** | Many languages, one app | 20 languages with native script + romanization support |
| **Exam / career learners** | Structured progression | 15-topic curriculum, level unlock rules, certifications & medals |

### 1.3 Problem → solution mapping

| Problem | MacaoAI solution |
|---|---|
| Language apps reward tapping, not talking | Voice-first loop: ASR listens, scores pronunciation, TTS replies natively |
| Scripted dialogues run out and repeat | Gemini-backed infinite conversation with anti-repetition memory across 15 topics |
| Practice is abstract and classroom-flavored | Situation Missions simulate airport / hotel / pharmacy with scene audio and cultural tips |
| Correction feels punishing | Gentle contextual corrections, retry support, "slow mode" 0.75× playback |
| Progress is a meaningless XP counter | CEFR proficiency + 4-axis fluency (accuracy, speaking, vocabulary, consistency) |
| Conversations are lost when the app closes | Cloud + local checkpoints resume mid-conversation, turn by turn |
| Learners quit in week one | Streaks, freezes, milestones, leaderboards, weekly momentum chart |

### 1.4 Core feature set (for marketing copy)

1. **AI Talk with Macao the Owl** — infinite, non-repeating voice conversation; live partial transcripts; pronunciation score 0–100; gentle corrections; resumable checkpoints.
2. **Situation Missions** — 5-step real-world roleplay: listen to the scene, learn signage, verify documents, speak the challenge, earn XP + cultural tip.
3. **Gamified Learning Path** — winding island map with completed / current / locked stages, stars, chests, boss levels.
4. **Streaks & Fluency Analytics** — current & longest streak, yearly active days, freezes, heatmap, weekly bars.
5. **Global Leaderboards** — today / week / all-time, top-3 podium, rank movement deltas.
6. **CEFR Proficiency & Achievements** — A1–C2 tracking, medals, certifications, strongest topics, XP history.
7. **20 languages** — English, Spanish, Japanese, French, German, Italian, Portuguese, Hindi, Korean, Chinese, Arabic (RTL), Russian, Turkish, Dutch, Vietnamese, Indonesian, Polish, Swedish, Greek, Thai.

### 1.5 Positioning statement

> **For adults who freeze when it's time to actually speak, MacaoAI is the voice-first language
> tutor that turns real conversations into muscle memory — on a calm, judgment-free path from
> A1 to fluent.**

### 1.6 Landing page narrative & copy deck

The page follows a *problem → promise → proof → action* arc. Each section is a component.

| # | Section | Purpose | Headline / copy |
|---|---|---|---|
| 1 | **Header** | Brand + wayfinding | `MacaoAi` · Features · How it works · Languages · Download |
| 2 | **Hero** | Promise + product | Eyebrow: *Voice-first language learning*<br>**"Speak a new language before you land."**<br>Sub: *Chat with Macao, your AI owl tutor, in 20 languages. Real conversations, gentle corrections, and travel missions that prepare you for the moment it matters.*<br>Primary CTA: **Start speaking free** · Secondary: **See how it works**<br>Trust line: *Free to start · No credit card · Android 7.0+* |
| 3 | **Product preview** | Show the app | Coded phone mockup: live AI Talk conversation, pronunciation score, streak chip |
| 4 | **Languages strip** | Immediate breadth | *20 languages. One calm habit.* (marquee of native names) |
| 5 | **Problem** | Agitate the status quo | **"You don't need more flashcards. You need to talk."** Three pain cards: tapping ≠ talking, scripted dialogues repeat, correction feels like judgment. |
| 6 | **Features** | Solution mechanics | **"Built for the first sentence out loud."** 6 cards: AI voice tutor, real-world missions, pronunciation scoring, learning map, fluency analytics, leaderboards. |
| 7 | **How it works** | Reduce friction | **"Three steps to your first conversation."** 1 Pick a language & level · 2 Talk to Macao · 3 Take it into the real world. |
| 8 | **Missions showcase** | Differentiator | **"Order coffee in Tokyo. Check into a ryokan. Ask for what you need."** Mission card with 5-step rail and a real phrase (`コーヒーをお願いします`). |
| 9 | **Analytics / proof of progress** | Rational credibility | **"Fluency you can actually see."** CEFR card + 4-axis bars + streak heatmap (mocked UI, labeled as product preview). |
| 10 | **Languages grid** | Consideration | All 20 with native script; note on RTL & romanization. |
| 11 | **Final CTA** | Convert | **"Your first conversation starts tonight."** Download for Android + reassurance line. |
| 12 | **Footer** | Closure | Logo, nav, "Made for learners who'd rather speak", © 2026 MacaoAI. |

**Voice & tone:** warm, encouraging, concrete. Short sentences. Second person. No hype
superlatives ("revolutionary", "#1"), no invented testimonials, user counts, or ratings —
this build predates any published metrics. Numbers used on the page must be verifiable from
the product: 20 languages, 15 conversation topics, 5-step missions, 3 missions, 4 fluency axes,
CEFR A1–C2.

---

## 2. Design Tokens

The app's visual identity is **"Mindful Brown"**: a warm, paper-like canvas, earthy brown
type, one hot orange for action, gold for reward, purple for the active path, and a small
sky-blue spark from the mascot's bow tie.

### 2.1 Color palette

Extracted verbatim from `theme/Color.kt`, `SplashScreen.kt`, `OnboardingScreen.kt`, and the
owl vector drawables.

#### Core surfaces

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `bg` / AppBackground | `#F7F4F2` | 247 244 242 | Page canvas |
| `cream` (app splash) | `#F5F0E8` | 245 240 232 | Alternate warm section band |
| `surface` | `#FFFFFF` | 255 255 255 | Cards, nav bar, mockups |
| `sand` | `#EFE7DD` | 239 231 221 | Inset panels, table stripes |
| `line` | `#E6DCD2` | 230 220 210 | Hairline borders (≈ brown 12%) |
| `brown-10` | `#5C3D2E` @ 10% → `#EEE9E6` on bg | — | Pill backgrounds, dividers |

#### Brand & text

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `brown` / MindfulBrown | `#5C3D2E` | 92 61 46 | Headlines, primary buttons, active states |
| `brown-80` | `#5C3D2E` @ 80% → `#7E6455` | — | Body copy / primary text |
| `brown-60` | `#5C3D2E` @ 60% → `#9D887B` | — | Secondary text, labels |
| `brown-40` | `#5C3D2E` @ 40% → `#BDADA3` | — | Hints, placeholders, disabled |
| `brown-700` | `#43291F` | 67 41 31 | Hover on brown buttons |
| `espresso` | `#2E1B13` | 46 27 19 | Maximum-contrast text on cream |

#### Accents

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `orange` / OrangeAccent | `#E8572A` | 232 87 42 | Primary CTA, recording indicator, highlights |
| `orange-soft` | `#FDEAE3` | 253 234 227 | Orange tint chips / icon wells |
| `gold` / GoldAccent | `#FFBF00` | 255 191 0 | XP, stars, checkpoints, crowns |
| `gold-soft` | `#FFF3D1` | 255 243 209 | Gold tint backgrounds |
| `purple` / PurpleLevel | `#9B59B6` | 155 89 182 | Active learning node |
| `purple-deep` / PurpleLevelDark | `#6C3483` | 108 52 131 | Gradient end of active node |
| `sky` (wordmark "i", bow tie) | `#2E86DE` | 46 134 222 | Small brand spark, links, audio accents |
| `sky-soft` | `#E7F2FD` | 231 242 253 | Sky tint wells |
| `success` | `#38A169` | 56 161 105 | Correct answers, streak-on |
| `danger` | `#E53E3E` | 229 62 62 | Errors, destructive |

#### Mascot illustration palette (owl vectors)

| Hex | Role |
|---|---|
| `#B37F60` | Body brown |
| `#F1E1BE` | Warm cream face disc / belly |
| `#9D6133` | Face-ring shadow brown |
| `#76421C` | Eye mask / deep brown |
| `#7E4C28` | Tufts |
| `#F69C1F` / `#FFA500` | Beak & feet orange |
| `#E25452` / `#711F15` | Tongue / inner mouth |
| `#BDA193` | Logo tile backdrop |

**Gradient recipes**
- Active level node: `linear-gradient(160deg,#9B59B6,#6C3483)`
- Primary CTA / warm glow: `linear-gradient(135deg,#E8572A,#FF7B42)`
- Gold reward: `linear-gradient(135deg,#FFD75E,#FFBF00)`
- Hero atmosphere: radial `#EFE4D8` → `#F7F4F2`
- Avatar / stats bars: orange `#FF7B42→#FFA949`, sky `#38B6FF→#4E9FDF`, green `#48BB78→#38A169`, red `#F56565→#E53E3E`

**Contrast notes (WCAG)**
- `#5C3D2E` on `#F7F4F2` = 8.6:1 → AA/AAA body & headings.
- White on `#5C3D2E` = 9.1:1; white on `#E8572A` = 4.0:1 → use ≥18px semibold for orange CTAs, or brown text on orange-tinted chips.
- `#9D887B` on cream = 3.1:1 → use only for non-essential micro-labels. All body and card copy uses `#7E6455` (5.1:1), and link/button text is never lighter than that.
- Never place `#FFBF00` text on cream; gold is a fill/shape color only.

### 2.2 Typography

| Role | Family | Weights | Source |
|---|---|---|---|
| Display / headings / numerics | **Clash Grotesk** | 500, 600, 700 | Fontshare (`api.fontshare.com`) |
| UI / body / buttons / labels | **Inter** | 400, 500, 600, 700 | Google Fonts |

Both families already ship in-app (`ClashGroteskFontFamily` + `Inter` via Google Fonts provider).
Fallback stacks: `"Clash Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif` and
`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`.

**App-native sizes (sp) mapped to web**

| App style (observed) | sp | Web token | Size / line-height | Weight | Family |
|---|---|---|---|---|---|
| Splash wordmark | 42 | `display-xl` | 48px / 1.02 (56px desktop) | 700 | Clash |
| Onboarding hero title | 30 | `display-lg` | 36px / 1.1 (56px desktop) | 700 | Clash |
| Screen title | 24–26 | `display-md` | 28px / 1.15 (40px desktop) | 700 | Clash |
| Section/card title | 20–22 | `title` | 20px / 1.3 | 600 | Clash |
| Button label | 15–16 | `button` | 16px / 1 | 600 | Inter |
| Body | 14–16 | `body` | 16px / 1.7 | 400 | Inter |
| Secondary body | 13–14 | `body-sm` | 15px / 1.65 | 400 | Inter |
| Label / eyebrow | 11–12, +0.5 ls, uppercase | `label` | 12px / 1, tracking .14em | 600 | Inter |
| Caption / hint | 11–12 | `caption` | 12px / 1.4 | 400–500 | Inter |

Rules: headings use `text-balance`, display line-height ≤ 1.15, letter-spacing `-0.02em` above
28px. Body max width 65ch. Numerals in stats use Clash Grotesk 700 with `font-variant-numeric: tabular-nums`.

### 2.3 Spacing

4dp base grid. Observed screen padding: 20–28dp horizontal, 16–32dp vertical.

| Token | px | Typical use |
|---|---|---|
| `space-1` | 4 | Icon gap, chip inset |
| `space-2` | 8 | Tight stacks, badge padding |
| `space-3` | 12 | Card inner gaps, list rows |
| `space-4` | 16 | Default gap, mobile page gutter (20) |
| `space-5` | 20 | Page gutter (mobile) |
| `space-6` | 24 | Card padding, grid gap |
| `space-7` | 28 | Feature card padding |
| `space-8` | 32 | Section inner rhythm |
| `space-10` | 40 | Block separation |
| `space-12` | 48 | Hero spacing |
| `space-16` | 64 | Mobile section padding |
| `space-24` | 96/120 | Desktop section padding |

Container: `max-width: 1200px`, side padding 20px (mobile) → 32px (tablet) → 48px (desktop).

### 2.4 Radii

The app is generously rounded — pills for nav, 20–28dp cards, 32dp hero panels.

| Token | Value | Use |
|---|---|---|
| `rounded-xs` | 6px | Tiny tags, bar caps |
| `rounded-sm` | 10px | Inner icon wells |
| `rounded-md` | 12px | Inputs, small chips, keycaps |
| `rounded-lg` | 16px | List cards, image thumbs |
| `rounded-xl` | 20px | Standard cards, mockup tiles |
| `rounded-2xl` | 24px | Feature cards, phone frame |
| `rounded-3xl` | 28px | Primary buttons, large panels |
| `rounded-4xl` | 32px | Hero panel, mission stage |
| `rounded-5xl` | 40px | Floating nav pill |
| `rounded-full` | 9999px | Dots, avatars, badges |

### 2.5 Shadows

Brown-tinted, low-opacity, soft — never gray. Compose uses 4/6/8dp elevation with
`spotColor = OrangeAccent @ 0.1–0.4`.

| Token | Value |
|---|---|
| `shadow-xs` | `0 1px 2px rgba(92,61,46,.06)` |
| `shadow-sm` | `0 2px 6px rgba(92,61,46,.07)` |
| `shadow-md` | `0 6px 18px rgba(92,61,46,.08)` |
| `shadow-lg` | `0 14px 34px rgba(92,61,46,.10)` |
| `shadow-xl` | `0 28px 70px rgba(92,61,46,.14)` |
| `shadow-cta` | `0 10px 24px rgba(232,87,42,.28)` |
| `shadow-gold` | `0 8px 20px rgba(255,191,0,.35)` |

Borders: `1.5px solid #E6DCD2` (app uses `MindfulBrown10` at 1.5dp). Hover: border shifts to
`rgba(92,61,46,.22)`.

### 2.6 Motion

- App tween: **300ms**, ease-out for pager indicators; micro press scale 0.97.
- Web: `cubic-bezier(.22,1,.36,1)` 220ms for hovers, 600ms for entrances.
- Scroll reveal: translateY 14px + opacity, staggered 60–90ms, once.
- Loops: floating mascot (±8px / 6s), waveform bars (scaleY, 1.2s), marquee (40s linear).
- Always respect `prefers-reduced-motion: reduce` (transforms/loops off, content visible).

### 2.7 UI patterns observed in the app

1. **Floating pill bottom nav** (40dp radius, white, shadow) — mirrored as the rounded sticky header pill, with a disclosure sheet on mobile.
2. **Warm card on cream** — white card, 20–24px radius, 1.5px hairline border, soft brown shadow.
3. **Orange circle CTA / mic** — filled circle + concentric glow rings for recording.
4. **Pill chips** — brown-10 background, brown-60 text, full radius (timeframe filters).
5. **Segmented progress / gradient bars** — 10px tall, rounded, gradient fill on `sand` track.
6. **Stat blocks** — big Clash numeral + 12px uppercase label + muted delta.
7. **Podium ranks** — gold/silver/bronze pedestals; reuse as "milestone" flourish only.
8. **Decorative cut-off circles** in corners — the app's signature background motif; carry into hero and CTA as oversized brown/orange circles at 6–12% opacity.
9. **Mascot as emotional feedback** — owl appears at hero, mission, and CTA; never as a generic sticker.
10. **Speech bubbles** — asymmetric radii (20px with a 0px corner on the speaker side).

---

## 3. Tailwind CSS Configuration Guidelines

Implementation uses **Tailwind CSS v3** with tokens declared in `tailwind.config.ts`; colors are
also exposed as CSS custom properties in `app/globals.css` so non-Tailwind CSS (gradients,
SVG fills) can reference them.

```ts
// tailwind.config.ts (excerpt — the shipped file is the source of truth)
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F7F4F2", cream: "#F5F0E8", surface: "#FFFFFF",
        sand: "#EFE7DD", line: "#E6DCD2", espresso: "#2E1B13",
        brown: { DEFAULT: "#5C3D2E", 80: "#7E6455", 60: "#9D887B", 40: "#BDADA3", 700: "#43291F" },
        orange: { DEFAULT: "#E8572A", soft: "#FDEAE3", 600: "#D14A20" },
        gold: { DEFAULT: "#FFBF00", soft: "#FFF3D1", 600: "#E5AC00" },
        purple: { DEFAULT: "#9B59B6", deep: "#6C3483", soft: "#F3E8F8" },
        sky: { DEFAULT: "#2E86DE", soft: "#E7F2FD" },
        success: "#38A169", danger: "#E53E3E",
      },
      fontFamily: {
        display: ['"Clash Grotesk"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        label: ["0.75rem", { lineHeight: "1", letterSpacing: "0.14em" }],
        caption: ["0.75rem", { lineHeight: "1.4" }],
        "body-sm": ["0.9375rem", { lineHeight: "1.65" }],
        body: ["1rem", { lineHeight: "1.7" }],
        title: ["1.25rem", { lineHeight: "1.3" }],
        "display-md": ["clamp(1.75rem,3vw,2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem,5vw,3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-xl": ["clamp(2.6rem,6vw,4.25rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
      },
      borderRadius: { xs: "6px", sm: "10px", md: "12px", lg: "16px", xl: "20px", "2xl": "24px",
        "3xl": "28px", "4xl": "32px", "5xl": "40px" }, // note: overrides defaults — intentional scale
      boxShadow: {
        xs: "0 1px 2px rgba(92,61,46,.06)", sm: "0 2px 6px rgba(92,61,46,.07)",
        md: "0 6px 18px rgba(92,61,46,.08)", lg: "0 14px 34px rgba(92,61,46,.10)",
        xl: "0 28px 70px rgba(92,61,46,.14)", cta: "0 10px 24px rgba(232,87,42,.28)",
        gold: "0 8px 20px rgba(255,191,0,.35)",
      },
      transitionTimingFunction: { out: "cubic-bezier(.22,1,.36,1)" },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        wave: { "0%,100%": { transform: "scaleY(.35)" }, "50%": { transform: "scaleY(1)" } },
        rise: { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        rise: "rise .6s cubic-bezier(.22,1,.36,1) both",
      },
    },
  },
}
```

**Guidelines**
- Never introduce off-palette colors; tints come from the documented alphas.
- Prefer `rounded-xl`/`rounded-2xl` for cards and `rounded-full` for pills; `rounded-3xl` only for CTAs.
- One primary orange CTA per viewport; secondary actions are brown outline or text links.
- Text over imagery always sits on a cream/brown scrim ≥ 80% opacity.
- Use `shadow-md` maximum for static cards; reserve `shadow-xl`/`shadow-cta` for floating mockups and the hero CTA.

---

## 4. Visual Asset Plan

All assets live in `public/assets/`. Vector-first: icons and decoration are hand-authored SVG
using only documented palette tokens; illustrations are PNG (transparent or cream-matched) so
they read at hero scale. The in-app UI preview is **coded in JSX**, not a screenshot, so it stays
crisp and accessible.

### 4.1 SVG assets

| File | Type | Purpose | Notes |
|---|---|---|---|
| `logo-owl.svg` | brand mark | Header, footer, favicon basis | Exact owl face + tufts from `owl_logo.xml`, palette `#B37F60 / #F1E1BE / #76421C / #F69C1F`; transparent background |
| `icon-mic.svg` | feature icon | AI Talk | 24×24, 2px round strokes, brown |
| `icon-globe.svg` | feature icon | 20 languages / RTL | — |
| `icon-map.svg` | feature icon | Learning path | winding dotted route + pin |
| `icon-trophy.svg` | feature icon | Leaderboards | gold accent allowed |
| `icon-fire.svg` | feature icon | Streaks | orange/gold gradient |
| `icon-chart.svg` | feature icon | Fluency analytics | 4 bars, orange |
| `icon-sparkle.svg` | decorative | AI / "gentle corrections" | 4-point sparkle |
| `icon-check.svg` | utility | Feature list bullets | — |
| `icon-arrow-right.svg` | utility | CTA arrows | — |
| `icon-plane.svg` | mission icon | Airport arrival | — |
| `icon-key.svg` | mission icon | Hotel check-in | — |
| `icon-pharmacy.svg` | mission icon | Pharmacy counter | cross + bottle |
| `deco-blob.svg` | decoration | Hero background | brown 8% organic blob |
| `deco-rings.svg` | decoration | Section corners | concentric rings, brown 10% |
| `deco-squiggle.svg` | decoration | Underline accent | orange squiggle |
| `deco-stars.svg` | decoration | Reward sprinkle | gold stars |
| `deco-grid.svg` | pattern | Mockup / CTA backdrop | 24px dot grid, brown 12% |
| `deco-dots-arc.svg` | decoration | Feature / stat accents | two-row dot arc, brown 55% |
| `deco-wave.svg` | divider | Section transition | cream wave |
| `app/icon.svg` | favicon | Browser tab | 32×32 rounded brown tile + owl face |

### 4.2 PNG assets

| File | Size (px) | Purpose | Art direction |
|---|---|---|---|
| `hero-owl.png` | 1200×1200 | Hero mascot | Macao the owl wearing sky-blue headphones, mid-conversation, warm cream `#F7F4F2` backdrop, flat vector shading, brown/cream/orange palette, soft glow, no text |
| `mission-owl.png` | 1024×1024 | Missions section | Owl with a small suitcase and boarding pass, airport lounge cue, same palette, no text |
| `analytics-owl.png` | 1024×1024 | Analytics section accent | Owl calmly reviewing a growth chart, cream backdrop, no text |
| `og-image.png` | 1392×752 | Social share | Warm cream field, large owl on the right, soft blobs — text kept out of the image (title comes from metadata) |

**Do not generate:** fake app screenshots with invented UI text, fake testimonials, star ratings,
customer logos, or store badges that imply an existing listing. The CTA says "Download for
Android" and points at the shared Google Drive folder (`APP_DOWNLOAD_URL` in
`components/final-cta.tsx`) because there is no Play Store listing yet; swap that constant for the
store URL once the listing is live and the helper line below the button can be removed.

### 4.3 Asset usage rules

- Illustrations sit on `bg`/`cream` only; never crop the owl's face.
- Icons inherit `currentColor` except where a signature accent is meaningful (fire = orange, trophy = gold).
- Minimum icon size 20px; stroke width scales with size (use 1.75px at 24px).
- Provide `alt=""` for purely decorative art and descriptive alt for content-bearing illustrations.
- Keep total page image weight < 1.2 MB; PNGs are served from `/public` unoptimized by the static export? — `next/image` with explicit width/height is used for illustrations.

---

## 5. Implementation Notes

### 5.1 Architecture

```
app/
  layout.tsx          # metadata, font links, skip link
  page.tsx            # section composition
  globals.css         # tokens as CSS vars, base layer, utilities
components/
  site-header.tsx     # sticky pill nav + mobile disclosure
  hero.tsx            # headline, CTAs, mascot, coded phone mockup
  phone-mockup.tsx    # AI Talk conversation UI
  language-marquee.tsx
  problem-section.tsx
  features.tsx
  how-it-works.tsx
  missions.tsx
  analytics-section.tsx
  languages.tsx
  final-cta.tsx
  site-footer.tsx
  reveal.tsx          # IntersectionObserver entrance (client)
  icons.tsx           # inline SVG icon set (currentColor)
```

### 5.2 Responsive breakpoints

| Name | Width | Layout behavior |
|---|---|---|
| base | < 640 | Single column, 20px gutter, hero stack (copy → mascot → mockup), nav collapses to menu |
| sm | ≥ 640 | 2-up feature cards, larger type |
| md | ≥ 768 | Hero 2-col begins, 3-up features |
| lg | ≥ 1024 | Full nav, 12-col grid, sticky header pill |
| xl | ≥ 1280 | Max 1200px container, generous 96–120px section padding |

### 5.3 Accessibility requirements

- Landmarks: one `<h1>`, `<header>`, `<main>`, `<footer>`, `<nav aria-label>`; sections labeled by heading ids.
- Visible focus: 2px `#5C3D2E` ring with 2px offset on all interactive elements.
- Contrast: body text `brown-80`+; never `brown-40` for copy; orange only with ≥18px semibold or as decorative fill.
- Skip-link, semantic buttons/links, `aria-expanded` + `aria-controls` on mobile nav, `aria-hidden` on decorative SVG.
- Motion: all animation disabled under `prefers-reduced-motion`.
- Mockup UI is `aria-hidden` or labelled "Product preview" so screen readers aren't read a fake conversation as content? — it is exposed as a labeled figure with concise description.
