# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Field RF & telecom engineers, WISP installers, and tower technicians** evaluating point-to-point wireless link viability on rooftops, towers, or mountains before deploying hardware.
- **Meshtastic / LoRa operators and drone BVLOS planners** checking terrain clearance and first Fresnel zone intrusion directly from their Android phone in the field.

## Product Purpose

LinkSight (`com.linksight.app`) is an Android mobile RF planning and line-of-sight (LOS) calculator. This repository (`linksightapp.com`) is its marketing website, changelog, pricing page, legal hub, and technical RF blog. Success means a visitor immediately understands that LinkSight delivers accurate SRTM topographic profiles, Fresnel zone clearance, and ITU-R link budgets directly from a smartphone—and installs the Android app from Google Play.

## Positioning

Pocket-sized, field-ready RF engineering without desktop GIS or propagation software: instant point-to-point LOS analysis, interactive 2D elevation crosshairs, offline NATO MGRS / USNG coordinate input, and client-ready PDF feasibility reports directly from an Android device.

## Operating Context

- **Product environment:** Used outdoors on rooftops, hills, and remote sites—often under variable lighting—where fast calculation (`1–3 s`) and unambiguous viability status matter.
- **Website role:** Primary landing page (`/`), regional pricing (`/pricing`), release notes (`/changelog`), technical RF guides (`/blog`), and legal/account pages (`/privacy`, `/terms`, `/account-deletion`).

## Capabilities and Constraints

- **RF link states (Android app):** Four semantic outcomes—`Optimal Link` (clear LOS), `Marginal Link` (partial Fresnel intrusion / diffraction risk), `Weak Signal` / power fail (clear terrain, insufficient link budget), and `Path Obstructed` (terrain blocks trajectory).
- **Elevation & propagation:** Global SRTM 90 m topographic data, adjustable AGL antenna heights, custom RF frequencies (`1 MHz–100 GHz` across LoRa/IoT, Drones/FPV, WISP/PtP, and Custom bands), first Fresnel zone (`F1`) clearance percentage, and ITU-R link budget (`dBm`).
- **Coordinates & export:** Decimal coordinates, offline NATO MGRS / USNG omnibox, 1-tap GPS lock, and client-ready PDF report export.
- **Free vs. PRO:** Free tier includes 5 calculations per day (resetting at `00:00 UTC`); LinkSight PRO unlocks full engineering workflows and regional pricing handled via `scripts/generate-regional-pricing.mjs`.
- **Contact:** `support@linksightapp.com`.

## Brand Commitments

- **Product name:** LinkSight (paid tier: LinkSight PRO, with animated diagonal Azure-to-Teal shimmer on `PRO`).
- **Android visual parity:** The landing page should stay visually coherent with the Android client's technical B2B RF telemetry identity (`VISUAL_IDENTITY.md`).
- **Voice:** Direct, technical, field-grounded, zero marketing fluff.

## Evidence on Hand

- **Real Android dark-mode elevation graphs:**
  - `public/calc_graph_viable.png` — Optimal Link (`3.9 km`, `-48.8 dBm`, `Clearance: 123.1%`, `1.3 s`)
  - `public/calc_graph_marginal.png` — Marginal Link (`4.5 km`, `-82.7 dBm`, `Clearance: 40.4%`, `1.3 s`)
  - `public/calc_graph_obstructed.png` — Path Obstructed (`3.0 km`, `Blocked`, `Terrain blocks trajectory`, `1.3 s`)
- **Legacy light-mode graphs:** `public/calc_graph.png` (referenced by `components/structured-data.tsx`) and `public/calc_graph_no-viable.png`.
- **Product media:** `public/linksight_demo.mp4`, `public/hero-bg.mp4`, `public/hero-bg.webm`, `public/images/field-engineer.jpg`, `public/images/pdf-report-preview.png`.
- **Stats currently published:** `4,000+` field links calculated, `60+` countries active, `1MHz–100GHz` full RF spectrum, `1–3s` SRTM + Fresnel compute.
- **Do not fabricate:** Never invent RF link metrics, customer testimonials, dBm numbers, or synthetic charts when real app captures exist.

## Product Principles

- **Show real RF output, not decorative mockups:** Prefer authentic app graphs, real telemetry units (`km`, `dBm`, `GHz`, `m`, `%`), and honest compute times.
- **Signal clarity over decoration:** Viability states (`Optimal`, `Marginal`, `Obstructed`) must read in under 3 seconds.
- **Technical credibility:** Use accurate RF terminology (AGL, SRTM, F1 Fresnel clearance, ITU-R link budget, MGRS/USNG) without dumbing it down or over-explaining.
- **Preserve product truth:** Ask before changing factual claims, quotas, or published numbers.

## Accessibility & Inclusion

- Maintain WCAG AA contrast (`≥ 4.5:1` for body text, `≥ 3:1` for large text and UI controls) across both light landing surfaces and embedded dark instrument cards.
- Respect `prefers-reduced-motion` on animations and the PRO shimmer.
- Use `tabular-nums` monospace typography for all numeric telemetry readouts.
