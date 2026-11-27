# ForWater Homepage Animation Implementation Plan

**Project:** ForWater — Contoocook Artesian Well Company  
**Prepared:** 2026-11-27  
**Reference Documents:** `HOMEPAGE_ANIMATION_AUDIT.md`, `HOMEPAGE_ANIMATION_RECOMMENDATIONS.md`  
**Status:** Technical Roadmap for Review & Approval Only (**No code implemented**)

---

## 1. Architectural Guardrails & Protecting Existing Functionality

Before scheduling any future implementation, every proposed change must adhere to the site’s existing stability guarantees discovered during the audit:

1. **Preserve `Reveal.jsx` One-Way Permanence (`Reveal.jsx`):**
   - Retain the single shared `IntersectionObserver` (`rootMargin: '0px'`, `threshold: 0.01`), synchronous `useLayoutEffect` viewport check (`rect.top < vh`), fast-scroll skipped-element check (`boundingClientRect.bottom <= 0`), and four-phase lifecycle (`'init'` → `'hidden'` → `'revealing'` → `'settled'`).
   - Once any element enters or passes the viewport, it transitions upward once (`15–24px` → `0`) and settles permanently at `opacity: 1` and `transform: none`, clearing `willChange`. Never re-introduce `setInView(entry.isIntersecting)`.
2. **Do Not Re-Introduce Scroll Direction Listeners (`scrollDirection.js`):**
   - Keep `scrollDirection.js` unsubscribed on homepage elements. Never add `useScrollDirection()`, `useScroll()`, or `useTransform()` hooks to `Home.jsx` or `Reveal.jsx`, as scroll-direction state flips trigger page-wide React re-renders and downward (`-y`) regressions.
3. **Preserve `.photo` Frame Dimensions & Eager Loading (`Photo.jsx`):**
   - Keep `loading="eager"`, `decoding="sync"`, and explicit `aspect-ratio` containers on every photograph so dark `var(--navy-2)` placeholder boxes never flash during reveal or cause Cumulative Layout Shift (`CLS`).
4. **Protect `.reasons__sticky` Positioning (`global.css`):**
   - Keep `.reasons` free of `overflow: hidden` and ensure `.reasons__sticky` settles to `transform: none` after revealing so desktop `position: sticky; top: 120px;` remains functional.
5. **Reuse Before Adding:**
   - Extend existing components (`Reveal.jsx`, `Contours.jsx`, `global.css`, `animations.css`) via targeted modifier classes or optional props rather than introducing secondary observer systems or heavy third-party scroll plugins.

---

## 2. File Safety & Reuse Matrix

### 2.1 Files Targeted for Future Modification (Only When Approved)

| File Path | Planned Future Role | Scope of Change |
|---|---|---|
| `src/pages/Home.jsx` | Hero entrance wrappers, `proudMembers` individual item `<Reveal>` mapping, `.stack` zoom/mask class hooks, Service row divider trigger classes | Narrow JSX class/prop additions only; preserve copy, headings, routes, and images verbatim |
| `src/components/animations/Reveal.jsx` | Optional `variant` / CSS class hook (`is-revealed`) so child CSS pseudo-elements (`.eyebrow::before`, `.svc-row::after`) and image masks synchronize with the existing shared `IntersectionObserver` | Extend existing singleton observer cleanly; **reuse** existing observe-once logic rather than creating a second observer |
| `src/components/animations/Contours.jsx` | Viewport intersection check to pause off-screen wave animations | Add lightweight container class toggle (`contours--paused`) when outside viewport |
| `src/styles/global.css` | Hero initial keyframes/classes, `.svc-row` hairline draw rule, `.stack` mask/zoom classes, `.eyebrow::before` scale transition, `@media (hover: hover)` hover scoping | Additive animation states & hover pointer media queries only; no spacing, font, color, or layout edits |
| `src/styles/animations.css` | Keyframes for hero upward entrance, `.contours--paused` play-state rule, reduced-motion coverage for new classes | Additive keyframes and `prefers-reduced-motion` overrides only |

### 2.2 Files That Must Remain Untouched

- `src/components/animations/scrollDirection.js` — Keep untouched (lazy, zero active subscribers).
- `src/components/common/Photo.jsx` — Keep untouched (already `loading="eager"`, `decoding="sync"`, explicit aspect reservation).
- `src/components/common/Button.jsx` — Keep untouched (CSS handles `.btn` wipe/pointer scoping cleanly).
- `src/components/common/Navbar.jsx`, `Logo.jsx`, `Loader.jsx`, `Seo.jsx`, `Footer.jsx` — Keep untouched unless footer needs matching reduced-motion polish later.
- `src/App.jsx` — Keep untouched (`useLayoutEffect` instant scroll-to-top protects route changes).
- `src/data/siteContent.js`, `src/data/images.js`, `src/styles/variables.css`, `src/styles/responsive.css`, `package.json` — Keep completely untouched (no new packages, no breakpoint/token changes, no content edits).
- All inner page components (`Services.jsx`, `Emergency.jsx`, `History.jsx`, `Contact.jsx`, `Resources.jsx`, `Careers.jsx`, `NotFound.jsx`) — Out of scope for homepage animation phases, though shared enhancements in `Reveal.jsx` / `.eyebrow::before` automatically benefit them safely.

### 2.3 Potential CSS & JS Conflicts to Prevent

