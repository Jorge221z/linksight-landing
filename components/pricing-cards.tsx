"use client"

import { useEffect, useRef, useState } from "react"
import { Check, ArrowRight } from "lucide-react"
import { track } from "@vercel/analytics"
import { PRICING_CONFIG, getPlayStoreUrl } from "@/lib/pricing"
import { REGIONAL_PRICING } from "@/lib/regional-pricing"
import {
  DEFAULT_COUNTRY,
  formatRegionalPrice,
  getPriceSizeClass,
  getPricingForCountry,
  normalizeCountryCode,
  type ResolvedRegionalPricing,
} from "@/lib/regional-pricing-utils"
import { cn } from "@/lib/utils"
import { LinkSightProBrandTitle } from "@/components/linksight-pro-brand"

type Billing = "annual" | "monthly"

const { freeDailyQuota, proAnnual, proMonthly } = PRICING_CONFIG

// Daily quota is surfaced in the Free card's quota readout, so the list starts with the core toolset.
const FREE_FEATURES = [
  "Topographic profile, Fresnel clearance & interactive 2D crosshair",
  "Decimal & MGRS/USNG coordinates + ITU-R link budget telemetry",
  "Custom RF spectrum & presets (1\u00a0MHz\u00a0–\u00a0100\u00a0GHz)",
  // Non-breaking spaces keep coordinate & frequency ranges intact across line wraps
  "Global NASA SRTM90m coverage (+60°\u00a0N\u00a0/\u00a0-56°\u00a0S)",
]

// 1:1 parity with the Android Paywall
const PRO_FEATURES = [
  "Unlimited LOS & height iterations",
  "Branded A4 PDF site surveys (logo & contact details)",
  "Priority email support — fast-track responses & feature requests",
]

const BILLING_IDS: readonly Billing[] = ["annual", "monthly"]

const INITIAL_US_PRICING = getPricingForCountry(DEFAULT_COUNTRY)

/*
 * Card anatomy — five rows shared by both cards. On md+ each card is a CSS subgrid of the
 * parent, so header, price, plan panel, CTA and feature list line up across cards regardless
 * of copy length. On mobile the cards simply stack.
 */
const CARD_BASE =
  "relative flex flex-col overflow-hidden rounded-3xl md:row-span-5 md:grid md:grid-rows-subgrid md:gap-0"
const ROW_X = "px-5 sm:px-9"

const EYEBROW = "font-mono text-[11px] font-medium uppercase tracking-[0.14em]"

/* ------------------------------------------------------------------------------------------ */

