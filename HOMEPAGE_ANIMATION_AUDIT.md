# ForWater Homepage Animation Audit

**Project:** ForWater — Contoocook Artesian Well Company  
**Audit Date:** 2026-11-27  
**Scope:** Inspection and analysis of existing homepage animations, transitions, scroll behavior, image loading, responsiveness, and architectural risks (no code changes made).

---

## 1. Files Inspected

### Core Homepage & Routing
- `src/pages/Home.jsx` — Homepage structure, hero, intro collage, services index, emergency split, reasons list, history preview, service area map, proud members grid, final CTA.
- `src/data/siteContent.js` — Copy and structured items (`company`, `nav`, `services`, `reasons`).
- `src/data/images.js` — Image mapping helper (`IMG` / `IMAGE_MAP`).
- `src/App.jsx` — Lazy route splitting, `<Suspense>` loader fallback, `<ScrollToTop>` navigation behavior.

### Animation & Shared UI Components
- `src/components/animations/Reveal.jsx` — Scroll-reveal wrapper (`IntersectionObserver` + CSS transition state machine).
- `src/components/animations/Contours.jsx` — 9-layer animated SVG aquifer wave background component.
- `src/components/animations/scrollDirection.js` — Lazy passive scroll-direction tracker utility.
- `src/components/common/Photo.jsx` — Image container with `aspect-ratio` preservation, `loading="eager"`, `decoding="sync"`, and branded SVG fallback.
- `src/components/common/Button.jsx` — Shared CTA button component (`solid`, `aqua`, `ghost`).
- `src/components/common/Navbar.jsx` — Fixed navigation bar, scroll state background switch, desktop dropdown, and mobile drawer (`framer-motion` `AnimatePresence`).
- `src/components/common/Footer.jsx` — Multi-column footer with `<Contours />` and staggered `<Reveal>` columns.
- `src/components/common/Logo.jsx` — Brand logo mark.

### Stylesheets & Configuration
- `src/styles/variables.css` — Color tokens (`--navy: #12283D`, `--navy-2: #19364B`, `--soft: #F8FAF9`, `--grey: #F0F3F2`, `--aqua: #A9D6D2`, `--slate: #788994`), fonts (`Cormorant Garamond`, `Lato`), easing (`--ease: cubic-bezier(.22, 1, .36, 1)`).
- `src/styles/global.css` — Base layout, component rules, transitions, and hover interactions.
- `src/styles/animations.css` — `@keyframes` definitions (`drift`, `spin`, `ping`, `wave-calm-a/b/c/d`), `.contours__layer--0..8`, and `@media (prefers-reduced-motion: reduce)`.
- `src/styles/responsive.css` — Responsive breakpoints (`1200px`, `1100px`, `860px`, `768px`).
- `package.json` — Installed dependencies (`react` `18.3.1`, `react-router-dom` `6.27.0`, `framer-motion` `11.11.0`, `lucide-react` `0.453.0`).

---

## 2. Inventory of Existing Animations & Interactions