- **Hero Flash Conflict:** Never initialize `.hero` elements in JS after mount with an initial `opacity: 0` React state switch (which creates a 1-frame flash). CSS keyframe animations with `animation-fill-mode: both` start at frame 0 synchronously with first paint while `.hero__img` stays at `opacity: 1`.
- **`.svc-block` / `.svc-row` Border Conflict:** `.svc-row` currently draws `border-bottom: 1px solid rgba(18, 40, 61, .16)`. If replaced or layered with an animated `::after` hairline (`scaleX(0 -> 1)`), avoid double-thickness borders by transitioning `::after` instead of stacking borders, and preserve keyboard focus outline offsets.
- **`.stack .photo.b` Border & Overlap Conflict:** `.stack .photo.b` uses `border: 10px solid var(--soft)` (`--grey` inside `.sec--grey`) overlapping `.photo.a`. Masking `.photo.b` with `clip-path` must keep its border clean and avoid `overflow` clipping on `.stack`.
- **`.zoom` Overflow Conflict:** Hover scale (`scale(1.03)`) on `.stack .photo` relies on `.photo { overflow: hidden }` already present in `global.css`, so inner image scaling stays strictly clipped within frame bounds.

---

## 3. Phased Implementation Plan

---

### Phase 1 – Hero Experience

#### 1A. Hero Background Image Static Preservation
- **Homepage section & element:** Hero Section (`.hero`) background wrapper and `<img>` (`/images/david-becker-rrfdqjJWwmU-unsplash.jpg`)
- **Existing component & exact file path:** `Home` component in `src/pages/Home.jsx` (lines 33–39)
- **Existing CSS selector / class name:** `.hero`, `.hero__img`, `.hero__img::after`, `.hero__img .photo` (`src/styles/global.css` lines 593–621)
- **Current animation behavior:** Renders immediately at `opacity: 1`, `scale: 1`, with inline `background: transparent` on `.photo`, `loading="eager"`, `decoding="sync"`, and no scroll parallax.
- **Proposed animation behavior:** Keep **100% static**—do not add scale zooms, opacity fades, or scroll parallax (`useScroll`/`useTransform`) to `.hero__img`. Keeping background imagery static guarantees zero load flash while text animates gracefully over the water backdrop.
- **Recommended animation duration:** `0ms` (no transition/animation)
- **Delay and stagger timing:** None
- **Easing function:** N/A
- **Trigger condition:** Immediate static render on page load
- **Desktop behavior:** Immediate crisp presentation at `100svh`; directional gradient scrim `.hero__img::after` provides legibility immediately.
- **Tablet behavior:** Identical static background framing (`object-fit: cover; object-position: center 45%`).
- **Mobile behavior:** Identical static framing; prevents GPU overdraw on mobile first paint.
- **Performance considerations:** Eliminates initial compositor layer scaling on a full-bleed background photograph and prevents Largest Contentful Paint (LCP) delay.
- **Accessibility & reduced-motion behavior:** Completely static by default; zero motion risk.
- **Implementation priority:** **High** (preservation baseline)

#### 1B. Cinematic Hero Text, Description, CTA & Metadata Stagger
- **Homepage section & element:** Hero foreground container — `h1` (`Reliable water, built on experience.`), lead paragraph (`.lead`), button group (`.btn-row`), and 3-item trust strip (`.hero__meta`)
- **Existing component & exact file path:** `Home` component in `src/pages/Home.jsx` (lines 40–55)
- **Existing CSS selector / class name:** `.hero__in`, `.hero h1`, `.hero .lead`, `.hero .btn-row`, `.hero__meta` (`src/styles/global.css` lines 623–677)
- **Current animation behavior:** Renders statically at `opacity: 1, transform: none` on mount (prior downward/delayed Framer Motion entrance was removed during flicker remediation).
- **Proposed animation behavior:** Apply a subtle CSS keyframe upward entrance (without JS mount re-renders or scroll triggers):
  - Elements enter upward smoothly (`translate3d(0, 14px, 0)` → `translate3d(0, 0, 0)`) and fade from subtle low/zero opacity (`0` → `1`) cleanly with `animation-fill-mode: both` so CSS drives the transition on first browser paint without a React blank-frame flash.
  - Optional subtle refinement: draw `.hero__meta` top hairline (`scaleX(0 -> 1)`) via a pseudo-element synchronously with metadata text settling.
- **Recommended animation duration:** `550ms` for text and metadata; `500ms` for `.btn-row`
- **Delay and stagger timing:**
  - `h1`: `0ms` delay (begins immediately on first frame so primary title appears promptly)
  - `.lead`: `75ms` delay
  - `.btn-row`: `140ms` delay
  - `.hero__meta`: `210ms` delay (total sequence completes by `~760ms`)
