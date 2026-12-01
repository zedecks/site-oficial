# 📜 Changelog — Zedecks IT Official Website

All notable changes to the Zedecks IT official digital ecosystem (`zedecks.com`) will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) and adheres to the **ZEDECK Versioning Dogma**.

---

## [v1.0.0] - 2026-12-01

### Added
- **Nova Identidade ZEDECK'S IT (`DOSSIÊ-MESTRE.md`):** Reestruturação completa do `site-oficial` como ecossistema tecnológico, com assinatura oficial *"Made by Zedeck's IT."* (`Monotype Corsiva`).
- **Páginas Consolidadas:** Redesign completo de `index.html`, `sobre-nos.html`, `solucoes.html`, `termos-de-uso.html`, criação do portal `legal.html` (Centro Legal) e redirecionamento direto de `hosting.html` para `https://host.zedecks.com`.
- **Interatividade & Motion:** `js/motion.js` com `GSAP 3.14.2` + `ScrollTrigger` (e fallback CDN), partículas `#hero-particles`, `.tech-divider` interativo, `.spotlight-card`, teia do ecossistema, teia social em octógono, Back to Top com anel de progresso e gerador de briefing direto para o WhatsApp.
- **Favicons & PWA:** `scripts/generate-favicons.mjs` gerando ícones em `assets/favicon/` a partir de `icone.png` + `site.webmanifest`.

### Changed
- **Stack:** Atualização para `tailwindcss ^4.3.5`, `@tailwindcss/cli ^4.3.5`, `sharp ^0.35.6`, `jimp ^2.2.1` e `gsap ^3.14.2` (`npm audit` com 0 vulnerabilidades).

### Removed
- Arquivos legados não utilizados (`coming-soon.html`, `portfolio.html`, `scripts/sync_layout.js`, `assets/images/preview-zstocky-pos.jpg`, `lab/`).

---

## 🚀 [v0.3.4] - 2026-07-19

### 🚀 Improved
- **UI Performance:** Implemented `requestAnimationFrame` on the scroll event listener (`app_motion.js`) to prevent stuttering on the sticky header during navigation.

### 🔧 Fixed
- **Form Processing:** Added an exception in the backend (`process_mail.php`) to preserve numbers in company names during form submissions.
- **CORS Policy:** Hardened backend security by restricting allowed origin from `*` to `https://zedecks.com`.
- **Visual Dogma (Purple Ban):** Eliminated purple-based classes and glow shadows in `index.html` and `sobre-nos.html`, standardizing on official *cyan-500* and *tech-blue* palettes.

---

## 🚀 [v0.3.3] - 2026-07-19

### ✨ Added
- **Portfolio Projects:** Integrated *Spicy House* (App & Ecosystem) and *NN Agency* (Web Cinematic) into the full portfolio showcase (`portfolio.html`).
- **Feature Cards:** Inserted both new projects into the interactive grid on the homepage (`index.html`), maintaining a balanced and responsive layout.

### 🚀 Improved
- **UI Performance:** Implemented `requestAnimationFrame` on the scroll event listener (`app_motion.js`) to prevent stuttering on the sticky header during navigation.
- **Image Optimization (WebP):** Utilized Node.js/Sharp automation scripts to convert project base images (logos and previews) from PNG to high-compression WebP.

### 🔄 Changed
- **Dynamic Sitemap:** Updated modification timestamp (`<lastmod>`) for all active routes in `sitemap.xml`.
- **Visual Architecture:** Updated NN Agency tech stack listing to *React 19, Vite 8, Tailwind v4, GSAP, and Lenis*.

### 🔧 Fixed
- **Form Processing:** Preserved numerical characters in company names within `process_mail.php`.
- **CORS Policy:** Enforced exact origin restriction to `https://zedecks.com`.
- **Visual Dogma (Purple Ban):** Removed remaining purple color artifacts from `index.html` and `sobre-nos.html`.

### 🗑️ Removed
- **Legacy Scripts:** Removed obsolete gatekeeper `<script>` block (`script.js` legacy check) that delayed initial rendering on `index.html`.
- **Heavy Assets:** Permanently removed unoptimized original image files (`equipe.png`, `equipe_edited.png`).

---

## 🚀 [v0.3.2] - 2026-04-28

