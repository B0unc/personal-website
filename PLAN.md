# PLAN.md

Stage 1: static Astro site with the Windows 7 "Aero" theme. Tick items off as they are finished.

## Phase 1 steps

- [ ] **1. Layout and theme** (in progress, see below)
- [ ] **2. Pages:** Home, Articles list, Article detail, Contact, all inside `AeroWindow`
- [ ] **3. Articles:** content collection with the API-shaped schema, `src/lib/articles.ts`, 2-3 sample posts, Markdown prose styling
- [ ] **4. Polish:** accessibility pass (contrast, focus, headings), `prefers-reduced-transparency`, mobile header, 404, meta/OG tags, favicon
- [ ] **5. Deploy:** build check, pick Netlify or Cloudflare Pages, set `site` in `astro.config.mjs`

## Step 1: Layout and theme

All paths are under `frontend/`.

- [x] Add Tailwind (`tailwindcss`, `@tailwindcss/vite`) and the Vite plugin in `astro.config.mjs`
- [x] Update `frontend/CLAUDE.md` to reference `bg.png` instead of `bg.jpg`
- [x] `src/styles/global.css`: theme variables, font stack, background layers, focus styles, reduced-transparency fallback
- [x] `src/layouts/BaseLayout.astro`: head, pre-paint theme script, background, header, 1100px main column
- [x] `src/components/GlassHeader.astro`: glass bar with logo, tabs and theme toggle
- [x] `src/components/NavTab.astro`: real link with `aria-current="page"`
- [x] `src/components/ThemeToggle.astro`: sun/moon button with dynamic `aria-label`
- [x] `src/components/AeroWindow.astro`: frosted frame, 34px title bar, decorative caption buttons
- [x] `src/pages/index.astro`: placeholder content from the mockup
- [x] `src/pages/articles/index.astro` and `src/pages/contact.astro`: minimal stubs
- [x] `npm run build` succeeds; `aria-current` present on each page's tab in the built HTML
- [ ] Visual check against `design/aero-dark.png` and `design/aero-light.png` in both themes
- [ ] Theme toggle persists across reloads with no flash; OS preference used when nothing is saved
- [ ] Keyboard focus rings visible on tabs and toggle
- [ ] White tab text meets 4.5:1 contrast over `bg.png`
- [ ] Look into the `npm audit` warning printed during install

## Step 2: Pages

_To be detailed when we start it._

## Step 3: Articles

_To be detailed when we start it._

## Step 4: Polish

_To be detailed when we start it._

## Step 5: Deploy

_To be detailed when we start it._