- **Easing function:** `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease`)
- **Trigger condition:** Page load / component mount only (CSS keyframe runs once; **never** re-triggers on scroll).
- **Desktop behavior:** Smooth upward editorial cascade anchored at bottom-left of hero (`align-self: end`), `14–16px` travel.
- **Tablet behavior:** Identical `14px` upward cascade; staggered buttons stay aligned horizontally.
- **Mobile behavior:** Reduce travel slightly (`12px` via media query or shared compact distance) and keep delays tight (`0ms`, `60ms`, `110ms`, `160ms`) so mobile CTAs remain immediately usable.
- **Performance considerations:** Pure CSS `@keyframes` using only `opacity` and `transform: translate3d(...)`; zero Framer Motion hydration overhead on Hero, zero layout recalculation, and zero scroll listeners.
- **Accessibility & reduced-motion behavior:** Under `@media (prefers-reduced-motion: reduce)`, animations are disabled (`animation: none !important`), rendering `h1`, `.lead`, `.btn-row`, and `.hero__meta` immediately at `opacity: 1, transform: none`. Interactive focus order on `.btn-row` remains unchanged.
- **Implementation priority:** **High**

---

### Phase 2 – Homepage Content Animations

#### 2A. Services Divider Line Draw & Row Stagger
- **Homepage section & element:** Services Index (`What we do / Everything between the aquifer and your tap.`) — list hairline dividers and 5 `.svc-row` service rows (`Water well drilling` through `Out-of-water emergencies`)
- **Existing component & exact file path:** `Home` in `src/pages/Home.jsx` (lines 89–106); `Reveal` in `src/components/animations/Reveal.jsx`
- **Existing CSS selector / class name:** `.svc-list`, `.svc-row`, `.svc-row h3`, `.svc-row p`, `.svc-row .arr` (`src/styles/global.css` lines 783–819)
- **Current animation behavior:** Section heading reveals once; each `.svc-row` is wrapped in `<Reveal delay={i * 0.06} y={16}>` which performs a `16px -> 0` upward reveal (`600ms`, `0s` to `0.24s` stagger). Bottom border (`border-bottom`) appears instantly with the row opacity. Hover slides `h3` `+12px` right and moves `.arr` `(6px, -6px)`.
- **Proposed animation behavior:** Reuse the existing `Reveal.jsx` observer (`once`) to apply an active revealed class/state on `.svc-list` and each `.svc-row` so that:
  - Keep existing upward row stagger (`16px -> 0`, `550ms`, `delay: i * 55ms`).
  - Add a subtle left-to-right hairline draw (`scaleX(0 -> 1)`, `transform-origin: left`) on each row's bottom divider rule (e.g., `.svc-row::after`), creating the tactile sensation of architectural lines drafting across the page.
- **Recommended animation duration:** `550ms` row upward glide; `500ms` hairline `scaleX` draw
- **Delay and stagger timing:** Row `i`: `i * 55ms` (`0ms`, `55ms`, `110ms`, `165ms`, `220ms`); hairline draw follows `+40ms` per row
- **Easing function:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Trigger condition:** Viewport entry (`threshold: 0.01`, `rootMargin: '0px'`) via existing shared `Reveal.jsx` `IntersectionObserver` (reveal once; permanent visibility).
- **Desktop behavior:** Full 3-column `.svc-row` (`h3` | `p` | `arr`) reveals row-by-row with crisp horizontal rule sweep across `--wrap` (`max-width: 1240px`).
- **Tablet behavior:** Identical 3-column or compact responsive grid reveal (`500ms`).
- **Mobile behavior:** At `<= 860px` (2-column stacked row), keep stagger tight (`i * 45ms`, max `180ms` on row 5) and upward distance `14px` so fast mobile scrolls never wait behind delayed bottom rows.
- **Performance considerations:** `scaleX` is GPU-composited (`transform: scaleX(...)`) and causes zero layout reflow (unlike animating `width: 0 -> 100%`). Clears `will-change` after reveal completes.
- **Accessibility & reduced-motion behavior:** Under `prefers-reduced-motion: reduce`, hairlines stay at `scaleX(1)` and rows appear immediately at `opacity: 1, transform: none`. Focus outlines on `.svc-row` links remain intact.
- **Implementation priority:** **High**

#### 2B. Proud Members Individual Card Stagger
- **Homepage section & element:** Service Area / Affiliations section — `PROUD MEMBERS` 4-item emblem card grid
- **Existing component & exact file path:** `Home` in `src/pages/Home.jsx` (lines 189–200)
- **Existing CSS selector / class name:** `.proud-members`, `.proud-members__title`, `.proud-members__grid`, `.proud-members__item`, `.proud-members__item img` (`src/styles/global.css` lines 998–1050)
- **Current animation behavior:** A single outer `<Reveal delay={0.15}>` fades/glides the entire `.proud-members` heading + 4 cards simultaneously as one block. Individual `.proud-members__item` tiles lift `-2px` on hover (`0.3s`).
- **Proposed animation behavior:** Keep `.proud-members__title` revealing first, then wrap or animate each of the 4 `.proud-members__item` cards individually (reusing `Reveal.jsx` with individual delays) so each card rises `14–15px` into place in crisp left-to-right sequence and settles permanently at `opacity: 1, transform: none`.
- **Recommended animation duration:** `500ms` per card
- **Delay and stagger timing:** Heading at `0ms`; Card 0–3 staggered by `60ms` (`60ms`, `120ms`, `180ms`, `240ms`)
- **Easing function:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Trigger condition:** Viewport entry (`threshold: 0.01`, `rootMargin: '0px'`) via existing shared `IntersectionObserver` (reveal once).
- **Desktop behavior:** 4 cards in 1 row (`repeat(4, 1fr)`) cascade left-to-right smoothly.
- **Tablet behavior:** Cascades smoothly (`4` columns down to `861px`, switching to `2 × 2` at `<= 860px`).
- **Mobile behavior:** In the `2 × 2` grid (`<= 860px`), shorten stagger step to `45ms` (`45ms`, `90ms`, `135ms`, `180ms`) and `14px` travel so the 2×2 matrix resolves naturally top-left to bottom-right.
- **Performance considerations:** All 4 emblem `<img>` tags remain `loading="eager"` and `decoding="sync"` inside fixed-height (`74px` desktop / `64px` mobile) containers—preventing any image pop-in or layout shift during stagger.
- **Accessibility & reduced-motion behavior:** All 4 cards render immediately visible at `opacity: 1, transform: none` under `prefers-reduced-motion: reduce`.
- **Implementation priority:** **High**

