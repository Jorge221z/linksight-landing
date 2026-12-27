---
title: "How to Calculate the Minimum Tower & Mast Height for a 5.8 GHz / 6 GHz WISP Link"
description: "Stop overbuilding towers or risking Fresnel obstruction. Learn how to calculate the exact minimum mast height for 5.8 GHz and 6 GHz WISP links on-site."
publishDate: "2026-12-19"
tags: ["WISP", "5.8 GHz", "6 GHz", "Tower Height", "Fresnel Zone", "RF Planning"]
author: "Jorge Muñoz Castillo"
ogImage: "/og-image.jpg"
---

Every extra meter of steel on a rooftop or tower costs real money. Moving from a standard 3-meter wall bracket to a 12-meter guyed mast—or upgrading a 20-meter lattice tower to 30 meters—multiplies material costs, wind-load engineering, installation time, and permitting headaches.

Yet guessing low is even more expensive. If a mid-path ridge, tree line, or neighboring roof clips the bottom of your **First Fresnel Zone**, your 5.8 GHz or 6 GHz link will drop modulation, suffer packet loss under load, and force a costly truck roll to raise the radio a second time.

Here is how to calculate the exact **minimum mast and tower height** you need before buying steel or drilling anchor bolts.

## The 3 Numbers That Determine Minimum Antenna Height

Calculating a reliable mounting height Above Ground Level (AGL) is not just about clearing the terrain line between Point A and Point B. At every meter along the link, your signal path must clear three stacked vertical margins:

