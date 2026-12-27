---
title: "Long-Haul Microwave Links (15–50 km): Earth Curvature, K-Factor, and 60% Fresnel Clearance"
description: "Master long-haul 5.8 GHz, 6 GHz, and 8 GHz microwave backhauls (15–50 km). Learn how Earth curvature, k-factor 4/3, and the 60% Fresnel rule dictate clearance."
publishDate: "2026-12-27"
tags: ["Microwave", "Earth Curvature", "K-Factor", "Fresnel Zone", "Long-Haul", "RF Planning"]
author: "Jorge Muñoz Castillo"
ogImage: "/og-image.jpg"
---

Planning a [2 km rooftop hop](/blog/wisp-minimum-tower-mast-height-calculator) is mostly about dodging neighboring buildings and trees. Once you stretch a wireless backhaul to **15, 30, or 50 kilometers**—whether deploying an inter-town 5.8 GHz WISP link or a licensed 6 GHz / 8 GHz mountain microwave hop—the physics change completely.

At long distances, **Earth curvature stops being a footnote and becomes the dominant obstacle on the path**. Worse yet, atmospheric refraction can cause a link that ran flawlessly at noon to fade out completely at sunrise if you only engineered for bare minimum clearance.

Here is how Earth bulge, the atmospheric **k-factor**, and the **60% First Fresnel Zone rule** work together on 15–50 km microwave links—and how to verify them accurately before ordering towers or dishes.

## Why Flat-Earth Elevation Profiles Break Past 10 km

If you plot two coordinates on a flat topographic map and draw a straight line between their elevations, you will overestimate your clearance on any long-haul path. Because the Earth curves away beneath a straight sightline, the ground effectively "bulges" upward in the middle of the link.

The vertical height of this Earth bulge (`h`) at any point along a link is calculated as:

```text
h = (d1 × d2) / (2 × k × RE)
```

Where:
* `d1` and `d2` are the distances from each endpoint to the point of interest (in km).
* `RE` is the true radius of the Earth (`≈ 6,371 km`).
* `k` is the **effective Earth radius factor**, which accounts for how the atmosphere bends radio waves.

## Understanding the K-Factor (`k = 4/3` vs. `k = 2/3`)

Radio waves do not travel in a perfectly straight geometric line through the lower atmosphere. Because air density and humidity normally decrease with altitude, the upper edge of a wavefront travels slightly faster than the lower edge, bending the radio beam gently downward toward the Earth.

To model this without drawing curved radio beams, RF engineers keep the beam straight and multiply the Earth's radius by **`k`**:

* **`k = 4/3` (Standard Atmosphere):** The global baseline for RF planning. The beam curves slightly with the planet, making the Earth behave as if it were 33% flatter than its true geometric curvature.
* **`k = 1.0` (True Geometric Earth):** No atmospheric bending. Useful as a conservative sanity check on mountain-to-mountain links.
* **`k = 2/3` (Sub-Refraction / Worst-Case Fade):** During nighttime temperature inversions, heavy fog, or dry coastal/desert cooling, the atmosphere can bend radio waves *upward* away from the ground. Effectively, the Earth bulges **twice as high** as it does at `k = 4/3`.

On a 40 km link, shifting from `k = 4/3` to `k = 2/3` raises the effective Earth bulge at the midpoint from **23.5 meters to 47.1 meters**. A link engineered with zero margin above a mid-path valley will suddenly clip the ground during early-morning inversions.

## The 60% Fresnel Zone Rule (And When 100% Is Required)

Even when your direct beam clears the curved Earth, RF energy propagates inside an ellipsoidal volume around the sightline known as the **First Fresnel Zone**. Its radius at the midpoint of a link is:

```text
R1 = 8.656 × √(D / f)
```

Where `D` is total path length in kilometers and `f` is frequency in GHz.

* **The 60% Rule (Minimum Threshold):** Keeping at least **60% of `R1` free of obstructions** prevents major diffraction losses (roughly keeping path loss close to Free-Space Path Loss). It is the practical floor for unlicensed 5.8 GHz WISP links and shorter hops.
* **The 100% Rule (Carrier-Grade Long-Haul):** For mission-critical 20–50 km backhauls running 6 GHz, 7 GHz, or 8 GHz licensed radios at high modulation (256-QAM to 4096-QAM), engineers typically design for **100% First Fresnel clearance at `k = 4/3`** (and at least 60% clearance or grazing clearance under `k = 2/3` sub-refraction) so atmospheric k-factor swings do not trigger outage events.

## Long-Haul Clearance Reference Table (6.0 GHz & 8.0 GHz)

The table below shows how rapidly Earth bulge overtakes Fresnel radius over completely flat terrain between 15 km and 50 km (5.8 GHz Fresnel radii are roughly 1.7% wider than 6.0 GHz):