### ⚡ Performance Optimization (Image Assets)
- **Asset Optimization:** Converted team photo (`assets/images/equipe_edited.png`) from 6.6MB to WebP format (`assets/images/equipe_edited.webp`), achieving a ~96% size reduction (250KB).
- **Code Hygiene:** Updated `index.html` to reference the optimized WebP asset.

### 🔍 Technical SEO
- **Official Sitemap:** Generated `sitemap.xml` mapping primary routes (`/`, `/sobre-nos.html`, `/portfolio.html`, etc.).
- **Canonical Tags:** Injected `<link rel="canonical">` across all active pages (`index`, `portfolio`, `sobre-nos`, `solucoes`, `hosting`) to prevent content duplication.

---

## 🚀 [v0.3.1] - 2026-04-27

### 🏛️ Layout Refinement & Visual Alignment
- **Standardized Top Spacing:** Unified top spacing across all pages (`index`, `portfolio`, `solucoes`, `hosting`).
- **Standardized Rhythm:** Systematically reduced top spacing in secondary sections of `index.html` from `pt-44/pt-60` to `py-16 md:py-24`.
- **UX Consistency:** Applied `sobre-nos.html` rhythm baseline (`pt-32` on `main` + `pt-12` on secondary hero sections).
- **Compact Hero:** Adjusted main hero to `pt-4` (cumulative with `main.pt-32`), eliminating dead space above the fold.
- **CSS Bug Fix:** Removed legacy `!important` rules in `input.css` that forced excessive paddings on `#hero`.
- **Structural Hygiene:** Fixed nesting syntax error (extra `</div>`) in `index.html` header.

### 🛡️ Pre-Launch Deployment Architecture
- **Active Gatekeeper (`index.html`):** Injected security script preventing premature access by redirecting visitors to suspense page until scheduled launch time.
- **Suspense Window (`coming-soon.html`):** Implemented a 2-minute post-countdown presentation window displaying company vision prior to automatic redirect.
- **Locked Pages ("Coming Soon"):** Converted `solucoes.html` and `hosting.html` into static showcase pages without temporal scripts, protecting in-progress sections.
- **Technical Audit & Hygiene:** Resolved pre-deploy checklist items, added SEO meta tags (`description`, `og:title`), and cleaned orphan CSS files.

---

## 🚀 [v0.3.0] - 2026-04-27

### 🏛️ Major Visual Upgrade
- **Aesthetic Unification:** Aligned entire ecosystem with the ultra-premium abyss design from `coming-soon.html`.
- **Abyss Palette:** Standardized fundamental colors to `#0a0f1c` (Dark) and `#00c2ff` (Tech Blue Neon).
- **Persistent Theme Engine:** Implemented theme persistence for Dark/Light modes via `localStorage`.
- **Interactive Particles Engine:** Standardized particle interaction radius (150px) across all pages.

---

## 🌟 [v0.2.8] - 2026-04-27

### ✨ Added
- **Coming Soon Launch Portal:** Implemented ultra-premium pre-launch page with interactive canvas particles (`particles.js`), countdown timer to April 28, and instant language switcher (PT/EN).
- **Conversion Micro-Interactions:** Added pulsing WhatsApp CTA button with neon styling for lead capture during pre-launch phase.

---

## 🌟 [v0.2.7] - 2026-04-18

### ✨ Added
- **Governance Standards:** Added core governance documentation (`CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`) adapted for closed-source development.
- **Portfolio Hero Badge:** Implemented "OUR PORTFOLIO — IMPACT ENGINEERING" badge in glassmorphic style with pulsing status indicator in `tech-blue`.
- **JavaScript Encapsulation:** Block-scoped `app_motion.js` engine to prevent global variable collisions.
- **Initial Avatars Fallback:** Added dynamic UI Avatars fallback system for testimonials without official photos, eliminating console 404 errors.

### 🚀 Improved
- **Unified Navigation Breakpoint:** Synchronized desktop menu and grid transitions to 1024px (`lg`) across all pages.
- **Testimonial Symmetry:** Centered testimonials header with dynamic gradients.
- **CSS Desktop Guard:** Added native CSS `@media` query to guarantee hamburger button concealment on desktop viewport.
- **Root Hygiene:** Removed temporary files related to Sabores da Terra demo.

