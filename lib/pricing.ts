/**
 * Single source of truth for LinkSight pricing & store links (v1.5.0 monetization model).
 * USD is the reference currency on the website; Google Play shows exact local pricing in-app.
 */

export const PLAY_STORE_BASE_URL = "https://play.google.com/store/apps/details?id=com.linksight.app"

/** Google Play URL with clean UTM attribution params. */
export function getPlayStoreUrl(campaign: string, medium = "pricing"): string {
  const url = new URL(PLAY_STORE_BASE_URL)
  url.searchParams.set("utm_source", "website")
  url.searchParams.set("utm_medium", medium)
  url.searchParams.set("utm_campaign", campaign)
  return url.toString()
}

export const PRICING_CONFIG = {
  currency: "USD",
  currencySymbol: "$",
  freeDailyQuota: 5, // Flip to 3 once backend quota rollout completes
  proAnnual: {
    price: 29.99,
    monthlyEquivalent: 2.49,
    savingsPercent: 50,
    label: "Annual",
  },
  proMonthly: {
    price: 4.99,
    label: "Monthly",
  },
} as const

/** Formats an amount in the reference currency, e.g. `formatPrice(29.99)` -> "$29.99". */
export function formatPrice(amount: number): string {
  return `${PRICING_CONFIG.currencySymbol}${amount.toFixed(2)}`
}