#### 2C. Intro Collage Image Masking
- **Homepage section & element:** Intro / Company Overview (`.sec` + `.split`) — overlapping two-photo collage (`.photo.a` drill truck & crew; `.photo.b` field drilling rig)
- **Existing component & exact file path:** `Home` in `src/pages/Home.jsx` (lines 61–77); `Photo` in `src/components/common/Photo.jsx`; `Reveal` in `src/components/animations/Reveal.jsx`
- **Existing CSS selector / class name:** `.stack`, `.stack .photo.a`, `.stack .photo.b`, `.sec--grey .stack .photo.b` (`src/styles/global.css` lines 739–758)
- **Current animation behavior:** The whole `.stack` container wraps in a single `<Reveal>` (`20px -> 0`, `600ms`); `.photo.a` and `.photo.b` appear together without image mask wipe or internal scale settle, and have no hover zoom.
- **Proposed animation behavior:** Synchronized with `Reveal` viewport entry (reuse `Reveal` state / revealed class on `.stack`):
  - `.photo.a` (`4/5` primary image) reveals via an upward architectural mask (`clip-path: inset(10% 0 0 0)` → `inset(0 0 0 0)`) coupled with a subtle internal image settle (`scale(1.04)` → `scale(1)`), remaining permanently settled afterward.
  - `.photo.b` (`1/1` foreground overlapping image) enters on a slight stagger sliding gently upward (`16px -> 0`) with clean opacity/mask settle so the two-layer collage reveals its depth naturally.
  - (Optional Low Priority paired enhancement in Phase 4 / desktop polish: allow subtle `.zoom` hover scaling on `.stack .photo` under pointer media queries.)
- **Recommended animation duration:** `.photo.a`: `700ms` mask & scale settle; `.photo.b`: `600ms` entrance
- **Delay and stagger timing:** `.photo.a` at `0ms`; `.photo.b` at `140ms`; right-column `.copy` stays at `100ms` so imagery and headline harmonize cleanly.
- **Easing function:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Trigger condition:** Viewport entry (`threshold: 0.01`) via existing shared `IntersectionObserver` (reveal once; permanent visible state).
- **Desktop behavior:** Split 5:6 collage reveals base photo `.photo.a` first, then foreground square `.photo.b` anchored at bottom-right (`right: -8%; bottom: -9%`).
- **Tablet behavior:** Single-column stack below `<= 860px` preserves relative `.photo.b` inset (`right: -2%`) and reveals cleanly before the copy below.
- **Mobile behavior:** Keep mask wipe light (`clip-path: inset(8% 0 0 0)` → `0`), shorten `.photo.a` to `550ms`, `.photo.b` delay to `90ms` so the stacked collage is crisp without delaying text reading below.
- **Performance considerations:** `Photo` retains `loading="eager"`, `decoding="sync"`, and reserved CSS `aspect-ratio` (`4/5` and `1/1`). Inner `scale(1.04 -> 1)` operates solely inside `.photo { overflow: hidden }`, avoiding repainting surrounding grid geometry (`CLS = 0`). Keep `var(--navy-2)` container background intact behind decoded images.
- **Accessibility & reduced-motion behavior:** `clip-path`, `scale`, and offsets reset immediately to `inset(0)` / `scale(1)` / `transform: none` under `prefers-reduced-motion: reduce`.
- **Implementation priority:** **Medium**

#### 2D. Emergency Section Image Reveal
- **Homepage section & element:** Out-of-Water Emergency Split (`.emg`) — right-side photography (`/images/water-emer.jpg`) and left emergency copy + phone CTA
- **Existing component & exact file path:** `Home` in `src/pages/Home.jsx` (lines 109–129); `Photo` in `src/components/common/Photo.jsx`; `Reveal` in `src/components/animations/Reveal.jsx`
- **Existing CSS selector / class name:** `.emg`, `.emg__txt`, `.emg__phone`, `.emg .photo`, `.zoom` (`src/styles/global.css` lines 823–855, `src/styles/responsive.css` line 29)
- **Current animation behavior:** Left `.emg__txt` and right `<Reveal delay={0.1}><Photo ... className="zoom" /></Reveal>` use standard upward reveals; `.zoom` scales image `1.045` on hover (`1.4s`).
- **Proposed animation behavior:**
  - Left `.emg__txt`: prioritize urgent readability by revealing copy (`0ms`) and `.emg__phone` / buttons (`80ms`) rapidly upward (`15px -> 0`).
  - Right `.emg .photo`: replace generic upward box fade with a split-edge curtain mask reveal (`clip-path: inset(0 0 0 8%)` → `inset(0 0 0 0)` on desktop horizontal split; bottom-up `inset(8% 0 0 0)` on stacked mobile) paired with a gentle `scale(1.04 -> 1.0)` settle—yielding smoothly to the existing `.zoom` hover transform once settled.
