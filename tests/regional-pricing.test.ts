import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"

import { GET as getGeo } from "@/app/api/geo/route"
import { REGIONAL_PRICING, REST_OF_WORLD_PRICING } from "@/lib/regional-pricing"
import {
  DEFAULT_COUNTRY,
  extractCountryFromHeaders,
  formatRegionalPrice,
  getPriceSizeClass,
  getPricingForCountry,
  normalizeCountryCode,
} from "@/lib/regional-pricing-utils"
import {
  ANNUAL_SOURCE_PATH,
  MONTHLY_SOURCE_PATH,
  OUTPUT_TS_PATH,
  isCanonicalRegionCode,
  mergeAndValidatePricing,
  parsePricingExportText,
  renderRegionalPricingTs,
} from "../scripts/generate-regional-pricing.mjs"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, "..")

describe("1. Source-to-Generated Parity & Parser Integrity", () => {
  it("parses monthly.txt and annual.txt with 100% parity against REGIONAL_PRICING (0 dropped, 0 duplicates)", () => {
    const monthlyRaw = fs.readFileSync(MONTHLY_SOURCE_PATH, "utf8")
    const annualRaw = fs.readFileSync(ANNUAL_SOURCE_PATH, "utf8")

    const monthlyParsed = parsePricingExportText(monthlyRaw, "monthly.txt")
    const annualParsed = parsePricingExportText(annualRaw, "annual.txt")

    assert.equal(monthlyParsed.entries.size, annualParsed.entries.size)
    assert.ok(
      monthlyParsed.entries.size > 100,
      `Expected > 100 countries, parsed ${monthlyParsed.entries.size}`,
    )

    const generatedCodes = Object.keys(REGIONAL_PRICING)
    assert.equal(generatedCodes.length, monthlyParsed.entries.size)

    for (const [code, monthlyEntry] of monthlyParsed.entries.entries()) {
      const annualEntry = annualParsed.entries.get(code)
      assert.ok(annualEntry, `Missing ${code} in annual.txt`)

      const generated = REGIONAL_PRICING[code]
      assert.ok(generated, `Missing ${code} in REGIONAL_PRICING`)
      assert.equal(generated.currency, monthlyEntry.currency)
      assert.equal(generated.currency, annualEntry.currency)
      assert.equal(generated.monthly, monthlyEntry.amount)
      assert.equal(generated.annual, annualEntry.amount)
      assert.equal(generated.countryName, monthlyEntry.countryName)
    }

    const merged = mergeAndValidatePricing(monthlyParsed, annualParsed)
    const expectedTs = renderRegionalPricingTs(merged)
    const diskTs = fs.readFileSync(OUTPUT_TS_PATH, "utf8")
    assert.equal(diskTs, expectedTs, "lib/regional-pricing.ts is out of sync with generator output")
    assert.equal(REST_OF_WORLD_PRICING, merged.restOfWorldPricing)
  })

  it("confirms public/pricing_info directory does not exist publicly", () => {
    const legacyPublicDir = path.join(ROOT_DIR, "public", "pricing_info")
    assert.equal(fs.existsSync(legacyPublicDir), false)
  })

  it("handles 'Rest of the world' explicitly and fails fast on malformed or inconsistent inputs", () => {
    const rowMonthly = parsePricingExportText(
      "United States\nUSD 4.99\nNo VAT\nRest of the world\nUSD 3.49\nIncl. VAT",
      "monthly-test",
    )
    const rowAnnual = parsePricingExportText(
      "United States\nUSD 29.99\nNo VAT\nRest of the world\nUSD 18.99\nIncl. VAT",
      "annual-test",
    )
    const merged = mergeAndValidatePricing(rowMonthly, rowAnnual)
    assert.deepEqual(merged.restOfWorldPricing, {
      countryName: "Rest of the world",
      currency: "USD",
      monthly: 3.49,
      annual: 18.99,
    })

    // Unmapped country -> fail fast
    assert.throws(
      () => parsePricingExportText("Atlantis\nUSD 4.99\nNo VAT", "bad-country"),
      /Unmapped country name "Atlantis"/,
    )

    // Duplicate country -> fail fast
    assert.throws(
      () =>
        parsePricingExportText(
          "Spain\nEUR 4.99\n21%\nSpain\nEUR 4.99\n21%",
          "dup-country",
        ),
      /Duplicate ISO-2 code "ES"/,
    )

    // Mismatched currency -> fail fast
    assert.throws(() => {
      const m = parsePricingExportText("United States\nUSD 4.99\nNo VAT", "m")
      const a = parsePricingExportText("United States\nEUR 29.99\nNo VAT", "a")
      mergeAndValidatePricing(m, a)
    }, /Currency mismatch/)

    // Sanity invariant: annual <= monthly -> fail fast
    assert.throws(() => {
      const m = parsePricingExportText("United States\nUSD 29.99\nNo VAT", "m")
      const a = parsePricingExportText("United States\nUSD 4.99\nNo VAT", "a")
      mergeAndValidatePricing(m, a)
    }, /Sanity invariant failed/)

    // Sanity invariant: annual >= monthly * 12 -> fail fast
    assert.throws(() => {
      const m = parsePricingExportText("United States\nUSD 4.99\nNo VAT", "m")
      const a = parsePricingExportText("United States\nUSD 60.00\nNo VAT", "a")
      mergeAndValidatePricing(m, a)
    }, /Sanity invariant failed/)
  })
})