| Category | Location | Existing Implementation | Timing / Easing | Notes |
|---|---|---|---|---|
| **Scroll Reveal System** | `Reveal.jsx` | Single shared `IntersectionObserver` (`rootMargin: '0px'`, `threshold: 0.01`), CSS `opacity` + `translate3d` | `600ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, clamped `15–24px` upward travel | Reveals **once**; elements already in/above viewport settle synchronously at `opacity: 1, transform: none` before paint. |
| **Aquifer Contour Waves** | `Contours.jsx`, `animations.css`, `global.css` | 9 SVG `<path>` layers (`wave-calm-a/b/c/d`) inside `<g class="contours__g">` (`drift`) | `drift`: `10s` infinite alternate; layers: `24s–42s` cycles with negative delays | Pure CSS `transform: translate3d(...)`, GPU-composited (`will-change: transform`). |
| **Navbar Scroll Solidification** | `Navbar.jsx`, `global.css` | Passive scroll listener toggles `.nav--solid` when `window.scrollY > 24` | `0.4s var(--ease)` on `background` and `box-shadow` | Uses `backdrop-filter: blur(8px)`. |
| **Navbar Link Underline** | `global.css` | `.nav__link::after` and `.nav__more-btn::after` horizontal underline reveal | `scaleX(0 -> 1)`, `0.45s` / `0.35s var(--ease)` | Left-origin wipe on hover and active route. |
| **Navbar Dropdown & Drawer** | `Navbar.jsx` | Framer Motion `<AnimatePresence>` + `<motion.div>` | Dropdown: `0.18s`; Mobile drawer: `0.25s`; Submenu: `0.2s` | Only place on the homepage currently utilizing `framer-motion`. |
| **CTA Button Wipe & Arrow** | `Button.jsx`, `global.css` | `.btn::before` aqua/white upward fill (`translateY(101% -> 0)`) + `.btn__arrow` shift (`translateX(5px)`) | Background fill: `0.5s var(--ease)`; arrow & text color: `0.4s var(--ease)` | Tactile, distinctive brand interaction across all CTAs. |
| **Service Index Row Hover** | `Home.jsx`, `global.css` | `.svc-row:hover h3` shifts right (`translateX(12px)`); `.arr` moves diagonally (`translate(6px, -6px)`) | `0.5s var(--ease)` | Clean editorial interaction on all 5 service rows. |
| **Photo Hover Zoom** | `Photo.jsx`, `global.css` | `.zoom:hover .photo img, .photo.zoom:hover img` scales image `1.045` | `1.4s var(--ease)` | Currently applied on Home **only** to `.emg` emergency photo, **not** `.stack` intro photos. |
| **Service Map Ping Marker** | `Home.jsx`, `global.css`, `animations.css` | `<circle className="pin">` inside `.area__map svg` using `@keyframes ping` | `3.4s ease-out infinite`, `scale(0.6 -> 2.6)`, `opacity(0.9 -> 0)` | Centered on Henniker pin coordinates `(205, 225)`. |
| **Proud Members Card Hover** | `Home.jsx`, `global.css` | `.proud-members__item:hover` lifts `translateY(-2px)` with background, border, and shadow shift | `0.3s var(--ease)` | Applied cleanly to 4 organization badge tiles. |
| **Route Suspense Spinner** | `Loader.jsx`, `animations.css` | `.loader span` CSS border-top spin | `0.9s linear infinite` | Shown only while lazy inner pages load. |

---

## 3. Section-by-Section Homepage Audit

### 3.1 Fixed Navigation (`.nav`)
- **Structure:** Brand logo (`Logo`), 3 primary links (`Home`, `Services`, `Our History`), `More` dropdown (`No Water / Low Pressure`, `Resources`), and `Request service` aqua CTA button.
- **Current Motion:** Transitions cleanly to frosted dark navy (`rgba(18, 40, 61, .96)`) after `24px` scroll; link underlines wipe smoothly; mobile drawer slides downward smoothly on open.
- **Assessment:** Functional and cohesive. Hover underline and drawer motion fit the refined tone well.

### 3.2 Hero Section (`.hero`)
- **Structure:** Full-viewport (`min-height: 100svh`) dark navy section backed by `/images/david-becker-rrfdqjJWwmU-unsplash.jpg` with directional navy gradient overlay (`.hero__img::after`), `h1` (`Reliable water, built on experience.`), lead copy, 2 CTA buttons (`Explore our services`, `Request service`), and a 3-column hairline-divided metadata strip (`Henniker, NH`, `Since 1936`, `(603) 428-6060`).
- **Current Motion:** **Completely static on load.** Previously had scale/opacity/scroll-parallax motion that caused load blinking and downward scroll jitter, so it was stabilized into static markup.
- **Opportunity:** Lacks a subtle, disciplined initial presentation for its headline, copy, CTAs, and bottom metadata bar—without bringing back image-load flashing or scroll-triggered downward movement.

### 3.3 Intro / Company Overview (`.sec` + `.split` + `.stack`)
- **Structure:** Two-column asymmetric split (`5fr 6fr`). Left column holds an overlapping two-photo collage: `.photo.a` (`4/5` aspect ratio, field crew in front of truck) with `.photo.b` (`1/1` square overlapping at bottom-right with `--soft` `10px` border). Right column holds eyebrow, `h2` (`Your water. Our expertise.`), 2 body paragraphs, and `Our history` CTA.
- **Current Motion:** Whole left `.stack` and right `.copy` wrapped in `<Reveal>` (`delay: 0` left, `delay: 0.1` right). Neither `.photo.a` nor `.photo.b` currently has `.zoom` hover zoom or staggered collage entrance.
- **Opportunity:** Overlapping `.photo.a` / `.photo.b` collage is one of the strongest editorial visual moments on the homepage and would benefit from staged mask/depth reveal and pointer hover zoom.

### 3.4 Services Index (`.sec.sec--grey` + `.svc-list`)
- **Structure:** Eyebrow (`What we do`), `h2` (`Everything between the aquifer and your tap.`), followed by a full-width hairline-bordered editorial list of 5 service links (`.svc-row`), each containing title, short description, and `ArrowUpRight` icon.
- **Current Motion:** Heading reveals once (`<Reveal>`), and the 5 rows reveal with `delay={i * 0.06}` (`0s` to `0.24s`) and `y={16}`. Hovering each row slides the heading `+12px` right and lifts the diagonal arrow.
- **Opportunity:** Rows already stagger well; adding subtle top-border rule reveal or crisp hover highlight polish will make the architectural index feel even more tactile.

### 3.5 Out-of-Water Emergency Split (`.emg`)
- **Structure:** Edge-to-edge 50/50 split (`min-height: min(90vh, 760px)`). Left column (`.emg__txt`) features navy background, animated `<Contours />`, eyebrow, `h2`, lead copy, clickable phone `(603) 428-6060`, and 2 buttons. Right column displays `/images/water-emer.jpg` with `.zoom`.
- **Current Motion:** Left `<Reveal>` and right `<Reveal delay={0.1}>`, background `<Contours />` drifting slowly, and `.zoom` (`1.045` scale over `1.4s`) on photo hover.
- **Observation:** Strong contrast and clear focal hierarchy. Mobile places the photo first (`order: -1`, `min-height: 300px`). An image reveal mask on scroll entry can elevate the split edge transition cleanly.

### 3.6 Why ForWater / Reasons (`.sec` + `.reasons`)
- **Structure:** Asymmetric grid (`4fr 7fr`). Left column (`.reasons__sticky`) uses `position: sticky; top: 120px;` for `"Why ForWater / A water company you can call by name."`. Right column lists 4 hairline-topped `.reason` items.
- **Current Motion:** Left sticky heading wrapped in `<Reveal>`; each `.reason` wrapped in `<Reveal delay={i * 0.08} y={16}>`.
- **Critical Observation:** Sticky positioning (`position: sticky`) breaks if any ancestor retains a CSS `transform` other than `none`. Because `Reveal.jsx` transitions to `'settled'` (`transform: none`, clearing `will-change`) after 600ms, sticky behavior works properly—any new animation placed on `.reasons__sticky` must preserve `transform: none` after settling.

### 3.7 History Preview (`.sec.sec--navy`)
- **Structure:** Full-width navy band with `<Contours />`, reversed split (`6fr 5fr`) showing `"Our history / Family-owned, in New Hampshire since 1936."` + `Discover our history` CTA alongside the monumental outlined `1936` `.anchor-year` (`clamp(120px, 24vw, 360px)` hairline aqua stroke).
- **Current Motion:** Background `<Contours />` drift + standard `<Reveal>` on copy and `1936`.
- **Observation:** Note that `1936` is a static founding date watermark, **not** an animated KPI counter. Animating it as a counting number (`0 -> 1936`) would clash with the carved architectural heritage tone; a quiet upward opacity/letterpress reveal suits it much better.

### 3.8 Service Area & Proud Members (`.sec` + `.area` + `.proud-members`)
- **Structure:**
  - Row 1 (`.area`): `1:1` square map (`/images/map2.jpg`) overlaid with SVG Henniker ping marker + right-side copy (`Serving New Hampshire.`) and `Check your location` CTA.
  - Row 2 (`.proud-members`): Centered uppercase heading `PROUD MEMBERS` and 4-column grid (`.proud-members__grid`) of emblem cards (`.proud-members__item`).
- **Current Motion:** Map wrapper, right copy, and entire `.proud-members` container each have one `<Reveal>` (`delay: 0`, `0.1`, `0.15`). Map pin pulses infinitely (`3.4s`). Emblem tiles lift `-2px` on hover.
- **Opportunity:** The 4 `.proud-members__item` tiles currently reveal together as one block rather than subtly cascading in (`40–60ms` interval). Also `.area__map` SVG label `"Henniker"` sits static next to `.pin` without initial reveal accent.

### 3.9 Final CTA (`.sec.sec--navy.cta`) & Footer (`.footer`)
- **Structure:** Navy CTA band with `<Contours />`, `h2` (`Let's get your water flowing.`), paragraph, and aqua CTA button. Followed by `<footer className="footer">` with `<Contours />`, 4 columns, and bottom legal bar.
- **Current Motion:** CTA reveals headline (`delay: 0`) and body/button (`delay: 0.1`); Footer columns reveal across `0s`, `0.06s`, `0.12s`, `0.18s`, `0.2s` delays.
- **Observation:** Clean closing cadence; on mobile short screens, ensuring CTA button triggers reliably at `threshold: 0.01` (`rootMargin: '0px'`) prevents elements near the very bottom from staying unrevealed.

