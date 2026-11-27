# ForWater Homepage Animation Recommendations

**Project:** ForWater — Contoocook Artesian Well Company  
**Prepared:** 2026-11-27  
**Design Identity Baseline:** Cormorant Garamond serif headings, Lato body typography, vintage New Hampshire family-owned heritage since 1936, palette (`#12283D` navy, `#19364B` navy-2, `#F8FAF9` soft white, `#F0F3F2` light grey, `#A9D6D2` aqua, `#788994` slate).

> **Important Distinction:** This document clearly separates **(A) Existing Animations** already implemented in the codebase from **(B) Newly Recommended Animations / Refinements** proposed for future implementation. No source files were modified during this audit.

---

## 1. Guiding Animation Principles for ForWater

1. **Editorial Restraint Over Flashiness:** Every motion should feel like heavy paper settling or calm groundwater rising—smooth deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`), zero bouncy springs, zero 3D flips, zero distracting continuous motion on text.
2. **One Scroll Reveal Direction Only (Upward, Once):** Elements entering from below glide subtly upward (`14px–22px` → `0`) and transition `opacity: 0 → 1` **once**. Once revealed, elements settle at `opacity: 1` and `transform: none` permanently. Scrolling down or scrolling back up must **never** hide, reverse, or animate elements downward.
3. **Zero Layout Shift (CLS = 0) & Zero Flicker:** Reserve exact `aspect-ratio` on all photo frames, avoid lazy-decode stalls on page photography, and never hide above-the-fold text behind blank frames.
4. **GPU-Composited Properties Only:** Animate only `opacity`, `transform` (`translate3d`, `scale`, `scaleX`), and `clip-path`, clearing `will-change` after completion.

---

## 2. Evaluation of Animation Candidates

| Animation Type | Verdict | Status (Existing vs New) | Priority | Target Homepage Section(s) |
|---|---|---|---|---|
| **Cinematic hero text entrance** | **Recommend** (gentle, non-blinking) | **New** | **High** | `.hero__in` (Headline, lead, CTAs, hero metadata bar) |
| **Smooth heading and paragraph reveals** | **Keep & Refine** (already stabilized) | **Existing** (`Reveal.jsx`) | **High** | All below-the-fold sections (`.sec`, `.emg`, `.reasons`, `.cta`, `.footer`) |
| **Staggered service card/row entrance** | **Keep & Enhance** (add subtle hairline rule draw) | **Existing + New Enhancement** | **High** | `.svc-list` (`.svc-row` 1–5) & `.proud-members__grid` (4 badges) |
| **Image masking and reveal animations** | **Recommend** | **New** | **Medium** | Intro `.stack` (`.photo.a`, `.photo.b`) & `.emg .photo` |
| **CTA section reveal** | **Enhance** (tighten heading → copy/CTA cadence) | **Existing + New Refinement** | **Medium** | `.sec--navy.cta` |
| **Scroll-triggered section accents** | **Recommend** (eyebrow rule & `1936` watermark) | **New** | **Medium** | `.eyebrow::before` lines & `.anchor-year` (`1936`) |
| **Smooth section transitions** | **Recommend** (rhythmic reveal spacing, no cross-fades) | **New Refinement** | **Medium** | Section boundaries across `.sec` / `.sec--grey` / `.sec--navy` |
| **Elegant image hover zoom** | **Expand** (extend `.zoom` to intro collage) | **Existing (`.emg`) + New (`.stack`)** | **Low** | Intro `.stack .photo.a` & `.photo.b` (desktop pointer only) |
| **Smooth button hover interactions** | **Keep & Guard for Touch** | **Existing** (`.btn`, `.svc-row`) | **Low** | All `.btn` elements & `.svc-row` (`@media (hover: hover)`) |
| **Subtle image parallax** | **Optional / Desktop Micro-Depth Only** | **New (Optional)** | **Low** | `.stack .photo.b` small foreground photo only (skip `.hero__img` parallax) |
| **Testimonial card entrance** | **Conditional** (only if testimonial added to Home) | **New (Conditional)** | **Low** | Future homepage testimonial band (not currently on `/`) |
| **Animated statistics counters** | **Do Not Add** | N/A | — | *None* (no stats metrics exist on Home; `1936` is a date, not a counter) |
| **Subtle announcement marquee** | **Do Not Add** | N/A | — | *None* (clashes with calm heritage tone and emergency CTA clarity) |

---

## 3. Detailed Animation Specifications by Homepage Section

### 3.1 Hero Section (`.hero`) — **NEW**
- **Target Elements:** `.hero h1`, `.hero .lead`, `.hero .btn-row`, `.hero__meta` (3 items: `Henniker, NH`, `Since 1936`, `(603) 428-6060`), and `.hero__img`.
- **Distinction:** Currently `.hero` is 100% static on load (previous scale/opacity/scroll-parallax code was removed to fix load flicker and downward scroll jitter).
- **Recommended Animation:** **Gentle Cinematic Text Entrance (Upward Settle)**
  - Keep `.hero__img` **completely static** (`opacity: 1`, `scale: 1`, no background darkening or scroll parallax) so the background water photograph paints instantaneously without blinking.
  - Keep `h1` readable right away or start a fast, short upward glide (`translateY(14px -> 0)`, `opacity: 0.01 -> 1` or `0 -> 1` triggered immediately on first animation frame with **zero initial pause delay**):
    - `h1`: `delay: 0ms`, `duration: 550ms`, `translateY(16px -> 0)`
    - `.lead`: `delay: 80ms`, `duration: 550ms`, `translateY(14px -> 0)`
    - `.btn-row`: `delay: 150ms`, `duration: 500ms`, `translateY(12px -> 0)`
    - `.hero__meta`: `delay: 220ms`, `duration: 550ms`, top border hairline draws left-to-right (`scaleX(0 -> 1)` optional) as text settles upward (`12px -> 0`).
  - **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Trigger:** Once on initial mount (never triggered on scroll). Immediately skipped under `prefers-reduced-motion`.
- **Why It Helps:** Gives the first screen quiet craft and hierarchy—guiding the eye from headline → subtitle → action buttons → trust bar—without delaying readability or flashing the water photo.
- **Mobile Suitability:** Yes. Total cascade finishes in `< 770ms` and uses short `12–16px` upward travel so mobile users can tap CTAs immediately.
- **Priority:** **High**

---

### 3.2 Intro / Company Overview Collage (`.sec` + `.stack`) — **NEW IMAGE MASKING + HOVER ZOOM**
- **Target Elements:** `.stack .photo.a` (main crew photo), `.stack .photo.b` (overlapping rig square photo), and right-column `.copy` (`Your water. Our expertise.`).
- **Distinction:** `<Reveal>` upward fade already exists on `.stack` and `.copy`. Image masking, staggered foreground card entrance, and hover zoom on `.stack` photos are **newly recommended**.
- **Recommended Animations:**
  1. **Architectural Photo Mask Reveal (`.photo.a` & `.photo.b`):**
     - On upward scroll trigger: `.photo.a` reveals with a soft upward curtain wipe (`clip-path: inset(10% 0 0 0)` → `inset(0 0 0 0)`) paired with a subtle inner photo settle (`scale(1.04 -> 1.0)`), `duration: 700ms`, `delay: 0ms`.
     - `.photo.b` (overlapping inset card) enters slightly later (`delay: 140ms`, `duration: 600ms`) sliding gently upward (`18px -> 0`) so the layered collage reads cleanly as two distinct photographs.
  2. **Refined Hover Zoom on `.stack` Photos (Desktop Pointer Only):**
     - Add subtle hover zoom (`scale(1.03)`, `duration: 900ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) scoped under `@media (hover: hover) and (pointer: fine)` to match `.emg .photo`.
  3. **Optional Desktop-Only Foreground Micro-Depth (Low Priority):**
     - Optionally offset `.photo.b` by `±8px` subtly or skip scroll parallax altogether in favor of static layered framing (recommended: keep scroll clean with the reveal only).
