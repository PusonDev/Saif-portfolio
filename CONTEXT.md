# Saif Portfolio (`saif.zenvq.com`)

## 1. Identity & Stack
- **Purpose:** Editorial motion design and creative portfolio.
- **Stack:** Next.js 14 App Router (`src/app`), React 18, Tailwind CSS, Framer Motion, Lucide and Sharp.
- **Deploy Target:** Cloudflare Pages (`saif`, `saif.zenvq.com`, Git `main` auto-deploy enabled).
- **GitHub:** `PusonDev/Saif-portfolio`.

## 2. Architecture & Directory Map
- `src/app/` — App Router (`layout.tsx`, `globals.css`, `page.tsx`).
- `src/films/` — the films that the page draws itself. `words.ts` (wide), `river.ts` (upright, in five layers), `Screen.tsx` (the player), `LayerStage.tsx` (the layers apart), `CurveLab.tsx` (the curve that can be bent), `curves.ts` (easing).
- `src/components/` — one file for each part of the page. `src/app/comp.css` — opening, layers, steps and enquiry. `globals.css` keeps colours, bar, foot, films and laboratory.
- `public/` — `_headers`, `llms.txt`, `llms-full.txt`, `robots.txt`.
- **Tier 1 Pointers:** [README.md](./README.md) | [editorial-motion-portfolio.md](./.agents/skills/editorial-motion-portfolio.md)

## 3. Data, State & Contracts
- **Static Portfolio:** Client-side inquiry UI that opens WhatsApp or the mail program; nothing is stored, no secrets.
- **CSP & Framing:** Preserves OWASP headers in `public/_headers` with cross-subdomain preview support.

## 4. Environment & Commands
- **Env Var Names Only:** `CLOUDFLARE_API_TOKEN` (for manual `wrangler` deploy only).
- **Commands:**
  - `npm run dev` — Local dev on port `3006` (`node run-build.js dev -p 3006`)
  - `npm run build` — Production static export (`out/`)
  - `npm run deploy` — Build + `wrangler pages deploy out --project-name=saif` (auto-deploy active on Git push)

## 5. Architectural Invariants & Gotchas
- **Policies:** Zero Oxford commas, 100% Halal media (zero female imagery, zero music), zero `shadow-2xl`, zero `Seamless` buzzwords, return link to `https://zenvq.com`.
- **Head and foot speak like a motion designer.** The bar is a timeline with a keyframe for every section (`ScrollTimeline.tsx`). The rows of the phone menu are layers whose bars grow one after the other. The page ends with a composition that plays the letters of the name, and whoever moves over the timeline scrubs through the film (`TimelineFoot.tsx`).
- **The films are functions of the time:** `draw(c, t)` gives the picture for every moment, without any memory of the picture before. So they can be stopped, pulled and shown twice at the same moment. The last picture is the first one. Never use `Math.random()` in them. A film rests when nobody sees it.
- **Words:** no invented figures on the screens ("60 FPS", "REEL 01"), no jargon, only what he can show. The finished films are on his Instagram.
- **Colours with a transparency:** the Tailwind colours here are CSS variables, so classes like `bg-canvas/90` are left out without a warning. Use `.bar-paper` or `color-mix` in `globals.css`.

## 6. Active Work & Rolling Log
- **Current Focus:** Maintain `99%` live audit score (`83ms` latency, `100%` Security) and `100/100` `slop_linter` pass.
- **2026-12-26:** The inside renewed: three live films, a curve that can be bent, plain words, an enquiry without zod.
- **2026-12-26:** New bar, phone menu and foot. The version before has the Git tag `before-head-foot-20261225`.
- **2026-12-20:** Bootstrapped `CONTEXT.md`.
- **2026-12-19:** `93abb8a` replaced 8 `Seamless` buzzwords and 5 `shadow-2xl` (`100/100 PASS`).
- **2026-11-25:** Connected GitHub repo and enabled Cloudflare Pages auto-deploy (`Git Provider: Yes`).
