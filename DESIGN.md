---
name: LinkSight Landing
description: Technical B2B RF telemetry design system bridging LinkSight Android's dark instrument surfaces with a crisp light-mode marketing site.
colors:
  azure-primary: "#2979ff"
  azure-deep: "#1c5fcc"
  azure-dark: "#1449a0"
  azure-tint: "#e8f0fe"
  azure-soft: "#c5d8fc"
  teal-pro: "#00bcd4"
  carbon-abyss: "#16181d"
  carbon-canvas: "#1e1e24"
  carbon-surface: "#22252c"
  carbon-elevated: "#2c3038"
  carbon-muted: "#495057"
  carbon-slate: "#868e96"
  carbon-silver: "#adb5bd"
  carbon-ink-light: "#e8eaed"
  page-bg: "oklch(0.98 0 0)"
  light-tint-bg: "#f6f8ff"
  light-surface-variant: "#edf0f7"
  light-outline: "#bec6d4"
  los-clear: "#00c897"
  los-clear-light: "#009973"
  los-marginal: "#ffc107"
  los-marginal-light: "#d97706"
  los-obstructed: "#ff5252"
  los-obstructed-light: "#d32f2f"
  rx-violet: "#a855f7"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  telemetry:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.25
    fontFeature: "tnum"
rounded:
  icon-tile: "10px"
  graph-card: "12px"
  instrument: "16px"
  pill: "9999px"
spacing:
  section-y: "64px"
  section-y-desktop: "80px"
  grid-gap: "48px"
components:
  instrument-card:
    backgroundColor: "{colors.carbon-surface}"
    textColor: "{colors.carbon-ink-light}"
    rounded: "{rounded.instrument}"
    padding: "16px"
  feature-icon-tile:
    backgroundColor: "{colors.azure-tint}"
    textColor: "{colors.azure-deep}"
    rounded: "{rounded.icon-tile}"
    size: "32px"
  scenario-switcher:
    backgroundColor: "{colors.light-surface-variant}"
    textColor: "{colors.carbon-surface}"
    rounded: "{rounded.pill}"
    padding: "4px"
---

# Design System: LinkSight Landing

## Overview

**Creative North Star: "The Pocket RF Instrument"**

LinkSight pairs a crisp, readable light-mode editorial landing canvas with authentic dark-mode instrument surfaces (`Carbon800` / `Carbon900`) mirrored directly from the Android client (`com.linksight.app`). Neutral backgrounds avoid pure black (`#000000`) and harsh clinical white in favor of calibrated DJI Fly / Strava-style carbon and cool blue-tinted light neutrals.

Color is functional, not decorative: Azure Blue anchors brand actions and TX identity, while semantic RF colors (`#00C897` green, `#FFC107` amber, `#FF5252` red) are reserved strictly for link viability and quota states.

**Key Characteristics:**
- Dark `Carbon800` / `Carbon900` product cards embedded on a light page so real Android dark-mode telemetry reads like hardware in hand.
- Tabular monospace (`Geist Mono`) exclusively for measurements, coordinates, frequencies, dBm, and compute times.
- Structured hairline lists and `10px`-radius Azure icon tiles instead of repetitive white card grids.

## Colors

Tokens are defined under `@theme inline` in `app/globals.css` with the `ls-*` prefix, mirroring LinkSight Android's `Color.kt`.

### Primary & Brand
- **Azure Primary** (`#2979ff`, `ls-azure-500`): Primary brand accent, TX endpoint identity, PRO wordmark.
- **Azure Deep** (`#1c5fcc`, `ls-azure-600`): High-contrast icon foregrounds on `ls-azure-50` tiles.
- **Azure Tint** (`#e8f0fe`, `ls-azure-50`): Soft container fill for feature icon tiles.
- **Teal Pro** (`#00bcd4`, `ls-teal`): Technical accent used in the animated LinkSight PRO shimmer.

### Semantic RF States (Invariant)
- **LOS Clear** (`#00c897` dark / `#009973` light): Optimal link, clear Fresnel zone, healthy quota.
- **LOS Marginal** (`#ffc107` dark / `#d97706` light): Partial Fresnel intrusion / diffraction risk, low quota.
- **LOS Obstructed** (`#ff5252` dark / `#d32f2f` light): Terrain blocks trajectory, depleted quota, errors.
- **RX Violet** (`#a855f7`, `ls-rx`): Receiver endpoint identity, decoupled from error red.