describe("2. Global Mathematical Sanity Across EVERY Country in REGIONAL_PRICING", () => {
  const entries = Object.entries(REGIONAL_PRICING)

  it("enforces ISO codes, currency codes, price ordering, and savings bounds for all countries", () => {
    assert.ok(entries.length >= 170)

    for (const [code, entry] of entries) {
      assert.match(code, /^[A-Z]{2}$/, `Invalid ISO-2 key: ${code}`)
      assert.ok(isCanonicalRegionCode(code), `Non-canonical or deprecated region code: ${code}`)
      assert.match(entry.currency, /^[A-Z]{3}$/, `Invalid ISO-4217 currency for ${code}: ${entry.currency}`)

      assert.ok(Number.isFinite(entry.monthly) && entry.monthly > 0, `Invalid monthly for ${code}`)
      assert.ok(Number.isFinite(entry.annual) && entry.annual > 0, `Invalid annual for ${code}`)
      assert.ok(
        entry.annual > entry.monthly,
        `Expected annual (${entry.annual}) > monthly (${entry.monthly}) for ${code}`,
      )
      assert.ok(
        entry.annual < entry.monthly * 12,
        `Expected annual (${entry.annual}) < monthly * 12 (${entry.monthly * 12}) for ${code}`,
      )

      const resolved = getPricingForCountry(code)
      assert.equal(resolved.isFallback, false)
      assert.equal(resolved.countryCode, code)
      assert.ok(Number.isInteger(resolved.savingsPercent), `Non-integer savingsPercent for ${code}`)
      assert.ok(
        resolved.savingsPercent > 15 && resolved.savingsPercent < 75,
        `Outlier savingsPercent ${resolved.savingsPercent}% for ${code}`,
      )
    }
  })
})

describe("3. Spot-Check Exact Raw Values from Play Console Exports", () => {
  const expectedSpotChecks: Record<string, { currency: string; monthly: number; annual: number }> = {
    US: { currency: "USD", monthly: 4.99, annual: 29.99 },
    ES: { currency: "EUR", monthly: 4.99, annual: 29.99 },
    DZ: { currency: "DZD", monthly: 450, annual: 2700 },
    AR: { currency: "ARS", monthly: 5172.7, annual: 31200 },
    AU: { currency: "AUD", monthly: 7.49, annual: 44.99 },
    GB: { currency: "GBP", monthly: 3.99, annual: 24.99 },
    JP: { currency: "JPY", monthly: 780, annual: 4700 },
    BR: { currency: "BRL", monthly: 17.99, annual: 109.99 },
    MX: { currency: "MXN", monthly: 69, annual: 449 },
    IN: { currency: "INR", monthly: 390, annual: 2100 },
    CO: { currency: "COP", monthly: 12000, annual: 66000 },
    FR: { currency: "EUR", monthly: 4.99, annual: 29.99 },
    RS: { currency: "RSD", monthly: 399, annual: 2499 },
    HK: { currency: "HKD", monthly: 34.9, annual: 208 },
    MO: { currency: "MOP", monthly: 35.88, annual: 199 },
    KR: { currency: "KRW", monthly: 6500, annual: 39000 },
    TR: { currency: "TRY", monthly: 189.99, annual: 1179.99 },
    CI: { currency: "XOF", monthly: 2300, annual: 13900 },
    JO: { currency: "JOD", monthly: 2.45, annual: 13.6 },
    VN: { currency: "VND", monthly: 91000, annual: 500000 },
  }

  it("matches exact monthly, annual, and currency values from data/pricing/*.txt", () => {
    for (const [code, expected] of Object.entries(expectedSpotChecks)) {
      const actual = REGIONAL_PRICING[code]
      assert.ok(actual, `Expected ${code} to exist in REGIONAL_PRICING`)
      assert.equal(actual.currency, expected.currency, `${code} currency mismatch`)
      assert.equal(actual.monthly, expected.monthly, `${code} monthly mismatch`)
      assert.equal(actual.annual, expected.annual, `${code} annual mismatch`)
    }
  })
})