- **Recommended animation duration:** `650ms` image mask & settle (`550ms` on mobile); `550ms` text reveal
- **Delay and stagger timing:** Left emergency copy `0ms`, phone/buttons `80ms`, right photo mask `80ms`
- **Easing function:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Trigger condition:** Viewport entry (`threshold: 0.01`) via existing shared `IntersectionObserver` (reveal once).
- **Desktop behavior:** Horizontal split reveals left dark navy callout and slides open the right full-bleed tap water photo cleanly from the center seam.
- **Tablet & Mobile behavior:** At `<= 860px`, CSS `order: -1` places `.emg .photo` (`min-height: 300px`) **above** `.emg__txt`. Switch mask direction to subtle bottom-up `inset(8% 0 0 0)` with `0ms` delay on mobile photo and `60ms` delay on the emergency heading below it so the phone number `(603) 428-6060` is visible almost instantaneously.
- **Performance considerations:** Be careful not to conflict `.emg .photo img` initial settle transform (`scale(1.04 -> 1)`) with `.zoom:hover img` (`scale(1.045)`): manage the reveal settle on a CSS animation or clear the initial scale class upon completion so CSS `:hover` transitions always work seamlessly afterward.
- **Accessibility & reduced-motion behavior:** `prefers-reduced-motion: reduce` disables mask and scale settle immediately; phone link `tel:+16034286060` and buttons stay focused and static.
- **Implementation priority:** **Medium**

---

### Phase 3 – Heritage and Closing Sections

#### 3A. 1936 Heritage Date Reveal
- **Homepage section & element:** History Preview Section (`.sec.sec--navy`) — monumental outlined founding year `1936` alongside `Family-owned, in New Hampshire since 1936.`
- **Existing component & exact file path:** `Home` in `src/pages/Home.jsx` (lines 149–161); `Reveal` in `src/components/animations/Reveal.jsx`
- **Existing CSS selector / class name:** `.sec--navy`, `.split--flip`, `.anchor-year` (`src/styles/global.css` lines 727–733, 891–896)
- **Current animation behavior:** `<Reveal><div className="anchor-year" aria-hidden="true">1936</div></Reveal>` performs the standard `20px -> 0`, `600ms`, `0ms` delay reveal alongside `.copy` (`0ms` delay).
- **Proposed animation behavior:** Give `.anchor-year` a slightly slower, poised letterpress-style upward entrance (`16px -> 0`, slightly staggered after the heading copy) with **no numeric counting animation** (`1936` remains static typography so heritage authority is preserved).
- **Recommended animation duration:** `700ms`
- **Delay and stagger timing:** Left/ordered `.copy` reveals at `0ms`; `.anchor-year` (`1936`) reveals at `120ms`
- **Easing function:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Trigger condition:** Viewport entry via existing shared `Reveal.jsx` `IntersectionObserver` (reveal once; permanent visibility).
- **Desktop behavior:** `.split--flip` places `1936` (`clamp(120px, 24vw, 360px)`) prominently alongside history copy; staggered `120ms` entrance frames the copy first and lets the architectural year settle in behind/beside it.
- **Tablet & Mobile behavior:** At `<= 860px`, `.split--flip` reorders first-child (`order: 0`), stacking cleanly; keep `.anchor-year` reveal `550ms`, `80ms` delay, `14px` upward motion.
- **Performance considerations:** Animating opacity + `translate3d` on a single text node (`-webkit-text-stroke: 1px`) is trivial GPU cost; remains `transform: none` after `820ms`.
- **Accessibility & reduced-motion behavior:** `aria-hidden="true"` preserved on decorative `1936`; immediate full visibility under `prefers-reduced-motion: reduce`.
- **Implementation priority:** **Medium**

#### 3B. Eyebrow Line Animation
- **Homepage section & element:** Section eyebrow horizontal accents across homepage sections (`Contoocook Artesian Well Company`, `What we do`, `Out-of-water emergency`, `Why ForWater`, `Our history`, `Service area`)
- **Existing component & exact file path:** Applied automatically wherever `.eyebrow` sits inside `<Reveal>` across `src/pages/Home.jsx` (and inner pages); styled in `src/styles/global.css`
- **Existing CSS selector / class name:** `.eyebrow`, `.eyebrow::before` (`src/styles/global.css` lines 103–127)
- **Current animation behavior:** `.eyebrow::before` is a static `34px × 1px` horizontal line (`opacity: 0.6`) that fades in passively with its parent `<Reveal>`.
- **Proposed animation behavior:** Synchronize `.eyebrow::before` with parent `<Reveal>` entering `'revealing'` / `'settled'` states so the `34px` rule extends outward from left (`transform: scaleX(0)` → `scaleX(1)`, `transform-origin: left`) while the eyebrow text and `h2` glide upward cleanly.
- **Recommended animation duration:** `450ms`
- **Delay and stagger timing:** `100ms` after the parent `<Reveal>` begins revealing (so the rule draws in smoothly as the section heading settles)
- **Easing function:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Trigger condition:** Tied directly to parent `Reveal.jsx` reveal class/state (`IntersectionObserver` once)—requires **zero extra observers**.
- **Desktop behavior:** Draws cleanly from left edge to meet the tracked uppercase eyebrow text (`letter-spacing: 0.18em`).
- **Tablet & Mobile behavior:** Identical `450ms` hairline draw (`transform: scaleX`), crisp on high-DPI mobile screens.
- **Performance considerations:** Uses `transform: scaleX(...)` on a tiny `34px × 1px` pseudo-element—zero layout reflow, zero extra DOM nodes, and zero JS observers. Ensure `Reveal` applies an explicit revealed marker class or preserves settled state so the line stays `scaleX(1)` permanently (even on `.reasons__sticky`!).
- **Accessibility & reduced-motion behavior:** Decorative CSS `::before` pseudo-element; under `prefers-reduced-motion: reduce` (or when `Reveal` settles immediately above the fold), `transform: scaleX(1)` renders instantly without motion.
- **Implementation priority:** **Medium**