---

## 4. Existing Problems, Risks & Constraints Observed

1. **Above-the-Fold Hero Has Zero Initial Choreography:**
   - Currently, `.hero` on `Home.jsx` has no entrance animation at all so as to avoid the earlier load-blink bug. While stable, adding a carefully non-blinking, gentle upward reveal (or keeping `h1` immediate with sub-elements gently settling) would make the initial impression feel more intentional.
2. **Legacy Unused `framer-motion` & `scrollDirection.js` Footprint:**
   - `framer-motion` (`11.11.0`) is bundled in dependencies and used in `Navbar.jsx`, whereas `Home.jsx` and `Reveal.jsx` no longer use it for scroll triggers. `scrollDirection.js` still exists in `src/components/animations/` with 0 active subscribers. Future animations should avoid re-introducing scroll-direction listeners that force React component tree re-renders.
3. **High Continuous SVG Wave Layer Count:**
   - `Home.jsx` renders `<Contours />` inside `.emg__txt`, History preview, Final CTA, and `Footer` (4 instances × 9 animated `<g>` layers + 4 macro `.contours__g` drifts = **40 concurrent infinite CSS transform animations** running continuously regardless of whether those navy sections are in the viewport). On lower-end mobile devices, running 40 continuous `will-change: transform` SVG layers off-screen consumes GPU composite memory unnecessarily.