### 🔧 Fixed
- **Console Error:** Resolved `Identifier 'header' has already been declared` caused by duplicate script inclusion in portfolio.
- **Button Visibility:** Standardized "Contact Us" CTA visibility on desktop viewports.

---

## 🌟 [v0.2.6] - 2026-04-18 (Portfolio Polish & ScrollTrigger)

### ✨ Added
- **ScrollTrigger Reveal:** Project cards animate via `gsap.from` scroll trigger — 60px fade-up with staggered delay (0.15s per card) at 85% viewport entry.
- **Direct Card Links:** Each card links directly to production targets (Sabores da Terra → Play Store, Zaizah → official site, Nicol Store → contact form).
- **Composite Preview Asset:** Generated composite image from 4 real app screenshots for Sabores da Terra (`saboresdaterra-preview.png`).

### 🚀 Improved
- **Contextual Problem Statement:** Replaced generic "Architecture" badge with client-specific pain point descriptions (e.g., "Inventory & Sales Drift").
- **Absolute Open Graph URLs:** Converted Open Graph and Twitter Card image URLs from relative to absolute paths (`https://zedecks.com/assets/images/og-image.png`).

### 🔄 Changed
- **Versioning Dogma:** Formalized `vZ.Y.X` versioning rule and 5 changelog categories across `README.md` and `FILOSOFIA_ZEDECKS.md`.

### 🗑️ Removed
- **Outdated Badges:** Removed hardcoded "Portfolio v0.2.1" badge from hero.
- **Empty Filter Buttons:** Removed inactive filter buttons ("Automation", "Other").

---

## 🌟 [v0.2.5] - 2026-04-18 (Strategic CTA & Typography)