#### 3C. Final CTA Entrance Refinement
- **Homepage section & element:** Final CTA band (`.sec.sec--navy.cta`) — heading (`Let's get your water flowing.`), lead paragraph, and `Contact our team` aqua CTA button
- **Existing component & exact file path:** `Home` in `src/pages/Home.jsx` (lines 203–214); `Reveal` in `src/components/animations/Reveal.jsx`
- **Existing CSS selector / class name:** `.sec--navy.cta`, `.cta .wrap`, `.cta .h-xl` (`src/styles/global.css` lines 1053–1067)
- **Current animation behavior:** Heading uses `<Reveal>` (`delay: 0`, `20px -> 0`); paragraph and button share one `<Reveal delay={0.1}>`.
- **Proposed animation behavior:** Refine into a calm three-beat closing rhythm (headline → lead text → aqua button, or tighter `18px -> 0` headline at `0ms` followed by copy/CTA at `100ms`), paired with an optional subtle top hairline accent on `.cta` if desired—preserving bottom-of-page visibility guarantees.
- **Recommended animation duration:** `600ms` headline; `550ms` copy and CTA button
- **Delay and stagger timing:** `h2` (`0ms`), lead copy + CTA (`100ms`, or copy `80ms` / button `150ms`)
- **Easing function:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Trigger condition:** Viewport entry (`threshold: 0.01`, `rootMargin: '0px'`) via existing shared `Reveal.jsx` `IntersectionObserver` (reveal once).
- **Desktop behavior:** `.cta .wrap` flex alignment (`justify-content: space-between; align-items: flex-end`) frames headline on left and CTA block on right cleanly.
- **Tablet & Mobile behavior:** Stacks vertically; keep total delay `<= 120ms` so mobile visitors reaching bottom CTA can tap `Contact our team` immediately without waiting.
- **Performance considerations:** Uses existing `Reveal.jsx` observer; because `rootMargin: '0px'` and `threshold: 0.01` are enforced, bottom-edge scroll stops always trigger the final CTA reliably.
- **Accessibility & reduced-motion behavior:** Full visibility immediately under `prefers-reduced-motion: reduce`; aqua button retains high contrast and `:focus-visible` ring.
- **Implementation priority:** **Medium**

---

### Phase 4 – Performance and Mobile Optimization

#### 4A. Off-Screen Contours Animation Optimization
- **Homepage section & element:** All 4 `<Contours />` background wave instances on the homepage (`.emg__txt`, History Preview `.sec--navy`, Final CTA `.sec--navy.cta`, and `Footer`)
- **Existing component & exact file path:** `Contours` in `src/components/animations/Contours.jsx` (lines 1–23); styles in `src/styles/animations.css` (lines 1–140) and `src/styles/global.css` (lines 705–717)
- **Current animation behavior:** Renders 9 infinitely animating SVG `<g class="contours__layer">` paths + 1 macro `.contours__g` (`drift`) per instance (40 concurrent infinite CSS `transform` layers on Home), running continuously even when outside the viewport.
- **Proposed animation behavior:** Add an `IntersectionObserver` toggle on `<Contours />` (reusing the same lightweight observer pattern cleanly or one per `<Contours>` mount with `rootMargin: '150px 0px'`) that applies `.contours--paused` when a section is outside the viewport and removes it when near/inside the viewport, setting `animation-play-state: paused` on `.contours__g` and `.contours__layer` while off-screen. Optionally reduce active animated layers on `<= 768px` mobile (`wave-calm` only on alternating layers `--0, --2, --4, --6, --8`) while keeping all 9 visual SVG strokes drawn statically.
- **Recommended animation duration:** Keep existing smooth ambient cycles (`24s–42s`, `drift` `10s`) when active; `0ms` instant play/pause state switch off-screen.
- **Delay and stagger timing:** Existing staggered negative delays (`-6s` to `-32s`) preserved untouched.
- **Easing function:** Existing sinusoidal `cubic-bezier(0.45, 0.05, 0.55, 0.95)` / `(0.42, 0, 0.58, 1)` preserved untouched.
- **Trigger condition:** Viewport proximity (`rootMargin: '150px 0px'`) toggles active animation playback (`paused` vs `running`).
- **Desktop behavior:** Up to 1–2 visible `<Contours />` regions animate smoothly at 60fps while off-screen bands stay paused.
- **Tablet & Mobile behavior:** Cuts concurrent mobile GPU compositor layers by ~75% during normal scrolling, improving scroll frame pacing and battery life without altering visual appearance.
- **Performance considerations:** Prevents 40 idle SVG layers from holding permanent compositor memory across long pages. Visually seamless because waves start moving `150px` before entering view.
- **Accessibility & reduced-motion behavior:** `@media (prefers-reduced-motion: reduce)` in `animations.css` continues to set `animation: none !important; transform: none !important;` unconditionally. (`aria-hidden="true"` stays on `<svg>`).
- **Implementation priority:** **Medium** (High performance impact on mobile)