| Link Distance | Earth Bulge (k = 4/3) | Earth Bulge (k = 2/3) | 60% Fresnel (R1) at 6 GHz / 8 GHz | 100% Fresnel (R1) at 6 GHz / 8 GHz | Min. Flat-Terrain Clearance (6 GHz, k = 4/3, 60% F1) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **15 km** | 3.3 m | 6.6 m | 8.2 m / 7.1 m | 13.7 m / 11.9 m | **11.5 m** + clutter |
| **25 km** | 9.2 m | 18.4 m | 10.6 m / 9.2 m | 17.7 m / 15.3 m | **19.8 m** + clutter |
| **40 km** | 23.5 m | 47.1 m | 13.4 m / 11.6 m | 22.4 m / 19.4 m | **36.9 m** + clutter |
| **50 km** | 36.8 m | 73.6 m | 15.0 m / 13.0 m | 25.0 m / 21.6 m | **51.8 m** + clutter |

Notice the crossover point: at **15 km**, Fresnel clearance is still larger than Earth bulge. By **40–50 km**, Earth curvature dominates the vertical budget—meaning you either need high mountain sites on both ends or tall 30–60 m telecom towers just to stay above a flat plain.

## Practical Checklist for Planning 15–50 km Backhauls

When [evaluating a long-distance inter-town or mountain link in the field](/blog/wireless-ptp-site-survey-guide) with **LinkSight**, run through these four checks before committing to tower steel or frequency licensing:

### 1. Inspect Every Mid-Path Pinch Point With Curvature Enabled
Never rely on simple elevation endpoints. Plot both tower coordinates in LinkSight, enter your exact channel frequency (such as **5800 MHz**, **6000 MHz**, or **8000 MHz**), and drag across the **interactive 2D elevation profile**. Pay close attention to broad plateaus and ridges near the center 40%–60% of the link, where both Earth bulge and the Fresnel ellipse peak at the same time.

### 2. Buffer for Tree Canopy and Sub-Refraction Over Valleys
Bare-earth SRTM elevation profiles do not include forest height or structures. On a 35 km hop passing over a wooded ridge or coastal plain, clearing bare ground by only 2 meters leaves zero safety margin when trees grow or when early-morning temperature inversions compress `k` below `4/3`.

### 3. Watch for Specular Reflections Over Water or Flat Plains
Shooting a 25–45 km microwave link across a calm lake, bay, or completely flat desert basin introduces **multipath fading**: a reflected signal bouncing off the surface can arrive out of phase with your direct beam and cancel it out. Where possible, use an asymmetric path (one high mountain site, one lower tower) or let a local terrain feature shield the reflection point without intruding into the First Fresnel Zone.

### 4. Balance Clearance Against Link Budget (FSPL & Rain Fade)
Clearing the terrain is half the battle. At 40 km, Free-Space Path Loss reaches **140.1 dB at 6 GHz** and **142.6 dB at 8 GHz** before accounting for rain attenuation, waveguide/coax loss, and required fade margin. Always pair your elevation clearance check with your antenna gain and transmit power budget to confirm your target modulation will hold up in bad weather.

## Verify Long-Haul Paths Before Deploying Hardware

On 15–50 km hops, a single overlooked ridge or underestimated Earth bulge can turn a multi-thousand-dollar tower deployment into a dead link. Alongside traditional desktop planners (see our [comparison of the best RF Line of Sight calculators](/blog/best-rf-line-of-sight-calculators)), **[LinkSight](https://linksightapp.com)** gives WISP engineers and telecom installers native Android elevation profiling with built-in Earth curvature, custom frequency tuning from Sub-GHz through 6/8 GHz and mmWave, and interactive Fresnel clearance checks right in the field.

## Related Articles

<div class="blog-related-grid not-prose">
  <a href="/blog/wisp-minimum-tower-mast-height-calculator" class="blog-related-card group">
    <div>
      <span class="blog-related-card-badge">WISP &bull; Tower Height</span>
      <h3 class="blog-related-card-title">How to Calculate the Minimum Tower & Mast Height for a 5.8 GHz / 6 GHz WISP Link</h3>
      <p class="blog-related-card-desc">Stop overbuilding towers or risking Fresnel obstruction. Learn how to calculate the exact minimum mast height on-site.</p>
    </div>
    <div class="blog-related-card-footer">
      <span>Read article</span>
      <span>&rarr;</span>
    </div>
  </a>

  <a href="/blog/wireless-ptp-site-survey-guide" class="blog-related-card group">
    <div>
      <span class="blog-related-card-badge">WISP &bull; Site Survey</span>
      <h3 class="blog-related-card-title">How to Run a Wireless Point-to-Point (PtP) Site Survey on Your Phone</h3>
      <p class="blog-related-card-desc">Learn how WISP installers and network technicians run fast wireless PtP site surveys, check Fresnel clearance, and calculate mast height on-site.</p>
    </div>
    <div class="blog-related-card-footer">
      <span>Read article</span>
      <span>&rarr;</span>
    </div>
  </a>

  <a href="/blog/best-rf-line-of-sight-calculators" class="blog-related-card group">
    <div>
      <span class="blog-related-card-badge">Tools &bull; Comparison</span>
      <h3 class="blog-related-card-title">Top 5 RF Line of Sight Calculators (And Why Desktop Tools Fail in the Field)</h3>
      <p class="blog-related-card-desc">Compare the most popular RF path planners and see why native mobile tools outperform desktop software on the roof and in the field.</p>
    </div>
    <div class="blog-related-card-footer">
      <span>Read article</span>
      <span>&rarr;</span>
    </div>
  </a>
</div>