### Neutrals
- **Carbon Abyss** (`#16181d`, `ls-carbon-900`): Deepest dark graph surface and inset frames.
- **Carbon Surface** (`#22252c`, `ls-carbon-800`): Primary dark instrument card surface and primary light-mode text.
- **Carbon Muted / Silver** (`#495057` / `#adb5bd`, `ls-carbon-500` / `ls-carbon-300`): Secondary copy on light and dark surfaces respectively.
- **Light Surface Variant / Outline** (`#edf0f7` / `#bec6d4`, `ls-light-variant` / `ls-light-outline`): Segmented controls, hairline dividers, and subtle light borders.

**The Functional Color Rule.** Never use RF green, amber, or red for decorative gradients or marketing badges—reserve them strictly for link status, Fresnel clearance, and quota tiers.

## Typography

- **Display Font:** `Playfair Display, Georgia, serif` — currently used across landing section `<h2>` headings (`text-3xl md:text-4xl` to `text-4xl md:text-5xl`, `font-normal`, `text-balance`).
- **Body Font:** `Inter, system-ui, sans-serif` — UI copy, descriptions, navigation, and controls.
- **Telemetry Font:** `Geist Mono, ui-monospace, monospace` (`font-mono tabular-nums`) — required for distances (`km`), signal levels (`dBm`), frequencies (`MHz`/`GHz`), clearance (`%`), elevations (`m`), and compute times (`s`/`ms`).

## Layout

- **Page container:** `max-w-6xl` (`1152px`) for focused two-column product sections (`max-w-7xl` on legacy sections), `px-6` horizontal gutter.
- **Section rhythm:** `py-16 md:py-20` on compact showcase sections; asymmetric desktop grids (e.g. `lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-12`) when pairing a fixed-proportion instrument card with copy.
- **Feature lists:** Two-column hairline-divided lists (`border-t` / `border-b border-ls-light-outline/60`) rather than boxed card grids.

## Elevation & Depth

- **Light page elements:** Flat with crisp `1px` borders or `ring-1` hairlines; avoid heavy drop shadows on body cards.
- **Dark instrument cards:** Grounded with a two-layer ambient + directional shadow (`0 2px 4px rgba(22,24,29,0.08), 0 16px 40px -12px rgba(22,24,29,0.35)`) and subtle `ring-1 ring-white/5`.

## Shapes

Mirrors `LinkSightShapes` from the Android client:
- **Instrument card:** `16px` (`rounded-2xl`)
- **Graph container:** `12px` (`rounded-xl`)
- **Icon tile:** `10px` (`rounded-[10px]`)
- **Status badges & segmented controls:** full pill (`rounded-full`)

## Components

- **Link Profile Demo (`components/link-profile-demo.tsx`):** Signature dark `Carbon800` RF instrument card with a 3-state pill selector (`Optimal`, `Marginal`, `Obstructed`), Android-matched filled Material 3 status icons (`CheckCircle`, `Warning`, `Cancel`), crisp dark-mode app graph PNGs (`576×346`), and a 3-column hairline-divided monospace telemetry readout (`Distance`, `RX signal`, `Calc. time`).
- **LinkSight PRO Wordmark (`components/linksight-pro-brand.tsx`):** Bold `LinkSight` + diagonal `109.29deg` 4 s linear shimmer across Azure and Teal stops (`linksight-pro-shimmer`).

## Do's and Don'ts

- **Do** use real cropped Android screenshots for RF graphs and preserve their native proportions so text stays crisp.
- **Do** use `font-mono tabular-nums` and `whitespace-nowrap` on numeric telemetry readouts so units never wrap on 390 px viewports.
- **Don't** wrap short feature bullets in identical white rounded-shadow cards with generic checkmarks.
- **Don't** use side-tab accent borders (`border-left: 4px`) on rounded boxes.
- **Don't** use generic AI purple-to-blue gradients or synthetic RF charts when real app output is available.