- **Trigger:** Once via shared `IntersectionObserver` (`threshold: 0.01`, `rootMargin: '0px'`); hover zoom on desktop pointer hover.
- **Why It Helps:** Elevates the overlapping photo stack from a flat block into an intentional editorial showcase, highlighting the vintage crew and modern drilling rig cleanly.
- **Mobile Suitability:** Mask reveal is suitable on mobile (`clip-path` + `opacity`/`transform` are fast); hover zoom must be disabled on touch devices via `@media (hover: hover)`.
- **Priority:** **Medium** (Mask Reveal) / **Low** (Hover Zoom & Micro-Depth)

---

### 3.3 Services Index (`.sec.sec--grey` + `.svc-list`) — **EXISTING STAGGER + NEW HAIRLINE DRAW**
- **Target Elements:** `.svc-list` heading + 5 `.svc-row` items (`Water well drilling`, `Pump systems`, `Hydrofracturing`, `Water testing and filtration`, `Out-of-water emergencies`).
- **Distinction:** Individual staggered `<Reveal delay={i * 0.06} y={16}>` on `.svc-row` and hover shift (`h3` right `12px`, arrow `(6px, -6px)`) are **existing**. Adding subtle hairline rule drawing and background hover tint are **new refinements**.
- **Recommended Animations:**
  1. **Keep Existing Upward Row Stagger:** Keep `16px -> 0`, `550–600ms`, `delay: i * 55ms` (capped so all 5 rows settle briskly).
  2. **New Subtle Hairline Border Reveal:** Animate each `.svc-row` bottom rule (via `::after` `transform: scaleX(0 -> 1)`, `transform-origin: left`) over `500ms` staggered by `i * 55ms`, creating the crisp feel of architectural blueprint lines drawing into place.
  3. **Keep Hover Interaction (with Pointer Guard):** Preserve `h3` `translateX(12px)` and arrow diagonal movement (`0.5s`), wrapped in `@media (hover: hover) and (pointer: fine)`.
