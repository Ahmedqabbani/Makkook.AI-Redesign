# Makkook.AI — Decision Intelligence Operating System (DIOS)

Enterprise web platform for **Makkook.AI**, presenting the **Decision Intelligence Operating System (DIOS)** across industrial manufacturing, supply chain, logistics, and high-scale retail operations.

---

## 1. Product Positioning & CPO Strategy

Makkook.AI is built around a clear product thesis: industrial and enterprise operations do not fail from a lack of BI dashboards or text summaries—they leak margin because interdependent decisions (what to produce, what to hold, and how to route) are still made in silos and spreadsheets.

- **Category Ownership**: Positions DIOS as an operational **Decision Intelligence Operating System** rather than a generic LLM wrapper or reporting tool.
- **Mathematical Core**: Translates operations research (MILP, CP-SAT, and custom metaheuristics—anchored by 60+ peer-reviewed papers) into real-time schedules and dispatch decisions.
- **Zero Rip-and-Replace**: Sits cleanly above existing **ERP** (SAP, Oracle, Microsoft Dynamics, Odoo), **MES**, **WMS**, **CRM**, and **SCADA** layers via bidirectional connectors.
- **Human-in-Command Governance**: Enables plant managers and operations planners to configure hard business guardrails (OTIF floors, changeover windows, shift limits, safety stock) without data-science teams.
- **Flexible Perimeter Deployment**: Supports **Cloud**, **Hybrid VPC**, and containerized **On-Premise OT** environments to satisfy industrial security compliance.

---

## 2. Information Architecture (IA)

### Primary Navigation & Routing
The SPA uses History API client routing (`src/utils/navigationAndForms.ts`) paired with clean semantic URLs and smooth in-page anchor resolution (`#conversion-band`, `#faq`):

| Route | View / Purpose | Core Audience |
| --- | --- | --- |
| `/` | Flagship narrative landing page (`01`–`07` numbered sections) | C-Suite, VPs of Operations, Plant & Supply Chain Leaders |
| `/dios` | Platform deep-dive: 5-step execution loop, 4-stage synchronized chain, speed/ROI pillars, OT security & connectors, 4-week pilot roadmap | Operations Architects, CIO / OT Security, Plant Directors |
| `/suites` & `/suites/:slug` | Overview comparison + dedicated views for **Manufacturing**, **Supply Chain**, **Logistics**, and **Retail** | Domain Functional Heads |
| `/cases` & `/cases/:slug` | Domain-filtered case library (`All`, `Manufacturing`, `Supply Chain`, `Logistics`, `Retail`) + detailed ROI case pages (8 studies) | Procurement, Finance, Operations Evaluators |
| `/resources` | Category-filtered insights & press releases (`All`, `Articles`, `Partnerships`, `Media & Events`) + modal article reader | Technical & Executive Researchers |
| `/events/webinar` | Executive briefing overview, agenda, host profile, and live seat registration | Operations Leaders |
| `/about-us` | Company mission, Executive Company Brief modal, Scientific Contributions, Leadership Team, ManuTech Alliance, 15-org Partner Ecosystem | Enterprise Stakeholders & Partners |

### Homepage Narrative Flow (`src/pages/HomePage.tsx`)
1. **Hero Stage (`HeroSection.tsx`)**: Eyebrow pill, headline with typewriter accent (`Executed Instantly.`), dual CTAs (`Book Discovery Call` / `See DIOS in Action`), deployment assurance line, interactive widescreen YouTube facade poster, and continuous enterprise partner marquee (`15` logos).
2. **`01 · The Operational Reality` (`ProblemCardsShowcase.tsx`)**: Asymmetric 5/7 bento pairing interactive **Before DIOS / With DIOS** UI schematics across multi-site scheduling, demand/inventory planning, and logistics control.
3. **`02 · The DIOS Architecture` (`DiosArchitectureSection.tsx`)**: Narrative anchor + 2×2 existing-stack connector matrix (ERP, MES, CRM, SCADA & WMS) + 4-stage closed-loop execution strip (`Encode Enterprise` → `Define Guardrails` → `Compute Optimum` → `Execute Live`).
4. **`03 · Industry Suites` (`IndustrySuitesSection.tsx`)**: Sticky editorial anchor alongside 4 interactive domain suite cards with 3-column outcome metrics.
5. **`04 · Verified Case Studies` (`CaseStudiesShowcase.tsx`)**: 7/5 bento spotlight featuring 1 flagship deployment (`$7.7M` 4-month Hypermarket Retail ROI) and 2 secondary operational proofs.
6. **`05 · Empirical Authority` (`DiosPlatformSection.tsx`)**: Scientific Foundation vs. Enterprise Impact 2+3 metric matrix with viewport-triggered count-up numbers (`60+`, `1`, `70+`, `5+`, `7+`).
7. **`06 · Executive FAQ` (`FaqSection.tsx`)**: Sticky overview anchor paired with an architectural hairline accordion covering ROI timelines, solvers vs. BI/LLMs, human command, stack compatibility, OT security, and pilot engagement.
8. **`07 · Executive Discovery` (`ConversionSection.tsx`)**: Centered executive discovery header, 3-step contact strip, interactive Assessment Intake Console, and 3-column Value Pillars assurance bar.