### ✨ Added
- **Centralized Strategic CTA:** Section featuring dual CTAs — direct WhatsApp (#25D366) and Send Briefing (tech-blue outline) with trust indicators (<2h response, 15+ projects, Nampula).

### 🔄 Changed
- **Unified Typography:** Standardized section titles to match hero standard (`font-weight: 900`, `letter-spacing: -0.05em`, `line-height: 1`).
- **CTA Alignment:** Migrated CTA layout from left-aligned to centered with symmetric decorative lines and headline scaling (`text-5xl md:text-8xl`).

---

## 🌟 [v0.2.4] - 2026-04-18 (Circular Testimonials Carousel)

### ✨ Added
- **3D Circular Testimonials Carousel:** Vanilla JS implementation of circular 3D carousel with `rotateY(±12deg)` rotation, 1000px perspective, and 3D layered image stacking.
- **Word-by-Word Motion:** Progressive text reveal with blur transition (`blur(8px)` → `blur(0)`) and staggered 30ms word delay.
- **Autoplay & Keyboard Controls:** 5-second automatic rotation with pause on user interaction and arrow key support (← →).
- **Smart Photo Fallback:** Automated `onerror` handler pointing to initial avatar generators when local photos are absent.

### 🔄 Changed
- **Client Testimonial Data:** Integrated real verified client quotes (Nicol Store, Sabores da Terra, Zaizah Fragrances).

---

## 🌟 [v0.2.3] - 2026-04-18 (Architectural Gallery & Spotlight)

### ✨ Added
- **Architectural Gallery Aesthetic:** Refactored portfolio layout to gallery aesthetic featuring straight lines, monumental typography, and rectangular symmetry.
- **Master Spotlight Effect:** Interactive hover effect where unfocused grid cards dim (`opacity: 0.15`, `grayscale`) to highlight active project.
- **Gallery Frame System:** 1px precision frames with strict `16:9` aspect ratio, grayscale preview with hover color reveal, and corner logo badges.

### 🔧 Fixed
- **CSS Rule Conflict:** Resolved layout collision between conflicting `.project-card` definitions, merging into a single source of truth.
- **Vertical Alignment:** Corrected card height discrepancies using flexbox layout and `margin-top: auto` for tech specs.

---

## 🌟 [v0.2.2] - 2026-04-17 (Portfolio Elite Trilogy & Assets)

### ✨ Added
- **Elite Showcase Trilogy:** Focused portfolio showcase on 3 high-impact projects: Nicol Store (Systems), Sabores da Terra (Mobile), and Zaizah Fragrances (Web).
- **Asset Migration:** Migrated project logos to `assets/images/portfolio/`.

### 🔄 Changed
- **Production Asset:** Replaced Unsplash placeholder with client-provided preview `zaizahp.png`.
- **README Versioning Consistency:** Maintained `vZ.Y` format on README badge.

---

## 🌟 [v0.2.1] - 2026-04-17 (Responsive Stabilization & Breakpoints)

### ✨ Added
- **Responsive Layout Stabilization:** Eliminated mobile layout overlap via revised vertical spacing hierarchy.
- **Breakpoint Refinement:** Shifted desktop menu and 2-column grids to `lg` (1024px) breakpoint for consistent tablet view.
- **Anchor Navigation Precision:** Added `scroll-padding-top` on `:root` to ensure fixed header does not obscure section headers.

### 🔄 Changed
- **Fluid Section Padding:** Adjusted top padding on mobile viewports (`pt-32` to `pt-44`) to accommodate sticky header.
- **Marquee Spacing:** Increased vertical padding on tech marquee section.

### 🔧 Fixed
- **GSAP Synchronization:** Injected global `ScrollTrigger.refresh()` to recalculate animation triggers after layout adjustments.
- **Desktop Hamburger Display:** Corrected mobile menu trigger visibility on ultra-wide desktop screens.

---

## 🌟 [v0.2.0] - 2026-04-17 (SEO-First & Clean Root Architecture)

### ✨ Added
- **SEO & Social Graph:** Complete Open Graph and Twitter Card meta tag integration across all pages (`index`, `solucoes`, `hosting`, `portfolio`, `sobre-nos`).
- **Structured Data (Schema.org):** Injected JSON-LD schemas (`Organization`, `Service`, `Product`) for search engine and AI indexing (ChatGPT, Gemini, Perplexity).
- **Clean Root Architecture:** Reorganized project root with dedicated `/docs` and `/lab` directories.
- **Universal Accessibility:** Synchronized mandatory `alt` attributes across all visual assets.
- **Social Preview Assets:** Generated high-resolution `og-image.png` aligned with brand guidelines.
- **Server Shields:** Added `robots.txt` for crawl governance and `.htaccess` for server security (directory browsing and sensitive file access block).

### 🔄 Changed
- **Directory Governance:** Migrated demo resources (`demo-notification.html`) and internal docs (`FILOSOFIA_ZEDECKS.md`, `RELEASE_NOTES.md`) to `/lab` and `/docs`.
- **Root Cleanup:** Cleaned repository root to contain exclusively build, configuration, and entry files.

### 🔧 Fixed
- **Structural Hygiene:** Deleted orphan and redundant directories (`assets/icons`, `assets/img`).

---

## 🌟 [v0.1.10] - 2026-04-16 (B2B Showcase & Interactive Engine)

### ✨ Added
- **B2B Showcase Redesign:** Rebuilt `portfolio.html` architecture for enterprise authority and B2B conversion.
- **Interactive Filter Engine:** Dynamic GSAP filtering for instantaneous project filtering (Systems, Automation, Mobile, Web).
- **High-Fidelity Mockups:** Added high-resolution mockups for ZStocky and Corporate Hub projects.
- **Impact Metrics:** Displayed verified impact metrics on cards (e.g., "+120% conversion", "99.9% accuracy").
- **Interactive Cursor Spotlight:** Added cursor-following spotlight glow on glassmorphic card containers.

### 🔄 Changed
- **Hero Messaging:** Updated headline to "Projects that Transform Enterprises".
- **Single-Page Filtering:** Migrated filter navigation from multi-page to single-page state management.

### 🔧 Fixed
- **SEO Hierarchy:** Corrected heading structure (H1-H3) for enhanced case study indexing.

---

## 🌟 [v0.1.9] - 2026-04-16 (ZedecksNotifier & Toast System)

### ✨ Added
- **ZedecksNotifier System:** Implemented global glassmorphic notification toast system, replacing native browser `alert()` dialogs.
- **High-Fidelity Glassmorphism:** Toast styling featuring `backdrop-blur-xl`, crystal borders, and subtle shadow elevation.
- **GSAP Animation Engine:** Elastic entrance animations (`Elastic.out`), automatic stacking, and auto-dismissal timer.
- **Categorized Feedback States:** Visual differentiation for success (emerald/tech-blue) and security errors.

### 🔄 Changed
- **Feedback Refactoring:** Migrated form submission feedback in `js/app_motion.js` to `window.ZedecksNotifier` API.
- **Script Order:** Injected `zedecks_notifier.js` prior to motion engine on all pages.

### 🔧 Fixed
- **Non-Obtrusive UX:** Replaced all blocking modal popups with non-intrusive floating toasts.

---

## 🌟 [v0.1.8] - 2026-04-16 (Portfolio Polish & Digital Ether)

### ✨ Added
- **Immersive Portfolio Experience:** Added magnetic hover micro-interactions on CTAs and headlines.
- **Spotlight Glow:** Tactile card lighting responsive to pointer movement over glassmorphic surface.
- **Digital Ether Background:** Parallax background orbs creating 3D depth during scroll.
- **Cinematic Reveal:** Sequenced GSAP entrance and filter transition animations.
- **Contextual WhatsApp Links:** Pre-configured referral parameters on lead generation links.

### 🔄 Changed
- **Motion Physics Engine:** Increased damping (0.8s) in `js/app_motion.js` to eliminate jitter on high-refresh displays (120Hz+).
- **Intelligent Routing:** Handled URL parameters (`?contact=briefing`) to automatically open briefing modal upon navigation.
- **Background Layer Isolation:** Enforced `pointer-events: none` on `#dogma-bg-system` to prevent event blocking.

### 🔧 Fixed
- **Click Event Routing:** Resolved z-index stacking issues that blocked button and filter clicks in portfolio.
- **Console Warnings:** Silenced missing DOM element warnings on secondary pages.

---

## 🌟 [v0.1.7] - 2026-04-15 (Digital Hygiene & Code Sanitization)

### 🔄 Changed
- **Language Standard:** Standardized all HTML document language attributes to `lang="pt-MZ"`.
- **DOM Hygiene:** Removed redundant comments and duplicate tags across all HTML files.
- **Link Security:** Added mandatory `rel="noopener noreferrer"` on all external links.
- **Debug Cleanup:** Stripped debug `console.log/warn/error` statements from `js/app_motion.js`.

### 🔧 Fixed
- **Form Submission Routing:** Corrected syntax error in post-sanitization form submission logic.

---

## 🌟 [v0.1.6] - 2026-04-15 (Timeline & Leadership Section)

### ✨ Added
- **Architectural Odyssey Timeline:** Rebuilt timeline section on "About Us" page with glassmorphism styling and progressive GSAP scroll animations across 6 corporate milestones.
- **Client & Partner Marquee:** Continuous horizontal marquee with fallback grayscale typography when logos are unavailable.

### 🔄 Changed
- **Leadership Profile Styling:** Redesigned Founder and Co-Founder profiles with institutional badges.
- **Avatar Automation:** Implemented `onerror` automated fallback from physical photos to initials (EM / LM).
- **Section Spacing:** Reduced spacing in closing CTA from `pt-32 pb-48` to `pt-24 pb-20`.
- **Metrics Nomenclature:** Renamed capital metric to "Success Rate" (100%).

### 🔧 Fixed
- **GSAP vs Tailwind Interaction:** Resolved text invisibility issue on timeline by isolating opacity and scroll transforms to GSAP engine.
- **Script Guardrails:** Added conditional guards in `app_motion.js` for missing hero element targets.

---

## 🌟 [v0.1.5] - 2026-04-15 (Intellectual Property & UI Polish)

### 🛡️ Security / Added
- **Proprietary License:** Added `LICENSE` document establishing exclusive intellectual property rights for Zedecks IT and Edmilson Muacigarro.
- **Publishing Guard:** Added `"private": true` in `package.json` to prevent accidental npm registry publication.

### 🔄 Changed
- **Package Configuration:** Updated license field in `package.json` to `UNLICENSED` and formalized copyright holders.
- **Social Grid Alignment:** Redesigned footer social ecosystem grid to symmetric 3x2 layout with 32x32px icon styling.

### 🔧 Fixed
- **HTML Validation:** Corrected unclosed tags and invalid `</footer>` nesting in `hosting.html`.

---

## 🌟 [v0.1.4] - 2026-04-14 (Premium Institutional Identity)

### ✨ Added
- **Interactive Timeline:** Redesigned timeline section in `sobre-nos.html` with pulsing lighting effects.
- **Vector Iconography (SVG):** Replaced emoji icons with responsive SVG icons for Mission, Vision, Values, and Leadership cards.

### 🔄 Changed
- **Social Proof Layout:** Refactored metric cards into horizontal rows with high-contrast numerical typography.
- **Glassmorphism Transparency:** Shifted card backgrounds from opaque to high-transparency `backdrop-blur-xl`.
- **CTA Section Redesign:** Expanded call-to-action area with atmospheric glow highlights and increased bottom spacing (`pb-48`).

---

## 🌟 [v0.1.3] - 2026-04-14 (Social Ecosystem & GSAP Stability)

### ✨ Added
- **Expanded Social Channels:** Integrated YouTube, TikTok, and X (@zedecksit) profiles into footer across all pages (Facebook, Instagram, LinkedIn, YouTube, TikTok, X).

### 🔄 Changed
- **Header Navigation:** Reorganized main navigation menu:
  - `About Us` → Anchor to homepage "About" section (`#sobre`).
  - `Services` → Corporate dropdown ("IT & Dev", "Accounting", "Marketing", "Hosting").
  - `Solutions` → Dedicated page (`solucoes.html`).
  - `Portfolio` → Anchor to homepage "Our Work" section (`#portfolio`).

### 🔧 Fixed
- **Defensive GSAP Target Checking:** Added `sobreAnimate()` helper to verify DOM elements before triggering animations, eliminating console errors.
- **Cache Busting:** Bumped `app_motion.js` version parameter to `v4.6.0` to force client-side asset refresh.

---

## 🌟 [v0.1.2] - 2026-04-12 (Ecosystem Harmonization)

### ✨ Added
- **Design Harmonization:** Synchronized design across `portfolio.html`, `solucoes.html`, `sobre-nos.html`, `hosting.html`, and `index.html`.
- **Geolocation Map Link:** Added Google Maps location link in footer.
- **Solutions Hub:** Added Corporate vs Individual solution switcher.

### 🔧 Fixed
- **Tabnabbing Security:** Enforced `rel="noopener noreferrer"` across all `target="_blank"` anchor tags.
- **Solutions Switcher Transition:** Replaced abrupt visibility toggle with 200ms smooth cross-fade animation.
- **Meta Tag Syntax:** Fixed unclosed `<meta name="description">` tag in `solucoes.html`.
- **Structural Integrity:** Resolved duplicate header and unclosed tags in `sobre-nos.html` and `solucoes.html`.
- **Footer Uniformity:** Standardized footer across 100% of active pages.

### 🔄 Changed
- **Terminology Rebranding:** Replaced B2B/B2C terminology with Corporate/Individual.
- **Action Buttons:** Standardized primary conversion CTAs ("Start Project", "Contact Us").

### 🗑️ Removed
- **Obsolete Pages:** Deleted deprecated `vitrine.html`.
- **Redundant CTAs:** Removed duplicate footer action buttons.

---

## 🌟 [v0.1.1] - 2026-04-12 (Institutional Evolution)

### ✨ Added
- **Footer WhatsApp Support:** Added direct WhatsApp assistance link in footer.
- **Dynamic Pillar Carousel:** Rotating pillar showcase with smooth GSAP text transitions.
- **Hero Motion:** Enhanced cinematic headline reveal animations.

### 🔄 Changed
- **Brand Narrative:** Refined "Who We Are" copy to emphasize global technology partnership.
- **Layout Symmetry:** Balanced 4:5 image-to-text aspect ratio in institutional section.
- **Lead Funnels:** Directed primary CTAs exclusively to official briefing/contact forms.

### 🔧 Fixed
- **Carousel Infinite Loop:** Resolved rotation bug when cycling past the final slide.

---

## 🚀 [v0.0.3] - 2026-04-12 (Project Cleanup)

### 🔄 Changed
- **Git History Cleanliness:** Re-initialized clean git repository state.

### 🔧 Fixed
- **README Asset Paths:** Fixed broken image reference links in documentation.

---

## 🚀 [v0.0.2] - 2026-04-11 (File Organization)

### 🔄 Changed
- **Directory Hierarchy:** Moved scripts and business logic to `/js` and `/scripts` to maintain a clean root.

---

## 🚀 [v0.0.1] - 2026-04-11 (Initial Release)

### ✨ Added
- Initial project architecture, institutional README, and digital ecosystem baseline.