4. **Sticky Container Constraint (`.reasons__sticky`):**
   - Any transform or `overflow: hidden` placed on `.reasons` or permanent `transform`/`will-change` on `.reasons__sticky` will disable `position: sticky; top: 120px;` on desktop/laptop.
5. **`.photo` Container Dark Navy Flash Risk on Slow Networks:**
   - `.photo` sets `background: var(--navy-2)`. If future animations reveal or mask a `<Photo>` before the image file finishes decoding over a slow network, a dark navy rectangle can flash briefly before pixels paint. Using `loading="eager"`, `decoding="sync"`, reserved `aspect-ratio`, and decoding-aware reveal timing prevents this.
6. **Touch Device Hover Stickiness:**
   - `.btn:hover`, `.svc-row:hover`, `.zoom:hover`, and `.proud-members__item:hover` are not wrapped in `@media (hover: hover) and (pointer: fine)`, meaning mobile users tapping a card or link can experience a brief stuck hover transform until tapping elsewhere.
7. **Elements Missing from Homepage (Scope Accuracy):**
   - **No Testimonial Section on Homepage:** Customer testimonials are currently only present on `/careers`.
   - **No Statistics / Metric Counters on Homepage:** Aside from `"Since 1936"` (a founding year), there are no numeric stats (`50+ years`, project counts, etc.) on the homepage.

---

## 5. Responsive & Performance Summary

- **Desktop (`> 1100px`) & Laptop (`1100px–1200px`):** Grid splits (`split`, `split--flip`, `area`, `reasons`) render side-by-side; `.reasons__sticky` pins at `120px`; `.proud-members__grid` is 4 columns. Full horizontal hover interactions and light image zoom/masking perform smoothly at 60fps.
- **Tablet (`769px–860px`):** At `<= 860px`, multi-column grids collapse to 1 column (`split`, `area`, `reasons`, `emg`); `.reasons__sticky` resets to `position: static`; `.proud-members__grid` switches to `2 × 2`; `.emg .photo` reorders above emergency text (`order: -1`).
- **Mobile (`<= 768px`, tested at `390px`):** `.nav__links` and desktop CTA hide in favor of `.nav__toggle` + full-screen `.drawer`; button rows expand full width; `.stack .photo.b` pulls inward (`right: -2%`) to avoid horizontal overflow. Vertical scroll distance becomes significantly taller, making **short reveal durations (`450–600ms`)**, **low vertical offsets (`14–20px`)**, and **immediate permanent settlement (`once`)** essential so fast thumb scrolling never outpaces animations.
