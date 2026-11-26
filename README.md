# ForWater: Contoocook Artesian Well Company website

React + Vite + JavaScript, custom CSS, React Router, Framer Motion, Lucide icons. No TypeScript, no UI framework.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```

## Status: NOT build-tested

The project was written in an environment with no network access, so **`npm install`, `npm run dev`, `npm run build`,
browser rendering, the console check, the Lighthouse check, responsive testing and animation testing were NOT run.** Run `npm run build` first. If anything fails, fix it before launching.

## Content: what is verified

Source of truth is `src/data/siteContent.js`.

* **From the existing site (its meta description):** emergency out-of-water help, low water pressure solutions, drilling of water wells, installing and servicing pump systems, hydrofracturing, water testing and filtration, New Hampshire.
* **From public directories and trade sources (CONFIRM before launch):** phone (603) 428-6060, address 524 Weare Road, Henniker NH 03242, "since 1936", family-owned, "southern and central New Hampshire".
* **Not available (placeholders or omitted):** email, social links, history milestones beyond 1936, resources, job openings, and the exact list of towns served. The existing site's inner pages (services, contact, emergency, history, resources, careers) could not be read, so compare each page with the live site and adjust the copy.
* No testimonials, statistics, certifications or awards were invented.

## Images

No photos are bundled. Add licensed or company photographs to `public/images/` using the names in `IMAGE-SOURCES.md`.
Until then, each slot shows a navy placeholder.

## Contact form

Validation, loading, error and success states are implemented. It **does not send anything** until you set
`VITE_FORM_ENDPOINT` (see `.env.example`) to a JSON POST endpoint such as Formspree or your own API. Without it,
the form says plainly that nothing was sent and shows the phone number. Never shows a fake success.

## Structure

`src/pages` (7 pages + 404), `src/components/common` (Navbar, Footer, Button, Photo, Seo, Logo, Loader), `src/components/animations`
(Reveal, Contours), `src/data/siteContent.js` (all copy), `src/styles` (variables, global, animations, responsive).
Routes match the existing site: `/services`, `/no-water-or-pressure`, `/history`, `/contact`, `/resources`, `/open-positions`.
`vercel.json` enables client-side routing on Vercel.

## Design notes

Palette: navy #12283D, dark blue #19364B, soft white #F8FAF9, light grey #F0F3F2, aqua #A9D6D2, slate #788994.
Type: DM Serif Display + Inter. Motion: one orchestrated hero entrance, light scroll reveals, slow SVG contour drift (transform only), all disabled under `prefers-reduced-motion`.
Screenshots were not received when this was built, so the layouts follow the written brief. Compare against your references and tell me what to adjust.