### Footer Architecture (`src/components/Footer.tsx`)
- **Left (4 Cols)**: Makkook.AI identity, direct contact (`hello@makkook.ai`), LinkedIn & YouTube links.
- **Middle (5 Cols)**: 3 semantic navigation columns (**Platform**, **Suites**, **Company**).
- **Right (3 Cols)**: Regional presence (**Cairo HQ** & **Manama Office**) + direct **Schedule Assessment** CTA, followed by a bottom legal & back-to-top strip.

---

## 3. CRO & Conversion Architecture

Every page is structured to guide qualified enterprise visitors cleanly toward scoping a pilot:

- **Ubiquitous Low-Friction Entry Points**:
  - Persistent top navbar CTA (`Book Discovery Call`), hero primary CTA, contextual suite/case CTAs, FAQ live architect consultation trigger, and footer action all route smoothly to `#conversion-band`.
  - Secondary route offers direct `Cal.com` scheduling (`Skip form & book on Cal.com`) for buyers ready to book immediately without filling fields.
- **Assessment Intake Console (`ConversionSection.tsx`)**:
  - **Segmented Hosting Selector**: `Need to Talk First`, `On-Premise`, and `Cloud` (`role="radiogroup"`) captured alongside company details.
  - **Suite-Aware Bottleneck Prompts**: Contextual textarea placeholder adapts automatically to the visitor's active Industry Suite (`manufacturing`, `supply-chain`, `logistics`, or `retail`).
  - **Validated Confirmation + Dual Next Steps**: Validates inputs with shared client/server rules (`validateAssessmentForm`) and renders immediate confirmation with `Choose Immediate Time Slot` (Cal.com) or pre-filled `mailto:` dispatch, backed by Express persistence endpoints (`POST /api/assessments` → `.data/assessments.json` + optional `CRM_WEBHOOK_URL`).
- **Webinar Funnel (`WebinarPage.tsx`)**: Dedicated 3-field executive briefing registration (`validateWebinarForm`, pre-filled calendar confirmation mailto, plus server endpoint `POST /api/webinar-registrations`) alongside session agenda and host profile.
- **Proof-First Risk Reversal**: Quantified metrics (`$7.7M` impact, `+5.3pp` Gross Margin Lift, `4-Week` pilot roadmap, read-only shadow benchmarking first) directly neutralize enterprise rip-and-replace and downtime objections.

---

## 4. UX, Motion & Responsive Enhancements

### Precision Scroll & Motion Language
- **Scroll Progress & Motion Config (`src/App.tsx`, `src/components/ScrollReveal.tsx`)**:
  - Global `<MotionConfig reducedMotion="user">` respects OS reduced-motion preferences across the entire app.
  - Top `2px` spring-damped `ScrollProgressRail` (`stiffness: 220`, `damping: 36`) tracks reading progress in burnt orange.
  - `ScrollReveal`, `ScrollStagger`, and `ScrollStaggerItem` apply consistent editorial easing (`DIOS_EASE = [0.22, 1, 0.36, 1]`) and `viewport={{ once: true, amount: 'some' }}` so tall mobile sections trigger reliably.
  - Sticky columns (`IndustrySuitesSection`, `FaqSection`) apply transforms only to inner content so CSS `lg:sticky` behavior never breaks.
