# AGENTS.md

Project instructions for coding agents working in `linksight-landing` (the marketing site, blog, pricing, and changelog for **LinkSight**, an Android RF line-of-sight planning app).

## Context Files

- Read [PRODUCT.md](./PRODUCT.md) for product truth, audience, real metrics, and assets.
- Read [DESIGN.md](./DESIGN.md) for LinkSight's color tokens (`ls-*` in `app/globals.css`), typography, shapes, and UI conventions.
- The Android client's source visual reference lives at `/home/jorge/AndroidStudioProjects/LinkSight/docs/VISUAL_IDENTITY.md`.

## Stack & Commands

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4 (`@theme inline` in `app/globals.css`), Framer Motion, Lucide icons.
- **Dev server:** `npm run dev` (note: adding new `@theme inline` tokens in `app/globals.css` may require restarting `npm run dev` for Turbopack to pick them up).
- **Typecheck:** `npx tsc --noEmit -p .`
- **Build:** `npm run build`
- **Pricing tests:** `npm run test:pricing`

## Project Rules

- **Commits:** Do **not** use Conventional Commits prefixes (`feat:`, `fix:`, `refactor:`, etc.). Write plain, concise English sentences matching `git log` (e.g., `Redesign RF dashboard features section to match LinkSight dark-mode visual identity`).
- **Product & RF truth:** Never invent RF metrics, dBm values, Fresnel percentages, or testimonials. When showcasing LinkSight output, prefer real Android screenshots (`public/calc_graph_*.png`) and verified figures.
- **Scope discipline:** Only modify the section or files requested; do not refactor unrelated sections or touch existing blog styles unless asked.
- **Visual verification:** After UI changes, verify both desktop (`1440px`) and mobile (`390px`) renders via `.agent/skills/impeccable/scripts/impeccable shot` (or the browser) before finishing.
