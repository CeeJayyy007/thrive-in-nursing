# Thrive In Nursing — prototype

A frontend-only Vite app. Ported from the single-file `thrive-in-nursing-app.html`
prototype with the flow and copy unchanged, plus a responsive pass.

No backend, no network calls, no storage. Everything is fictional demo data held
in memory for the length of a page visit.

## Running it

```bash
npm install
npm run dev      # dev server with hot reload
npm run build    # static output in dist/
npm run preview  # serve the built dist/ locally
```

## Deploying

`npm run build` produces a fully static `dist/`. Drop it on Netlify, Vercel,
GitHub Pages, or any static host — no server or environment config needed.

`vite.config.js` sets `base: './'`, so the built site works from a domain root
*or* a subfolder (e.g. a GitHub Pages project path) without a rebuild.

## Structure

```
index.html              screen markup — six .screen divs toggled by class
public/logo.jpg         logo, extracted from the original inline base64
src/
  main.js               entry: css imports, global bridge, scroll reveal
  router.js             go / goBack / toast / setTrack
  state.js              the S store, freshState, byId
  data/                 mentors, mentees, personas, resources, threads
  screens/              auth, onboarding, dashboard, profiles, thread,
                        checkin, resources, join
  ui/cards.js           shared connCard / miniRes builders
  styles/
    tokens.css          colour + spacing custom properties  ─┐
    base.css            reset, type, buttons, toast, logo     │ import
    landing.css         nav, hero, about, steps, footer …     │ order
    auth.css            cards, fields, chips, onboarding      │ matters
    app.css             app shell, cards, thread, check-in    │
    resources.css       filters and resource grid             │
    responsive.css      ALL media queries — must load last   ─┘
```

## The one thing to know before editing

Every interaction uses an inline `onclick="..."` attribute, both in
`index.html` and inside the HTML strings the screen modules build. Inline
handlers resolve names against `window`, but ES modules are scoped — so
**anything named in an `onclick` must be republished on `window`** in the
`Object.assign(window, {...})` block at the bottom of `src/main.js`.

Add a new handler and forget that step and the button will silently do nothing,
with no console error. Same applies to `window.joinRole`, which the landing CTA
reads directly as a bare identifier.

## Screens

`s-landing` · `s-signup` · `s-signin` · `s-onb-mentee` · `s-onb-mentor` ·
`s-app` · `s-resources`

Navigation is class-toggling, not URL routing, so there is no deep linking and
the browser back button leaves the app. That matches the original prototype.
Adding hash routing later would be additive and would not disturb the flow.

## Responsive notes

`src/styles/responsive.css` is the only file with media queries. It carries over
every breakpoint from the original and adds fixes for places where fixed pixel
widths overflowed small screens — most importantly the check-in rating scale
(a 320px hard minimum inside a ~232px space), the app nav (Sign out was clipped
off-screen below 600px), and the landing nav (all four links were hidden below
760px with no replacement; they now wrap to a second row instead).

Note that `body { overflow-x: hidden }` in `base.css` hides horizontal overflow
rather than preventing it. When checking layout on a narrow screen, temporarily
set it to `visible` or the clipping will look like it fits.