#### 4B. Touch-Device Hover Behavior Isolation
- **Homepage section & element:** Interactive hover elements — `.btn`, `.svc-row`, `.zoom` photos (`.emg` + optional `.stack`), and `.proud-members__item`
- **Existing component & exact file path:** CSS rules in `src/styles/global.css` (lines 195–238, 580–583, 813–819, 1036–1041)
- **Current animation behavior:** Hover rules apply globally across all devices (`:hover`), which can leave a tapped `.svc-row` shifted `+12px` or `.proud-members__item` lifted `-2px` stuck in hover state on iOS/Android touchscreens until another element is tapped.
- **Proposed animation behavior:** Wrap purely visual hover animations (`.btn:hover::before`, `.btn:hover .btn__arrow`, `.svc-row:hover h3`, `.svc-row:hover .arr`, `.zoom:hover img`, `.proud-members__item:hover`) inside `@media (hover: hover) and (pointer: fine)` while keeping clean `:active` touch feedback (`scale(0.985)` or instant background highlight, `120ms`).
- **Recommended animation duration:** Existing hover durations (`0.3s–1.4s`) on desktop; instant/fast (`120ms`) `:active` tap feedback on touch.
- **Delay and stagger timing:** `0ms`
- **Easing function:** `var(--ease)` (`cubic-bezier(.22, 1, .36, 1)`)
- **Trigger condition:** Pointer hover on mouse/trackpad devices only (`@media (hover: hover) and (pointer: fine)`).
- **Desktop behavior:** Identical rich hover feedback (button fill wipe, arrow slides, service title slide, photo zoom, badge lift).
- **Tablet & Mobile behavior:** Eliminates sticky post-tap transforms on touchscreens while preserving crisp `:active` press response.
- **Performance considerations:** Avoids pointless hover transition scheduling on touch scroll taps.
- **Accessibility & reduced-motion behavior:** Preserve `:focus-visible` outlines independently of `@media (hover: hover)` so keyboard users always see clear focus rings on every device.
- **Implementation priority:** **Low** (High polish for mobile UX)

#### 4C. Reduced-Motion Support Verification & Hardening
- **Homepage section & element:** All animated homepage elements (Hero keyframe entrance, `Reveal.jsx` transitions, `::before`/`::after` rule draws, image masks, `Contours`, map `.pin`, hover zooms)
- **Existing component & exact file path:** `src/components/animations/Reveal.jsx` (lines 72–79), `src/styles/animations.css` (lines 137–140)
- **Current animation behavior:** `Reveal.jsx` skips offsets/transitions when `prefers-reduced-motion: reduce` matches; `animations.css` sets `.001ms` duration and disables `.contours` animations.
- **Proposed animation behavior:** Extend `@media (prefers-reduced-motion: reduce)` in `animations.css` / `global.css` to explicitly force any newly added Phase 1–3 CSS classes (Hero entrance keyframes, `.svc-row::after` hairline, `.eyebrow::before` scale, `.stack`/`.emg` `clip-path` masks and initial photo `scale`) to `opacity: 1 !important`, `transform: none !important`, `clip-path: none !important`, `animation: none !important`, `transition: none !important`.
- **Trigger condition:** OS / browser `prefers-reduced-motion: reduce` setting.
- **Desktop / Tablet / Mobile behavior:** Zero movement across all viewports; immediate full contrast and static layout stability.
- **Performance considerations:** Eliminates all animation timers and compositor frames when reduced motion is enabled.
- **Accessibility & reduced-motion behavior:** Meets WCAG 2.1 Success Criterion 2.3.3 (Animation from Interactions).
- **Implementation priority:** **High** (mandatory alongside Phase 1)

#### 4D. Animation Performance & Regression Verification Plan
- **Targets:** `Home.jsx`, `Reveal.jsx`, `Contours.jsx`, all 7 routes (`/` through `/careers`) across `1440px`, `1280px`, `768px`, and `390px`
- **Verification Protocol After Any Future Implementation Phase:**
  1. **Zero Flicker & Load Blink Check:** Sample computed `opacity` on Hero elements and background image across first `0ms–800ms` of cold load and route navigation (`<ScrollToTop>`).
  2. **Permanent Visibility Check:** Scroll down incrementally (`scrollTo`) AND jump directly (`0 -> maxY`) on every viewport; confirm every revealed container hits `opacity === '1'` and `transform === 'none'` (and `clip-path: none`), then scroll back up to `0` sampling every `250px` to verify **zero opacity drops** and **zero reverse animations**.
  3. **Sticky Pin Check:** Confirm `.reasons__sticky` stays pinned smoothly between top and bottom of `.reasons` on desktop (`>= 861px`) with no ancestor `transform` blocking sticky behavior.
  4. **Layout Shift & FPS Check:** Measure `CLS = 0` via Chrome Performance / `PerformanceObserver` (`layout-shift`), confirm zero `naturalWidth === 0` images, and verify off-screen `<Contours />` pause cleanly via `getComputedStyle(el).animationPlayState === 'paused'`.