- **Hero & Modal Signature Micro-Interactions**:
  - **`TypewriterText.tsx`**: Layout-stable typewriter using an invisible measurement ghost span to prevent vertical layout shift (CLS = 0) on `"Executed Instantly."` (Home hero) and `"It Executes Optimal Decisions."` (DIOS hero).
  - **`ExecutiveScrambleText.tsx`**: Case-matched left-to-right scramble decode on `"Decision Intelligence Operating System (DIOS)"` inside the Executive Company Brief modal, pairing `IntersectionObserver` with a `requestAnimationFrame` bounding-rect check so `<dialog>.showModal()` reveals trigger reliably.
  - **`CountUpNumber.tsx` & `AnimatedMetricNumber`**: Smooth cubic ease-out counters for `$7.7M`, `60+`, `70+`, `7+`, and authority metrics.
- **Interactive Controls & Facades**:
  - YouTube hero video renders a lightweight local/CDN poster facade with a custom Makkook play button and only mounts the `<iframe>` on click.
  - Operational Problem Cards support instant `With DIOS` vs. `Before DIOS` state switching.
  - Accessible native `<dialog>` modals for full article reading (`ResourcesPage`) and the Executive Company Brief (`AboutPage`).

### Mobile Layout & Single-Line Precision
- **Single-Line Metric & Tab Calibration**:
  - **Cases & Resources Filter Bars**: Fluid `flex-nowrap` + `flex-auto` with `clamp()` typography keeps all 5 domain filters (`All`, `Manufacturing`, `Supply Chain`, `Logistics`, `Retail`) and all 4 resource categories (`All`, `Articles`, `Partnerships`, `Media & Events`) cleanly on one horizontal row on mobile viewports (`360px+`).
  - **3-Column Metric Grids**: Suite outcome chips (`Lower Changeovers`, `~25% Fewer Delays`), Case Study headline stats (`Gross Margin Lift`, `Multi-Horizon Sync`), and Empirical Authority sub-labels use `whitespace-nowrap` with fluid `clamp()` sizing on `< 640px` viewports while preserving full desktop typography.
  - **Pilot Roadmap & Deployment Cards**: Week 01–04 `Execution Mode` / `Phase Deliverable` pairs stay single-line without wrapping or horizontal clipping.
  - **Webinar Date Eyebrow & Contact Strip**: Featured webinar eyebrow fits cleanly inside card boundaries on mobile (`hidden sm:inline` for timezone detail), while the Conversion header contact row (`hello@makkook.ai` / `Response within 1 business day` / `Schedule directly on Cal.com`) stacks cleanly onto three centered lines on mobile and returns to a single inline bar on larger screens.
- **Touch & Form Ergonomics**: Interactive buttons and inputs enforce `min-h-[38px]`–`min-h-[44px]` touch targets and `text-base sm:text-sm` inputs to prevent mobile iOS auto-zoom.

---

## 5. Design System

### Color Tokens (`src/index.css`)
| Token / Hex | Role | Usage |
| --- | --- | --- |
| `#0F0F0F` | `--color-background` | Primary canvas background |
| `#131313` / `#141414` | `--color-surface-inner` | Bento frames, card wells, modal shells |
| `#181818` / `#1E1E1E` | `--color-surface` / elevated | Interactive cards, inputs, secondary buttons |
| `rgba(255,255,255,0.08)` | `--color-border` | Hairline architectural borders & dividers |
| `#FFFFFF` / `#E5E5EA` | `--color-heading` | Primary headings & high-emphasis labels |
| `#949499` / `#6E6E73` | `--color-foreground` / muted | Editorial body copy & secondary metadata |
| `#FF5A26` → `#EE4914` | `--color-primary` | Signature burnt-orange brand accent, active gradients, telemetry highlights |

