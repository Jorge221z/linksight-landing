import { PRICING_CONFIG } from "./pricing"
import { REGIONAL_PRICING, REST_OF_WORLD_PRICING, type RegionalPriceEntry } from "./regional-pricing"

export const DEFAULT_COUNTRY = "US"

/**
 * Currencies that should always display with 0 decimal places (minor units unused or zero-decimal ISO 4217).
 * Supplements `Intl.NumberFormat` resolved currency digits for cross-runtime determinism.
 */
const ZERO_DECIMAL_CURRENCIES = new Set([
  "BIF",
  "CLP",
  "COP",
  "DJF",
  "GNF",
  "HUF",
  "IDR",
  "IQD",
  "ISK",
  "JPY",
  "KMF",
  "KRW",
  "MGA",
  "MMK",
  "PKR",
  "PYG",
  "RWF",
  "UGX",
  "VND",
  "VUV",
  "XAF",
  "XOF",
  "XPF",
])

export interface ResolvedRegionalPricing {
  readonly countryCode: string
  readonly countryName: string
  readonly isFallback: boolean
  readonly currency: string
  readonly monthly: number
  readonly annual: number
  readonly monthlyEquivalent: number
  readonly savingsPercent: number
}

/**
 * Trims, uppercases, and validates an ISO 3166-1 alpha-2 country code (`/^[A-Z]{2}$/`).
 */
export function normalizeCountryCode(raw: string | null | undefined): string | null {
  if (typeof raw !== "string") return null
  const normalized = raw.trim().toUpperCase()
  if (!/^[A-Z]{2}$/.test(normalized)) {
    return null
  }
  return normalized
}

/**
 * Extracts and normalizes Vercel's `x-vercel-ip-country` geo header.
 */
export function extractCountryFromHeaders(headers: Pick<Headers, "get">): string | null {
  return normalizeCountryCode(headers.get("x-vercel-ip-country"))
}

function toResolvedPricing(
  countryCode: string,
  entry: RegionalPriceEntry,
  isFallback: boolean,
): ResolvedRegionalPricing {
  const monthlyEquivalent = entry.annual / 12
  const savingsPercent = Math.round((1 - entry.annual / (entry.monthly * 12)) * 100)

  return {
    countryCode,
    countryName: entry.countryName,
    isFallback,
    currency: entry.currency,
    monthly: entry.monthly,
    annual: entry.annual,
    monthlyEquivalent,
    savingsPercent,
  }
}

/**
 * Resolves regional pricing for an ISO-2 country code, falling back deterministically
 * to `DEFAULT_COUNTRY` (`"US"`), then `REST_OF_WORLD_PRICING`, then `PRICING_CONFIG` (`USD`).
 */
export function getPricingForCountry(countryCode: string | null | undefined): ResolvedRegionalPricing {
  const normalized = normalizeCountryCode(countryCode)
  if (normalized && Object.hasOwn(REGIONAL_PRICING, normalized)) {
    return toResolvedPricing(normalized, REGIONAL_PRICING[normalized], false)
  }

  const fallbackEntry: RegionalPriceEntry =
    REGIONAL_PRICING[DEFAULT_COUNTRY] ??
    REST_OF_WORLD_PRICING ?? {
      countryName: "United States",
      currency: PRICING_CONFIG.currency,
      monthly: PRICING_CONFIG.proMonthly.price,
      annual: PRICING_CONFIG.proAnnual.price,
    }

  return toResolvedPricing(DEFAULT_COUNTRY, fallbackEntry, true)
}

function getCurrencyDefaultDigits(currency: string): number {
  if (ZERO_DECIMAL_CURRENCIES.has(currency)) return 0
  try {
    const resolved = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      currencyDisplay: "symbol",
    }).resolvedOptions()
    return resolved.maximumFractionDigits ?? 2
  } catch {
    return 2
  }
}

export interface FormatRegionalPriceOptions {
  /** Omit trailing `.00` on exact whole-number amounts (defaults to `true`). */
  compactWhole?: boolean
}

/**
 * Formats a regional currency amount unambiguously in `en-US` locale (`$`, `€`, `£`, `¥`, `A$`, `CA$`, `MX$`, `R$`, `ARS`, `DZD`, etc.):
 * - Respects zero-decimal currencies (`JPY`, `KRW`, `VND`, `IDR`, `CLP`, `HUF`, `COP`, `UGX`, `RWF`, etc.).
 * - Rounds fractional amounts (such as `monthlyEquivalent = annual / 12`) cleanly to at most 2 decimals,
 *   or 0 decimals for large derived fractions (`>= 1000` with repeating decimals).
 * - Omits trailing `.00` on clean whole numbers when `compactWhole` is enabled (default `true`) or `amount >= 1000`.
 */
export function formatRegionalPrice(
  amount: number,
  currency: string,
  options?: FormatRegionalPriceOptions,
): string {
  const normalizedCurrency = currency.trim().toUpperCase()
  const compactWhole = options?.compactWhole ?? true
  const currencyDigits = getCurrencyDefaultDigits(normalizedCurrency)

  const absAmount = Math.abs(amount)
  let minDigits: number
  let maxDigits: number

  if (currencyDigits === 0) {
    minDigits = 0
    maxDigits = 0
  } else {
    // Cap display precision at 2 decimals so derived equivalents (and 3-decimal currencies) stay clean.
    const roundedToCents = Math.round(amount * 100) / 100
    const isWholeAfterRounding = Number.isInteger(roundedToCents)
    const isInexactDerivedFraction = Math.abs(amount * 100 - Math.round(amount * 100)) > 1e-6

    if (isWholeAfterRounding && (compactWhole || absAmount >= 1000)) {
      minDigits = 0
      maxDigits = 0
    } else if (absAmount >= 1000 && isInexactDerivedFraction) {
      // Derived `annual / 12` on >= 1000 currencies (e.g. UZS 21,708.333... -> UZS 21,708)
      minDigits = 0
      maxDigits = 0
    } else {
      minDigits = 2
      maxDigits = 2
    }
  }

  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: normalizedCurrency,
    currencyDisplay: "symbol",
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
  }).format(amount)

  // Normalize NBSP / NNBSP to regular spaces while CSS `whitespace-nowrap` prevents mid-price line breaks.
  return formatted.replace(/[\u00a0\u202f]/g, " ")
}

/**
 * Adaptive Tailwind font-size classes for the PRO card hero price numeral so long regional strings
 * (`ARS 5,172.70`, `IDR 29,083`, `UZS 46,560`) never overflow on 375px mobile or desktop cards.
 */
export function getPriceSizeClass(formattedPrice: string): string {
  const length = formattedPrice.trim().length
  if (length <= 6) {
    return "text-4xl sm:text-[2.75rem]"
  }
  if (length <= 9) {
    return "text-3xl sm:text-4xl"
  }
  return "text-2xl sm:text-[2rem]"
}