- **Implementation priority:** **High** (gate before merging each phase)

---

## 4. Final Recommendation Summary

### 4.1 Recommended Implementation Order
1. **Step 1 — Phase 1 (`1A` + `1B`) + `4C` Baseline:** Implement Hero static background preservation + CSS-keyframe Hero text stagger with `prefers-reduced-motion` rules.
2. **Step 2 — Phase 2 (`2A` + `2B` + `2C` + `2D`):** Add Services divider line draw, Proud Members 4-card stagger, Intro collage mask reveal, and Emergency image split reveal.
3. **Step 3 — Phase 3 (`3A` + `3B` + `3C`):** Add `.eyebrow::before` line draw, refined `1936` `.anchor-year` timing, and Final CTA closing cadence.
4. **Step 4 — Phase 4 (`4A` + `4B` + `4D`):** Optimize off-screen `<Contours />` playback, isolate touch hover states in `@media (hover: hover)`, and run the full multi-viewport headless Chrome verification suite.

### 4.2 Highest-Priority Animations
- **Priority 1:** Hero Text, CTA & Metadata Upward Stagger (`1B`) — First impression above the fold.
- **Priority 2:** Services Divider Line Draw & Row Stagger (`2A`) — Signature architectural interaction in the core service directory.
- **Priority 3:** Proud Members Individual Card Stagger (`2B`) — Elevates trust credentials cleanly from static block to curated sequence.
- **Priority 4:** Reduced-Motion & Permanent-Visibility Verification (`4C` / `4D`) — Protects accessibility and prevents regression of prior scroll-flicker bugs.

### 4.3 Estimated Complexity

| Scope | Complexity | Rationale |
|---|---|---|
| **Phase 1 (Hero Experience)** | **Low** | Pure CSS keyframe choreography + minimal class additions in `Home.jsx`; no JS observers required. |
| **Phase 2 (Homepage Content)** | **Medium** | Coordinates `Reveal.jsx` child hooks (`is-revealed`) with `clip-path` masks and CSS stagger delays while protecting `.photo` hover `.zoom` and `CLS = 0`. |
| **Phase 3 (Heritage & Closing)** | **Low** | Small CSS rules on `.eyebrow::before` and reveal timing adjustments on `.anchor-year` / `.cta`. |
| **Phase 4 (Perf & Mobile Polish)** | **Low–Medium** | Adding viewport pause observer in `Contours.jsx` and wrapping existing hover selectors cleanly in `@media (hover: hover)`. |
| **Overall Project Effort** | **Low–Medium** | Clean modular architecture already exists (`Reveal.jsx` singleton observer, `--ease` token, reserved image ratios); zero new libraries needed. |

### 4.4 Potential Risks & Mitigations

| Risk | Why It Could Happen | Mitigation in Plan |
|---|---|---|
| **Hero 1-frame blank blink on load** | Switching `opacity: 0 -> 1` via JS `useEffect` after first paint | Use pure CSS `@keyframes` with `animation-fill-mode: both` on `.hero__in` text and keep `.hero__img` completely static. |
| **`.reasons__sticky` stops sticking** | Ancestor `Reveal` retaining `transform: translate3d(0,0,0)` or `will-change: transform` | Keep `Reveal` Phase `'settled'` explicitly clearing `transform: none` and removing `will-change`. |
| **Image mask reveal clashes with `.zoom` hover** | Animating `transform: scale(...)` directly on `<img>` while `.zoom:hover img` also targets `transform` | Run mask `clip-path` on `.photo` wrapper and scale settle via a one-shot CSS `@keyframes` on `img` (or separate wrapper) that yields cleanly when finished. |
| **Touch hover stickiness on mobile** | Unscoped `:hover` transforms remaining active after tap | Gate visual hover transforms inside `@media (hover: hover) and (pointer: fine)`. |
| **Slow reveal chains on fast mobile scroll** | Cumulative stagger delays > 300ms hiding cards briefly | Cap mobile stagger steps at `40–50ms` (total sequence `<= 180–220ms`) and use `rootMargin: '0px'`, `threshold: 0.01`. |

### 4.5 Final Pre-Approval & Implementation Checklist

- [ ] Approve Phase 1 Hero text entrance timing (`0ms / 75ms / 140ms / 210ms`, `14px` upward, static water image).
- [ ] Approve Phase 2 `.svc-row` hairline draw, `PROUD MEMBERS` 4-card cascade, Intro `.stack` masking, and Emergency image split reveal.
- [ ] Approve Phase 3 `1936` `.anchor-year` subtle settle (no counting numbers), `.eyebrow::before` line draw, and Final CTA cadence.
- [ ] Approve Phase 4 `<Contours />` off-screen pause optimization and `@media (hover: hover)` hover isolation.
- [ ] Confirm **Reveal-Once Guarantee** remains untouched across all pages (`opacity: 1, transform: none` permanently after reveal; never re-hide on scroll up/down).
- [ ] Confirm `prefers-reduced-motion: reduce` test passes before marking implementation complete.
- [ ] Run `npm run build` and multi-viewport Chrome CDP audit (`1440px`, `1280px`, `768px`, `390px`) across all routes after each approved phase.