1. **Bare-Earth Terrain & Earth Curvature:** Digital elevation models (like SRTM) show ground elevation, and on hops beyond 8–10 km, [Earth's curvature](/blog/long-haul-microwave-earth-curvature-fresnel-guide) adds a measurable bulge near the center of the path (calculated using the standard `k = 4/3` effective Earth radius factor).
2. **60% First Fresnel Zone Clearance:** Radio energy expands into an elliptical corridor around the direct sightline. For stable high-order modulation (256-QAM / 1024-QAM) on 5.8 GHz and 6 GHz backhauls, you want at least **60% of the First Fresnel Zone unobstructed**—and 100% clearance wherever budget allows.
3. **Local Clutter (Buildings & Foliage):** Topographic maps measure bare ground, not 10-meter urban rooftops or 15-meter eucalyptus and pine stands. Whatever clutter sits at the path's tightest pinch point must be added on top of your terrain clearance.

## Reference Table: 5.8 GHz Fresnel Clearance & Earth Bulge

Even over completely flat ground with zero hills, the table below shows the minimum midpoint clearance required above ground clutter at **5.8 GHz** (values at **6.0 GHz** are nearly identical, roughly 2% narrower):

| Link Distance | Full 1st Fresnel Radius (R₁) | 60% Fresnel Clearance | Earth Bulge (k = 4/3) | Min. Midpoint Clearance (Flat Terrain, No Clutter) |
| :--- | :--- | :--- | :--- | :--- |
| **1 km** | 3.6 m | 2.2 m | < 0.1 m | **2.2 m** + clutter |
| **5 km** | 8.0 m | 4.8 m | 0.4 m | **5.2 m** + clutter |
| **10 km** | 11.4 m | 6.8 m | 1.5 m | **8.3 m** + clutter |
| **20 km** | 16.1 m | 9.6 m | 5.9 m | **15.5 m** + clutter |

**Key takeaway:** On a short 1 km urban/peri-urban hop, buildings and trees dominate your mast height calculation—not Earth curvature. On a 15–20+ km rural backhaul, Fresnel expansion plus Earth bulge alone eats up over 15 meters of vertical clearance before you even count a single hill or tree.

## The Binary-Search Method: Finding the Cheapest Pole That Clears

Instead of picking an arbitrary mast height and hoping for the best, experienced WISP installers optimize height systematically—essentially running a **binary search** on the site's AGL until they find the lowest safe mounting point.

Here is how that workflow looks on a [real rooftop survey](/blog/wireless-ptp-site-survey-guide) using **LinkSight**:

### 1. Start With Your Existing Anchor Height
Set Endpoint A (your POP or sector tower) to its fixed, known height—say, **25 m AGL**. Then place Endpoint B on the exact corner of the client's roof and set your actual operating frequency (for example, **5800 MHz** or a specific **5660 MHz DFS channel**).

### 2. Bracket the Height Range
Test an upper-bound mast height you know will clear (for example, **28–30 m** on a tall mast or tower) and confirm 100% Fresnel clearance. Then drop straight down to your ideal low-cost bracket—say, a **10–14 m** rooftop pole—to see if the profile turns red.

### 3. Narrow Down the Pinch Point (29 m → 20 m → 18 m → 14 m)
Tap and drag along the **interactive 2D elevation chart** in LinkSight to locate the exact distance where clearance is tightest. Step the CPE or tower height down in small increments:
* **29 m:** Fully clear, high steel/guy-wire cost.
* **20 m:** Still well above 60% Fresnel clearance.
* **18 m:** Clears the mid-path rise with enough margin for rooftop clutter.
* **14 m:** Clips the 60% Fresnel boundary over a mid-path obstacle.

In less than two minutes on-site, you know with hard numbers that an **18 m mount** is the minimum viable height—saving 10+ meters of unnecessary mast without risking an unstable link.

### 4. Trade Height Between Both Ends
Remember the lever effect of geometry:
* If the obstruction sits **close to the client's roof**, raising the client's mast by 3 meters gains nearly 3 meters of clearance over the obstacle.
* If the obstruction sits **near the midpoint**, raising one end by 4 meters only lifts the path by 2 meters at the center. In that case, raising *both* ends by 2 meters (or moving the radio 3 meters higher on an existing POP tower) is often far cheaper than erecting a massive pole at the customer's site.

## Special Considerations for 5.8 GHz DFS & 6 GHz Links

* **DFS Channels (5250–5725 MHz):** Slightly lower frequencies have a slightly wider Fresnel zone than 5.8 GHz or 6 GHz. More importantly, DFS radar events can force channel shifts; planning your mast height for the lowest frequency you might fail over to ensures your clearance holds up during automatic channel changes.
* **6 GHz & Automated Frequency Coordination (AFC) / Licensed Backhaul:** When deploying 6 GHz links over longer rural hops, clean Fresnel clearance is critical to preserve signal-to-noise ratio (SNR) and keep full channel width locked at maximum modulation.
* **Always Add a Clutter Buffer Over Bare-Earth Data:** Because SRTM elevation profiles represent ground elevation without buildings or trees, never design a permanent WISP link with 0.5 m of spare clearance over a residential block or forest ridge. Add the estimated height of structures/trees at the pinch point before finalizing your mast length.

## Stop Guessing Mast Heights on the Roof

Overbuilding wastes hardware margin on every installation; underbuilding destroys link stability and triggers repeat visits. Instead of relying on slow desktop tools back at the office (see our [comparison of top RF Line of Sight calculators](/blog/best-rf-line-of-sight-calculators)), **[LinkSight](https://linksightapp.com)** lets you pin exact rooftop coordinates on your Android phone, tune your 5.8 GHz, DFS, or 6 GHz frequency, and iterate antenna AGL heights in seconds until you find the exact minimum mast that keeps your Fresnel zone clear.

## Related Articles

<div class="blog-related-grid not-prose">
  <a href="/blog/long-haul-microwave-earth-curvature-fresnel-guide" class="blog-related-card group">
    <div>
      <span class="blog-related-card-badge">Microwave &bull; Long-Haul</span>
      <h3 class="blog-related-card-title">Long-Haul Microwave Links (15–50 km): Earth Curvature, K-Factor, and 60% Fresnel Clearance</h3>
      <p class="blog-related-card-desc">Master long-haul 5.8 GHz, 6 GHz, and 8 GHz backhauls and learn how Earth curvature, k-factor 4/3, and Fresnel clearance dictate tower height.</p>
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

  <a href="/blog/tactical-offroad-rf-relay-mgrs-guide" class="blog-related-card group">
    <div>
      <span class="blog-related-card-badge">Tactical RF &bull; MGRS</span>
      <h3 class="blog-related-card-title">How to Plan Tactical & Off-Road Wireless Relays Using MGRS Coordinates</h3>
      <p class="blog-related-card-desc">Plan tactical, SAR, and off-road wireless relays using MGRS & USNG coordinates and learn how grid precision affects Line of Sight.</p>
    </div>
    <div class="blog-related-card-footer">
      <span>Read article</span>
      <span>&rarr;</span>
    </div>
  </a>
</div>