- **Trigger:** Once on scroll reveal; hover on pointer devices.
- **Why It Helps:** Reinforces the editorial list design and gives clear interactive feedback across all 5 core services without card bloat.
- **Mobile Suitability:** Yes. Keep `delay` tight (`40–55ms` step) so fast mobile scrolling reveals all 5 items promptly without waiting.
- **Priority:** **High**

---

### 3.4 Out-of-Water Emergency Split (`.emg`) — **EXISTING CONTOURS/ZOOM + NEW SPLIT MASK**
- **Target Elements:** `.emg__txt` (navy emergency callout + phone + CTAs) and `.emg .photo` (`/images/water-emer.jpg`).
- **Distinction:** `<Contours />`, `<Reveal>`, and `.zoom` photo hover (`1.045` scale over `1.4s`) are **existing**. Photo mask entrance and subtle phone link focus/underline polish are **new**.
- **Recommended Animations:**
  1. **Left Copy Stagger:** Headline + paragraph (`delay: 0ms`, `550ms`, `16px -> 0`) followed immediately by `.emg__phone` & `.btn-row` (`delay: 100ms`, `550ms`) so the emergency phone number `(603) 428-6060` catches attention immediately.
  2. **Right Image Split Mask Reveal:** `.emg .photo` reveals smoothly (`clip-path: inset(0 0 0 8%) -> inset(0 0 0 0)` + inner `scale(1.04 -> 1.0)` over `700ms`, `delay: 80ms`) on desktop horizontal split, switching cleanly to bottom-up `inset(8% 0 0 0)` or plain upward glide on mobile (`<= 860px` stacked layout).
  3. **Keep Background `<Contours />` & Hover `.zoom`.**
- **Why It Helps:** Emergency callers are stressed; crisp, rapid prioritization of `(603) 428-6060` without slow delays keeps usability primary while making the 50/50 split feel cohesive.
- **Mobile Suitability:** Yes (on mobile `.emg .photo` moves above text via `order: -1`; keep mask/upward reveal fast at `500–550ms` with `0ms` delay on the emergency copy directly below it).
- **Priority:** **Medium**

---

### 3.5 Why ForWater / Reasons (`.sec` + `.reasons`) — **EXISTING REVEALS + NEW EYEBROW RULE ACCENT**
- **Target Elements:** `.reasons__sticky` (`A water company you can call by name.`) and 4 `.reason` rows.
- **Distinction:** Upward `<Reveal delay={i * 0.08} y={16}>` on `.reason` items and sticky positioning are **existing**. Sticky safety guard and eyebrow rule animation are **new**.
- **Recommended Animations:**
  1. **Keep Existing Upward Reveal Cadence:** `16px -> 0`, `550ms`, `delay: i * 70ms`.
  2. **New Eyebrow Line Extension (Site-wide accent):** On reveal, `.eyebrow::before` (the 34px horizontal line before section eyebrows) extends smoothly (`scaleX(0 -> 1)`, `transform-origin: left`, `450ms`, `delay: 100ms`).
  3. **Critical Sticky Guard:** `.reasons__sticky` must settle strictly to `transform: none` and `will-change: auto` immediately after its initial reveal (`delay: 0ms`, `550ms`) so desktop sticky pinning (`top: 120px`) stays rock-solid.
- **Mobile Suitability:** Yes (`.reasons__sticky` becomes `position: static` at `<= 860px`, so standard upward reveals flow naturally in 1-column order).
- **Priority:** **Medium**

