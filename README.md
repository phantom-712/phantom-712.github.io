# Ansuman Patra - Portfolio

This portfolio is a heavily inspired adaptation of [Jonathan Jesni's original portfolio](https://jonathanjesni.com). Credit to Jonathan for the original design and animation foundation; this version is personalized with my projects, research, experience, and visual changes.

An interactive 3D developer portfolio. The hero is a scroll-driven WebGL laptop that "boots"
as you scroll and then dissolves - pixel-for-pixel - into the live Projects section, backed by
cinematic shader transitions and physics-based interactions.

🌐 **Live:** [phantom-712.github.io](https://phantom-712.github.io)

## Highlights

- **Scroll-driven 3D hero** - a Draco-compressed GLB laptop (React Three Fiber) opens, the
  screen boots, and the camera plunges into a cover-fit frame that crossfades seamlessly into
  the real `#projects` DOM.
- **WebGL transitions** - a liquid-obsidian preloader and an ember "burn" wipe between sections,
  authored as custom GLSL shaders.
- **Physics & motion** - a Matter.js "gravity pit" skills cloud, Lenis smooth scrolling, and a
  GSAP + ScrollTrigger timeline choreographing every section boundary.
- **Interactive typography & cursor** - the original pointer-driven hero letters, plus a
  soft yellow Glow Cursor adapted from [React Bits](https://reactbits.dev/animations/glow-cursor).
- **Interactive finale** - a [React Bits Dither Veil](https://reactbits.dev/animations/dither-veil)
  reveals my Blender artwork beside the contact links, with a keyboard-accessible reveal button.
- **Mobile-tuned experience** - phones get a terminal-style boot preloader and a name-split
  scroll hero in place of the WebGL laptop, keeping the entrance cinematic without the GPU cost.
- **Built to behave** - adaptive DPR, `prefers-reduced-motion` fallbacks, a WebGL-unsupported
  boundary, full SEO (Open Graph / Twitter cards, `robots`, `sitemap`, `theme-color`), and a
  keyboard-visible focus system.

## Tech Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **3D / graphics:** three.js · @react-three/fiber · @react-three/drei (Draco GLB, `next/og`)
- **Motion:** GSAP + ScrollTrigger · Lenis (smooth scroll) · Matter.js (physics)
- **Fonts:** Plus Jakarta Sans, JetBrains Mono, Instrument Serif (via `next/font`)

> Styling is hand-written in `app/globals.css` - there is no Tailwind layer (the dependency is
> present but never imported, so utility classes are inert; edit the CSS directly).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server                 |
| `npm run build` | Production build                     |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |
| `npm run test:e2e` | Run Playwright end-to-end tests   |
| `npm run capture:header` | Regenerate the laptop-screen texture (`bg.jpg`) from the live Projects header — run after any recolor or header change |
| `npm run images:downscale` | Downscale project images with sharp |

## Configuration

`NEXT_PUBLIC_SITE_URL` sets the absolute base for canonical links, Open Graph / Twitter image
URLs, and the sitemap. It falls back to `http://localhost:3000`, so set it per environment
(e.g. your Vercel preview URL) when deploying.

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Customizing Content

- **Projects & "Currently Building" cards:** `lib/data.ts` (`PROJECTS` and `BUILDING`). Each
  project defines its copy, tags, links, carousel `images` + `imageAlts`, and metric.
- **Project images:** `public/assets/<Project>/…` (referenced from `lib/data.ts`).
- **Favicon & social cards:** `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.jpeg`,
  `app/twitter-image.jpeg` (with `*.alt.txt` for image alt text).
- **Resume link:** `PROFILE.resume` in `lib/data.ts` links to
  `public/assets/Ansuman_Patra_Resume.pdf`, the public copy with no phone number.
- **Site metadata:** `app/layout.tsx`. SEO routes: `app/robots.ts`, `app/sitemap.ts`.

## Project Structure

```
app/            App Router pages, layout, metadata, robots/sitemap, icons & OG images
components/     UI + 3D components (InteractiveModel, StickyDeckSection, BurnTransition, …)
lib/            Content & shared singletons (data.ts, lenisInstance.ts, burnControls.ts)
public/assets/  GLB model, textures, project images
scripts/        Asset tooling (header capture for the laptop screen, image downscaling)
tests/e2e/      Playwright end-to-end tests
```

## Deploy on GitHub Pages

The repository is `phantom-712/phantom-712.github.io`. Every push to `main` runs
`.github/workflows/deploy-pages.yml`, builds the static site, and deploys it to
`https://phantom-712.github.io/`. In the repository's Settings → Pages, the publishing
source must be **GitHub Actions**.

Run `npm run build:pages` to verify the static export locally. It writes the complete
site to `out/`, uses the public GitHub Pages URL for metadata, and serves images as
static files. The normal `npm run dev` workflow remains available for local editing.

The public resume is included; the original template resume is excluded from Git
and the exported site. The original design and animation foundation came from the
user-supplied Jonathan Jesni portfolio source.

Glow Cursor and Dither Veil are adapted from React Bits by David Haz. Their source
and license are retained in `components/react-bits/`.