### Typography & Elevation
- **Typeface**: `Inter` loaded with `cv02, cv03, cv04, cv11` stylistic features, `-0.02em` to `-0.03em` tight display tracking, `text-wrap: balance` on headings, and `tabular-nums` across all indices, KPIs, and durations.
- **Fluid Scale**: Display headlines scale cleanly across breakpoints via `clamp()` (e.g., `clamp(1.45rem, 4.6vw, 4.15rem)` on hero `<h1>`).
- **Surface Depth**: Subtle top-edge specular highlights (`shadow-[inset_0_1px_0_rgba(255,255,255,0.05–0.22)]`), dark radial spotlights (`rgba(255,94,38,0.14–0.28)`), frosted glass floating navbar (`backdrop-blur-xl`), crisp pinpoint `HeroTopStars` SVG constellations, and the subtle diagonal `StarDropBackground` canvas layer.
- **Iconography (`src/components/FlexIcon.tsx`)**: All UI icons are bundled offline via `@iconify/react` (`addCollection` with Streamline Flex 14×14 line definitions)—eliminating external icon network requests.

---

## 6. Technical Architecture, Performance & SEO

### Directory Structure
```text
├── index.html                  # Document shell, OG/Twitter tags, preconnects & baseline JSON-LD
├── server.ts                   # Express API (/api/health, /api/assessments, /api/webinar-registrations) + Vite / cached static server
├── vite.config.ts              # Tailwind v4, React, Rollup vendor chunking & asset copy plugin
├── public/
│   ├── robots.txt              # Crawler directives (disallows /api/)
│   ├── sitemap.xml             # Full route map (core pages, suites, 8 case studies)
│   └── assets/makkook/         # Production WebP/PNG brand, partner, team, and case assets
└── src/
    ├── App.tsx                 # Route controller, MotionConfig, lazy subpages & SEO hook
    ├── index.css               # Tailwind v4 theme tokens, keyframes & reduced-motion rules
    ├── data/makkookData.ts     # Structured domain, suite, case study, team, article & FAQ content
    ├── components/             # Modular UI sections, scroll wrappers, schematics & icons
    ├── pages/                  # Route page views (HomePage eager; secondary pages code-split)
    └── utils/
        ├── navigationAndForms.ts # Route parser + shared client/server form validation
        ├── seo.ts              # Dynamic per-route meta, canonical URL, OG/Twitter & JSON-LD manager
        └── starDropField.ts    # Deterministic diagonal particle field simulation
```

### Performance Optimizations
- **Code Splitting & Vendor Chunking**: Secondary pages load on demand via `React.lazy` + `<Suspense>` while `HomePage` renders eagerly. `vite.config.ts` targets `es2020` and isolates `react-vendor`, `motion-vendor`, and `icon-vendor` into cacheable chunks.
- **Canvas & Animation Efficiency**: `StarDropBackground.tsx` pauses its `requestAnimationFrame` loop on `visibilitychange` when backgrounded, debounces resize via `rAF`, ignores minor mobile URL-bar height shifts, and caps `dt` increments.
- **Media Delivery**: Hero media uses `fetchPriority="high"` and explicit dimensions (`1280×720`) alongside CDN `preconnect`/`dns-prefetch`; below-the-fold cards, partner marquees, team photos, and roadmap visuals use `loading="lazy"` and `decoding="async"`.
- **Production HTTP Caching (`server.ts`)**: Serves fingerprinted `/assets/*` bundles with `Cache-Control: public, max-age=31536000, immutable`, static images with 7-day caching, and `index.html` with `no-cache`.

### Search Engine Optimization (SEO)
- **Static Baseline (`index.html`)**: Branded `<title>`, 153-char `<meta name="description">`, `robots`, `theme-color`, OpenGraph (`og:type`, `og:site_name`, `og:image`), Twitter `summary_large_image`, and Schema.org `@graph` (`Organization`, `SoftwareApplication`, `FAQPage`).
- **Dynamic Per-Route Metadata (`src/utils/seo.ts`)**: Automatically updates `document.title`, `<meta name="description">`, `<link rel="canonical">`, `og:*`, `twitter:*`, and route-specific JSON-LD (`WebPage`, `AboutPage`, `SoftwareApplication`, `CollectionPage`, `Article`, `Event`) on every navigation.

---

## 7. Running Locally

```bash
# Install dependencies
npm install

# Start development server (Express + Vite middleware on port 3000)
npm run dev

# Type-check codebase
npm run lint

# Build production client bundle
npm run build

# Run production Express server
npm start
```

### Environment Variables (`.env.example`)
- `PORT`: Server port (defaults to `3000`).
- `CRM_WEBHOOK_URL`: Optional webhook endpoint for forwarding validated assessment and webinar leads.