function FeatureList({ items, tone }: { items: string[]; tone: "light" | "dark" }) {
  const dark = tone === "dark"
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={cn(
              "mt-[3px] grid size-4 shrink-0 place-items-center rounded-full",
              dark ? "bg-white/12 text-white" : "bg-zinc-100 text-zinc-900",
            )}
            aria-hidden="true"
          >
            <Check className="size-2.5" strokeWidth={3} />
          </span>
          <span className={cn("text-sm leading-[1.45] text-pretty", dark ? "text-zinc-200" : "text-zinc-700")}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Decorative LOS / Fresnel-zone schematic for the PRO surface. Purely ornamental. */
function FresnelSchematic() {
  return (
    <svg
      viewBox="0 0 320 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute right-5 top-6 hidden w-[104px] text-white [mask-image:linear-gradient(to_left,black_70%,transparent)] min-[360px]:block sm:right-9 sm:top-7 sm:w-36"
    >
      {/* terrain */}
      <path
        d="M0 104 L34 96 L62 99 L96 84 L128 90 L156 74 L186 86 L214 80 L246 92 L276 86 L320 98"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.25"
      />
      {/* masts */}
      <path d="M28 97 V46 M292 87 V36" stroke="currentColor" strokeOpacity="0.46" strokeWidth="1.25" />
      <circle cx="28" cy="46" r="2.25" fill="currentColor" fillOpacity="0.72" />
      <circle cx="292" cy="36" r="2.25" fill="currentColor" fillOpacity="0.72" />
      {/* line of sight */}
      <path d="M28 46 L292 36" stroke="currentColor" strokeOpacity="0.46" strokeWidth="1.25" />
      {/* first Fresnel zone */}
      <ellipse
        cx="160"
        cy="41"
        rx="132"
        ry="20"
        transform="rotate(-2.17 160 41)"
        stroke="currentColor"
        strokeOpacity="0.38"
        strokeWidth="1.25"
        strokeDasharray="2 4"
      />
    </svg>
  )
}

/* ------------------------------------------------------------------------------------------ */

export function PricingCards() {
  const [billing, setBilling] = useState<Billing>("annual")
  const [pricing, setPricing] = useState<ResolvedRegionalPricing>(INITIAL_US_PRICING)
  const radioRefs = useRef<Record<Billing, HTMLButtonElement | null>>({ annual: null, monthly: null })
  const isAnnual = billing === "annual"

  useEffect(() => {
    const queryCountry = normalizeCountryCode(new URLSearchParams(window.location.search).get("country"))
    if (queryCountry && Object.hasOwn(REGIONAL_PRICING, queryCountry)) {
      setPricing(getPricingForCountry(queryCountry))
      return
    }

    const controller = new AbortController()

    fetch("/api/geo", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<{ country?: unknown }>) : null))
      .then((data) => {
        if (!data || typeof data.country !== "string") return
        const geoCountry = normalizeCountryCode(data.country)
        if (geoCountry && Object.hasOwn(REGIONAL_PRICING, geoCountry)) {
          setPricing(getPricingForCountry(geoCountry))
        }
      })
      .catch(() => {
        // Ignore network or abort errors silently and keep canonical US/USD pricing.
      })

    return () => controller.abort()
  }, [])

  const freeDisplay = formatRegionalPrice(0, pricing.currency, { compactWhole: true })
  const monthlyDisplay = formatRegionalPrice(pricing.monthly, pricing.currency)
  const annualDisplay = formatRegionalPrice(pricing.annual, pricing.currency)
  const monthlyEquivalentDisplay = formatRegionalPrice(pricing.monthlyEquivalent, pricing.currency)
  const heroPriceDisplay = isAnnual ? monthlyEquivalentDisplay : monthlyDisplay

  const billingOptions: { id: Billing; label: string; amount: string; unit: string }[] = [
    { id: "annual", label: proAnnual.label, amount: annualDisplay, unit: "/yr" },
    { id: "monthly", label: proMonthly.label, amount: monthlyDisplay, unit: "/mo" },
  ]

  const handleRadioKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowRight" && e.key !== "ArrowUp" && e.key !== "ArrowLeft") return
    e.preventDefault()
    const direction = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1
    const nextId = BILLING_IDS[(currentIndex + direction + BILLING_IDS.length) % BILLING_IDS.length]
    setBilling(nextId)
    radioRefs.current[nextId]?.focus()
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-0">
      {/* ─────────────────────────────── Card 1: LinkSight Free ─────────────────────────────── */}
      <article
        aria-labelledby="plan-free"
        className={cn(CARD_BASE, "border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.04)]")}
      >
        {/* Header */}
        <div className={cn(ROW_X, "pt-8 sm:pt-9")}>
          <h2 id="plan-free" className="font-sans text-2xl font-semibold leading-tight tracking-tight text-zinc-900">
            LinkSight Free
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 text-pretty">
            For hobbyists, drone pilots, and occasional point-to-point link planning.
          </p>
        </div>

        {/* Price */}
        <div className={cn(ROW_X, "pt-7 sm:pt-8")}>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span
              className={cn(
                getPriceSizeClass(freeDisplay),
                "whitespace-nowrap font-semibold leading-none tracking-tight text-zinc-900 tabular-nums",
              )}
            >
              {freeDisplay}
            </span>
            <span className="text-sm text-zinc-600">forever</span>
          </div>
          <p className="mt-3 text-sm text-zinc-600">No credit card required</p>
        </div>

        {/* Plan panel: quota readout (mirrors the PRO billing selector) */}
        <div className={cn(ROW_X, "pt-6")}>
          <dl className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50/70 text-sm">
            <div className="flex min-h-12 items-center justify-between gap-4 px-4 py-3">
              <dt className="text-zinc-700">Daily LOS calculations</dt>
              <dd className="flex items-center gap-3">
                <span className="hidden gap-[3px] min-[380px]:flex" aria-hidden="true">
                  {Array.from({ length: freeDailyQuota }).map((_, i) => (
                    <span key={i} className="h-3 w-1.5 rounded-[1px] bg-zinc-800" />
                  ))}
                </span>
                <span className="font-mono font-medium text-zinc-900 tabular-nums">{freeDailyQuota}</span>
              </dd>
            </div>
            <div className="flex min-h-12 items-center justify-between gap-4 px-4 py-3">
              <dt className="text-zinc-700">Quota resets</dt>
              <dd className="font-mono font-medium text-zinc-900 tabular-nums">00:00 UTC</dd>
            </div>
          </dl>
        </div>

        {/* CTA */}
        <div className={cn(ROW_X, "border-b border-zinc-200 pb-7 pt-6 sm:pb-8")}>
          <a
            href={getPlayStoreUrl("free_cta")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("pricing_cta_click", {
                plan: "free",
                country: pricing.countryCode,
                currency: pricing.currency,
              })
            }
            className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white text-sm font-semibold text-zinc-900 transition-colors duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <span>Download Free</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              aria-hidden="true"
            />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* Features */}
        <div className={cn(ROW_X, "pb-8 pt-7 sm:pb-9")}>
          <p className={cn(EYEBROW, "mb-5 text-zinc-600")}>Includes</p>
          <FeatureList items={FREE_FEATURES} tone="light" />
        </div>
      </article>

      {/* ─────────────────────────────── Card 2: LinkSight PRO ─────────────────────────────── */}
      <article
        aria-labelledby="plan-pro"
        className={cn(
          CARD_BASE,
          "border border-white/10 bg-[#13151A] text-white",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_48px_-24px_rgba(19,21,26,0.45)]",
        )}
      >
        {/* Technical surface: hairline grid fading from the top-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_55%_at_100%_0%,black,transparent)]"
        />

        {/* Header */}
        <div className={cn(ROW_X, "relative pt-8 sm:pt-9")}>
          <FresnelSchematic />
          <h2 id="plan-pro" className="font-sans text-2xl font-semibold leading-tight tracking-tight text-white">
            <LinkSightProBrandTitle tone="dark" />
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300 text-pretty">
            For field engineers, WISP operators, and RF teams who need unlimited iterations.
          </p>
        </div>

        {/* Price — adaptive numerals + flex-wrap so long regional strings never clip */}
        <div className={cn(ROW_X, "relative pt-7 sm:pt-8")} aria-live="polite">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span
              className={cn(
                getPriceSizeClass(heroPriceDisplay),
                "whitespace-nowrap font-semibold leading-none tracking-tight text-white tabular-nums",
              )}
            >
              {heroPriceDisplay}
            </span>
            <span className="whitespace-nowrap text-sm text-zinc-400">/ mo</span>
            {isAnnual && (
              <span className="ml-1 whitespace-nowrap text-base font-normal text-zinc-400 tabular-nums">
                <span className="sr-only">down from </span>
                <s className="decoration-zinc-400/75">{monthlyDisplay}</s>
              </span>
            )}
          </div>
          <p className="mt-3 text-sm text-zinc-400">
            {isAnnual ? `${proAnnual.label} billing · Cancel anytime` : "Flexible billing · Cancel anytime"}
          </p>
        </div>

        {/* Plan panel: billing cycle selector (roving-tabindex radiogroup → keyboard accessible, no click focus ring) */}
        <div className={cn(ROW_X, "relative pt-6")}>
          <div
            role="radiogroup"
            aria-label="LinkSight PRO billing cycle"
            className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/15 text-sm"
          >
            {billingOptions.map((option, index) => {
              const selected = billing === option.id
              return (
                <button
                  key={option.id}
                  ref={(el) => {
                    radioRefs.current[option.id] = el
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setBilling(option.id)}
                  onKeyDown={(e) => handleRadioKeyDown(e, index)}
                  className={cn(
                    "flex min-h-12 w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors duration-150 motion-reduce:transition-none",
                    "first:rounded-t-[11px] last:rounded-b-[11px]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80",
                    selected ? "bg-white/[0.08]" : "hover:bg-white/[0.03]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-4 shrink-0 place-items-center rounded-full border transition-colors duration-150 motion-reduce:transition-none",
                      selected ? "border-white" : "border-zinc-400",
                    )}
                  >
                    <span
                      className={cn(
                        "size-2 rounded-full bg-white transition-transform duration-150 motion-reduce:transition-none",
                        selected ? "scale-100" : "scale-0",
                      )}
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className={cn("font-medium", selected ? "text-white" : "text-zinc-300")}>
                      {option.label}
                    </span>
                    {option.id === "annual" && pricing.savingsPercent > 0 && (
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-400">
                        Save {pricing.savingsPercent}%
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 whitespace-nowrap tabular-nums">
                    <span className={selected ? "text-white" : "text-zinc-300"}>{option.amount}</span>
                    <span className="text-zinc-400">{option.unit}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className={cn(ROW_X, "relative border-b border-white/10 pb-7 pt-6 sm:pb-8")}>
          <a
            href={getPlayStoreUrl(isAnnual ? "pro_annual_cta" : "pro_monthly_cta")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("pricing_cta_click", {
                plan: isAnnual ? "pro_annual" : "pro_monthly",
                country: pricing.countryCode,
                currency: pricing.currency,
              })
            }
            className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-[#13151A] transition-colors duration-200 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#13151A] motion-reduce:transition-none"
          >
            <span>{isAnnual ? "Get PRO Annual" : "Get PRO Monthly"}</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              aria-hidden="true"
            />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* Features */}
        <div className={cn(ROW_X, "relative pb-8 pt-7 sm:pb-9")}>
          <p className={cn(EYEBROW, "mb-5 text-zinc-400")}>Everything in Free, plus</p>
          <FeatureList items={PRO_FEATURES} tone="dark" />
        </div>
      </article>
    </div>
  )
}
