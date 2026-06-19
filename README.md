# Perch — promotional site

The marketing/landing site for **Perch** (working name): a QR-based restaurant
waitlist that replaces the manual WhatsApp-and-paper queue. Guests scan a QR, wait
anywhere, and get pinged the moment their table is ready.

This repo currently contains the **promotional website** plus product/dev planning
docs. See [`docs/PRODUCT_PLAN.md`](docs/PRODUCT_PLAN.md) for the product thinking.

## Tech stack

- **Astro 6** — static site, islands architecture
- **React 19** islands for interactive/animated pieces
- **Framer Motion** — parallax, scroll reveals, the looping phone mockup
- **Tailwind CSS v4** (`@tailwindcss/vite`) — design tokens in `src/styles/global.css`
- **pnpm** — package manager (pinned via `packageManager`)

Design direction (Aurora UI on a warm-dark base, hospitality typography) was generated
with the project-local `ui-ux-pro-max` skill in `.claude/skills/`.

## 🧞 Commands

All commands are run from the root of the project:

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `pnpm install`    | Install dependencies                         |
| `pnpm dev`        | Start local dev server at `localhost:4321`   |
| `pnpm build`      | Build the production site to `./dist/`       |
| `pnpm preview`    | Preview the production build locally         |
| `pnpm astro ...`  | Run Astro CLI commands                        |

## Structure

```text
/
├── docs/
│   ├── PRODUCT_PLAN.md      # product strategy (no dev details)
│   └── SAMPLE_DEV_PLAN.md   # reference tech-stack for the dev doc
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          # .astro statics + .tsx Framer Motion islands
│   ├── layouts/Layout.astro
│   ├── lib/motion.tsx       # shared motion variants + Reveal
│   ├── styles/global.css    # Tailwind v4 theme + tokens
│   └── pages/index.astro
└── astro.config.mjs
```