---

### 3.6 History Preview (`.sec.sec--navy`) — **REFINED WATERMARK REVEAL**
- **Target Elements:** Copy block (`Family-owned, in New Hampshire since 1936.`), `Discover our history` button, and monumental `1936` `.anchor-year`.
- **Distinction:** `<Contours />` and `<Reveal>` are **existing**. Staging the `1936` architectural watermark separately is **new**.
- **Recommended Animations:**
  - **Refined `1936` Watermark Reveal (No Counting Numbers):** Reveal `.anchor-year` slightly slower and calmer (`opacity: 0 -> 1`, `translateY(14px -> 0)`, `duration: 700ms`, `delay: 120ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
  - **Do NOT add a number-counting animation (`0 -> 1936`)** — `1936` is a historic founding year, not a KPI statistic; counting up looks out of place on a traditional architectural watermark.
- **Mobile Suitability:** Yes.
- **Priority:** **Medium**

---

### 3.7 Service Area & Proud Members (`.sec` + `.area` + `.proud-members`) — **EXISTING MAP PIN + NEW BADGE STAGGER**
- **Target Elements:** `.area__map` (map + Henniker `.pin`), right copy, and `.proud-members__grid` (4 emblem tiles).
- **Distinction:** Map `.pin` pulse (`3.4s infinite`), `.proud-members__item:hover` (`-2px` lift), and single outer `<Reveal>`s are **existing**. Map label reveal and staggered 4-badge cascade are **new**.
- **Recommended Animations:**
  1. **Map Marker Entry:** Keep existing `@keyframes ping` on Henniker dot; pair with a quiet `200ms` delayed fade-in on the `"Henniker"` SVG label (`opacity: 0 -> 1`, `450ms`) when `.area__map` enters view.
  2. **Staggered `PROUD MEMBERS` Emblem Grid:** Instead of revealing all 4 emblem cards in one flat block, stagger the 4 `.proud-members__item` cards individually (`14px -> 0`, `500ms`, `delay: i * 60ms` on desktop 4-col, `i * 50ms` on mobile 2×2).
- **Why It Helps:** Gives visual weight to the 4 industry certifications/service emblems without overwhelming the section.
- **Mobile Suitability:** Yes (`2 × 2` grid staggers smoothly left-to-right, top-to-bottom within `650ms` total).
- **Priority:** **High** (Badge stagger completes the homepage rhythm cleanly)

---

### 3.8 Final CTA (`.sec.sec--navy.cta`) & Footer (`.footer`) — **REFINED CLOSING CADENCE**
- **Target Elements:** `.cta h2` (`Let's get your water flowing.`), `.cta p`, `.cta .btn`, and `.footer` 4 columns.
- **Distinction:** `<Reveal>` and `<Contours />` are **existing**. Micro-refining CTA headline → action timing is **new refinement**.
- **Recommended Animations:**
  - Reveal `.cta h2` cleanly (`18px -> 0`, `600ms`, `delay: 0ms`), followed by paragraph + button (`14px -> 0`, `550ms`, `delay: 100ms`).
  - Keep `.footer` 4-column reveal cadence (`0ms`, `60ms`, `120ms`, `180ms`) with upward `15px` offset, ensuring `rootMargin: '0px'` triggers reliably even on bottom-edge scroll stops.
- **Priority:** **Medium**

---

### 3.9 Not Recommended / Conditional Items
- **Animated Statistics Counters:** **Do Not Add.** No numerical stats exist on the homepage (only the founding year `1936` and phone `(603) 428-6060`).
- **Announcement Marquee:** **Do Not Add.** Continuous horizontal scrolling tickers clash with ForWater's dignified heritage aesthetic and distract from primary emergency phone calls.
- **Testimonial Card Entrance (Conditional):** Currently no testimonial exists on the homepage (Dave Benson's testimonial is on `/careers`). If a testimonial section is added to the homepage in the future, apply a single calm upward card reveal (`18px -> 0`, `600ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) with `120ms` delayed author attribution fade (`John/Dave Name, Town NH`).

---

## 4. Recommended Implementation Order

Execute improvements incrementally in four focused phases:

1. **Phase 1 — High Priority (Hero & Staggered Lists):**
   - Add gentle, flicker-free Hero text/CTA/meta entrance choreography on `.hero__in` (keeping `.hero__img` static and eager).
   - Refine `.svc-list` hairline draws and convert `.proud-members__grid` from single-block reveal to 4-item staggered reveal.
2. **Phase 2 — Medium Priority (Image Masks & Editorial Accents):**
   - Add photo reveal masking (`clip-path` + inner `scale(1.04 -> 1.0)`) on Intro `.stack` (`.photo.a`, `.photo.b`) and `.emg .photo`.
   - Add `.eyebrow::before` line extension (`scaleX(0 -> 1)`) and refined `1936` `.anchor-year` entrance + `.cta` closing rhythm.
3. **Phase 3 — Low Priority & Polish (Desktop Hover & Efficiency):**
   - Extend `.zoom` hover scaling (`1.03`) to `.stack` photos on pointer devices and scope hover rules in `@media (hover: hover) and (pointer: fine)`.
   - Pause off-screen `<Contours />` SVG wave animations when outside the viewport via `IntersectionObserver`.
4. **Phase 4 — Cross-Route Verification:**
   - Test cold load, slow-3G image decode, upward scroll, downward scroll, hash jumps, and `prefers-reduced-motion` on `1440px`, `1280px`, `768px`, and `390px`.

---

## 5. Responsive Considerations (Desktop, Laptop, Tablet, Mobile)

| Viewport | Travel Distance | Duration | Stagger Step | Special Adjustments |
|---|---|---|---|---|
| **Desktop / Laptop (`>= 861px`)** | `16–22px` upward | `550–700ms` | `60–80ms` | Pointer hover zoom & arrow slides enabled via `@media (hover: hover)`; keep `.reasons__sticky` free of post-reveal `transform`. |
| **Tablet (`769px–860px`)** | `16–18px` upward | `500–600ms` | `50–60ms` | Stacked 1-column splits reveal sequentially top-to-bottom; `.emg .photo` reorders above text cleanly. |
| **Mobile (`<= 768px`, e.g. `390px`)** | `12–16px` upward | `450–550ms` | `40–50ms` | Disable hover transforms (`@media (hover: hover)`); keep delays under `180ms` max so fast thumb scrolls never outrun reveals; optionally reduce animated `<Contours />` layers (`--0..4`) on small screens for battery/FPS smoothness. |

---

## 6. Accessibility & Motion Safety Requirements

1. **`prefers-reduced-motion: reduce` Support:**
   - Both JS (`window.matchMedia('(prefers-reduced-motion: reduce)')`) and CSS (`@media (prefers-reduced-motion: reduce)`) must immediately skip reveal offsets, stagger delays, image masks, `.pin` pings, and `.contours__layer` wave animations, rendering every element immediately at `opacity: 1; transform: none;`.
2. **Focus Visibility & Keyboard Navigation:**
   - Maintain `:focus-visible` (`outline: 2px solid var(--aqua); outline-offset: 3px`) across all buttons, `.svc-row` links, and dropdown items; animations must never clip or trap focus.
3. **No Invisible Content Guarantees:**
   - Never reset `opacity` back to `0` after an element enters the viewport.
   - Always check scrolled-past elements (`boundingClientRect.bottom <= 0`) on `IntersectionObserver` callbacks and hash jumps so content above the current scroll position is always visible.
   - Keep `Reveal` fallback timeouts (`duration + delay + 100ms`) so elements settle to `opacity: 1; transform: none;` even if `transitionend` is interrupted.

---

## 7. Performance Guidelines (Preventing Regression)

- **Avoid Scroll Listeners in Page Components:** Never re-introduce `useScrollDirection()` or scroll-state hooks inside `Home.jsx` or `Reveal.jsx`; keep all scroll-triggered reveals inside the single shared `IntersectionObserver` utility.
- **Pause Off-Screen SVG Wave Animations (`Contours.jsx`):** Because Home renders 4 `<Contours />` instances (40 animated SVG paths total), toggling `.contours--paused` (`animation-play-state: paused`) via a shared `IntersectionObserver` when off-screen reduces idle GPU load on mobile without changing visuals.
- **Reserve Image Dimensions Before Decode:** Keep explicit CSS `aspect-ratio` on `.photo.a` (`4/5`), `.photo.b` (`1/1`), `.area__map` (`1/1`), `.proud-members__item` (`height: 74px`), and inner-page photos, paired with `loading="eager"` / `decoding="sync"` for route photos so images never pop in or cause layout shifts during reveal.
- **Clear `will-change` After Settlement:** Apply `will-change: opacity, transform` (or `clip-path`) **only** during the active `450–700ms` animation phase, clearing it once settled to keep compositor memory lean and text anti-aliasing sharp.