describe("4. Lookup & Fallback Behavior", () => {
  it("normalizes lowercase, mixed-case, and padded ISO-2 codes", () => {
    assert.equal(normalizeCountryCode("es"), "ES")
    assert.equal(normalizeCountryCode(" aR "), "AR")
    assert.equal(normalizeCountryCode("AU"), "AU")

    const es = getPricingForCountry("es")
    assert.equal(es.countryCode, "ES")
    assert.equal(es.currency, "EUR")
    assert.equal(es.isFallback, false)

    const ar = getPricingForCountry(" aR ")
    assert.equal(ar.countryCode, "AR")
    assert.equal(ar.currency, "ARS")
    assert.equal(ar.isFallback, false)

    const au = getPricingForCountry("AU")
    assert.equal(au.countryCode, "AU")
    assert.equal(au.currency, "AUD")
    assert.equal(au.isFallback, false)

    const us = getPricingForCountry("US")
    assert.equal(us.countryCode, "US")
    assert.equal(us.currency, "USD")
    assert.equal(us.isFallback, false)
  })

  it("falls back cleanly to US (USD, isFallback: true) for invalid or unknown codes", () => {
    const invalidInputs: Array<string | null | undefined> = [
      null,
      undefined,
      "",
      "   ",
      "ZZ",
      "123",
      "INVALID",
      "U",
      "T1",
    ]

    for (const input of invalidInputs) {
      const resolved = getPricingForCountry(input)
      assert.equal(resolved.countryCode, DEFAULT_COUNTRY, `Fallback countryCode failed for ${String(input)}`)
      assert.equal(resolved.currency, "USD", `Fallback currency failed for ${String(input)}`)
      assert.equal(resolved.isFallback, true, `Expected isFallback=true for ${String(input)}`)
      assert.equal(resolved.monthly, 4.99)
      assert.equal(resolved.annual, 29.99)
      assert.equal(resolved.savingsPercent, 50)
    }
  })
})

describe("5. Formatting & Long-Currency Safety", () => {
  it("formats USD, EUR, GBP, AUD, ARS, DZD, JPY, VND, IDR, COP, BRL cleanly and unambiguously", () => {
    assert.equal(formatRegionalPrice(4.99, "USD"), "$4.99")
    assert.equal(formatRegionalPrice(0, "USD", { compactWhole: true }), "$0")
    assert.equal(formatRegionalPrice(4.99, "EUR"), "€4.99")
    assert.equal(formatRegionalPrice(0, "EUR", { compactWhole: true }), "€0")
    assert.equal(formatRegionalPrice(3.99, "GBP"), "£3.99")
    assert.equal(formatRegionalPrice(7.49, "AUD"), "A$7.49")
    assert.equal(formatRegionalPrice(0, "AUD", { compactWhole: true }), "A$0")
    assert.equal(formatRegionalPrice(5172.7, "ARS"), "ARS 5,172.70")
    assert.equal(formatRegionalPrice(31200, "ARS"), "ARS 31,200")
    assert.equal(formatRegionalPrice(450, "DZD"), "DZD 450")
    assert.equal(formatRegionalPrice(2700, "DZD"), "DZD 2,700")
    assert.equal(formatRegionalPrice(780, "JPY"), "¥780")
    assert.equal(formatRegionalPrice(4700 / 12, "JPY"), "¥392")
    assert.equal(formatRegionalPrice(91000, "VND"), "₫91,000")
    assert.equal(formatRegionalPrice(62000, "IDR"), "IDR 62,000")
    assert.equal(formatRegionalPrice(12000, "COP"), "COP 12,000")
    assert.equal(formatRegionalPrice(17.99, "BRL"), "R$17.99")

    // Non-USD dollar/peso currencies MUST NOT render as bare `$`
    const nonUsdDollarOrPesoCurrencies = [
      "AUD",
      "CAD",
      "HKD",
      "MXN",
      "NZD",
      "SGD",
      "TWD",
      "ARS",
      "BRL",
      "CLP",
      "COP",
      "PHP",
    ]
    for (const currency of nonUsdDollarOrPesoCurrencies) {
      const formatted = formatRegionalPrice(19.99, currency)
      assert.ok(formatted.length > 0)
      assert.ok(
        !formatted.startsWith("$"),
        `Expected ${currency} not to format with bare '$', got "${formatted}"`,
      )
    }

    // Every single generated country formats cleanly across free, monthly, annual, and monthlyEquivalent
    for (const code of Object.keys(REGIONAL_PRICING)) {
      const p = getPricingForCountry(code)
      for (const str of [
        formatRegionalPrice(0, p.currency, { compactWhole: true }),
        formatRegionalPrice(p.monthly, p.currency),
        formatRegionalPrice(p.annual, p.currency),
        formatRegionalPrice(p.monthlyEquivalent, p.currency),
      ]) {
        assert.ok(str.length >= 2, `Empty/invalid formatted string "${str}" for ${code}`)
        assert.ok(!str.includes("NaN"), `NaN in formatted string "${str}" for ${code}`)
      }
    }
  })

  it("steps down hero price typography classes via getPriceSizeClass()", () => {
    const shortClass = getPriceSizeClass("$2.49")
    const mediumClass = getPriceSizeClass("DZD 450")
    const longArsClass = getPriceSizeClass("ARS 5,172.70")
    const longVndClass = getPriceSizeClass("VND 129,000")

    assert.equal(shortClass, "text-4xl sm:text-[2.75rem]")
    assert.equal(getPriceSizeClass("€2.50"), shortClass)

    assert.equal(mediumClass, "text-3xl sm:text-4xl")
    assert.equal(getPriceSizeClass("CA$6.49"), mediumClass)

    assert.equal(longArsClass, "text-2xl sm:text-[2rem]")
    assert.equal(longVndClass, longArsClass)

    assert.notEqual(shortClass, mediumClass)
    assert.notEqual(mediumClass, longArsClass)
  })
})

describe("6. /api/geo Edge Route Handler", () => {
  it("returns normalized ISO-2 country and strict no-store Cache-Control for valid header", async () => {
    const req = new Request("https://linksightapp.com/api/geo", {
      headers: { "x-vercel-ip-country": " es " },
    })
    const res = getGeo(req)
    assert.equal(res.status, 200)

    const cacheControl = res.headers.get("Cache-Control") ?? ""
    assert.ok(cacheControl.includes("no-store"), `Expected no-store in Cache-Control, got "${cacheControl}"`)

    const body = (await res.json()) as { country: string | null }
    assert.deepEqual(body, { country: "ES" })
  })

  it("returns { country: null } with strict no-store Cache-Control for missing or malformed headers", async () => {
    const malformedValues: Array<string | null> = [null, "", "   ", "USA", "12", "U", "e1"]

    for (const value of malformedValues) {
      const headers = new Headers()
      if (value !== null) {
        headers.set("x-vercel-ip-country", value)
      }
      assert.equal(extractCountryFromHeaders(headers), null)

      const req = new Request("https://linksightapp.com/api/geo", { headers })
      const res = getGeo(req)
      assert.equal(res.status, 200)

      const cacheControl = res.headers.get("Cache-Control") ?? ""
      assert.ok(cacheControl.includes("no-store"), `Expected no-store in Cache-Control, got "${cacheControl}"`)

      const body = (await res.json()) as { country: string | null }
      assert.deepEqual(body, { country: null })
    }
  })
})
