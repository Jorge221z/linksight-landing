// Pure ESM deterministic parser & codegen for Google Play Console regional pricing exports.
// Zero external dependencies.

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, "..")

export const MONTHLY_SOURCE_PATH = path.join(ROOT_DIR, "data", "pricing", "monthly.txt")
export const ANNUAL_SOURCE_PATH = path.join(ROOT_DIR, "data", "pricing", "annual.txt")
export const OUTPUT_TS_PATH = path.join(ROOT_DIR, "lib", "regional-pricing.ts")

export const REST_OF_WORLD_KEY = "REST_OF_WORLD"

const PSEUDO_REGIONS = new Set(["EU", "EZ", "QO", "UN", "XA", "XB", "ZZ"])

/**
 * Returns true iff `code` is a canonical, non-deprecated ISO 3166-1 alpha-2 region code
 * (filters out CLDR transitional/deprecated aliases such as FX->FR, YU/CS->RS, HV->BF, DY->BJ, UK->GB).
 */
export function isCanonicalRegionCode(code) {
  if (!/^[A-Z]{2}$/.test(code) || PSEUDO_REGIONS.has(code)) return false
  try {
    return new Intl.Locale(`und-${code}`).region === code
  } catch {
    return false
  }
}

/**
 * Normalizes a country/region label for deterministic dictionary lookup:
 * - NFC Unicode normalization
 * - Unifies curly quotes/apostrophes to ASCII `'`
 * - Unifies en/em dashes to ASCII `-`
 * - Collapses whitespace and lowercases
 */
export function normalizeCountryName(name) {
  return String(name)
    .normalize("NFC")
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
}

/**
 * Explicit aliases for Google Play Console country/territory names and common CLDR variants.
 * Takes precedence over (and supplements) `Intl.DisplayNames(["en"], { type: "region" })`.
 */
const PLAY_CONSOLE_COUNTRY_ALIASES = {
  "antigua & barbuda": "AG",
  "antigua and barbuda": "AG",
  "bosnia & herzegovina": "BA",
  "bosnia and herzegovina": "BA",
  "british virgin islands": "VG",
  "cape verde": "CV",
  "cabo verde": "CV",
  "cayman islands": "KY",
  "congo - brazzaville": "CG",
  "congo (brazzaville)": "CG",
  "republic of the congo": "CG",
  "congo - kinshasa": "CD",
  "congo (kinshasa)": "CD",
  "congo (drc)": "CD",
  "democratic republic of the congo": "CD",
  "cote d'ivoire": "CI",
  "côte d'ivoire": "CI",
  "ivory coast": "CI",
  "czechia": "CZ",
  "czech republic": "CZ",
  "eswatini": "SZ",
  "swaziland": "SZ",
  "hong kong": "HK",
  "hong kong sar china": "HK",
  "macao": "MO",
  "macau": "MO",
  "macao sar china": "MO",
  "micronesia": "FM",
  "federated states of micronesia": "FM",
  "myanmar (burma)": "MM",
  "myanmar": "MM",
  "burma": "MM",
  "north macedonia": "MK",
  "macedonia": "MK",
  "palestine": "PS",
  "palestinian territories": "PS",
  "russia": "RU",
  "russian federation": "RU",
  "sao tome & principe": "ST",
  "são tomé & príncipe": "ST",
  "sao tome and principe": "ST",
  "south korea": "KR",
  "korea, republic of": "KR",
  "republic of korea": "KR",
  "st. kitts & nevis": "KN",
  "st kitts & nevis": "KN",
  "saint kitts and nevis": "KN",
  "st. lucia": "LC",
  "st lucia": "LC",
  "saint lucia": "LC",
  "st. vincent & grenadines": "VC",
  "saint vincent and the grenadines": "VC",
  "taiwan": "TW",
  "timor-leste": "TL",
  "east timor": "TL",
  "trinidad & tobago": "TT",
  "trinidad and tobago": "TT",
  "turkiye": "TR",
  "türkiye": "TR",
  "turkey": "TR",
  "turks & caicos islands": "TC",
  "turks and caicos islands": "TC",
  "u.s. virgin islands": "VI",
  "us virgin islands": "VI",
  "united states": "US",
  "united states of america": "US",
  "united kingdom": "GB",
  "vatican city": "VA",
  "holy see": "VA",
  "vietnam": "VN",
  "viet nam": "VN",
}

function buildRegionLookup() {
  const displayNames = new Intl.DisplayNames(["en"], { type: "region" })
  const map = new Map()

  for (let c1 = 65; c1 <= 90; c1++) {
    for (let c2 = 65; c2 <= 90; c2++) {
      const code = String.fromCharCode(c1) + String.fromCharCode(c2)
      if (!isCanonicalRegionCode(code)) continue
      let label
      try {
        label = displayNames.of(code)
      } catch {
        continue
      }
      if (!label || label === code || /unknown region/i.test(label)) continue
      map.set(normalizeCountryName(label), code)
    }
  }

  for (const [alias, code] of Object.entries(PLAY_CONSOLE_COUNTRY_ALIASES)) {
    map.set(normalizeCountryName(alias), code)
  }

  return map
}

const REGION_LOOKUP = buildRegionLookup()

/**
 * Resolves a raw Google Play Console country name to an ISO 3166-1 alpha-2 code
 * (or `REST_OF_WORLD_KEY` if the label is `"Rest of the world"`).
 */
export function resolveCountryCode(rawCountryName) {
  const normalized = normalizeCountryName(rawCountryName)
  if (!normalized) return null
  if (normalized === "rest of the world" || normalized === "other countries / regions") {
    return REST_OF_WORLD_KEY
  }
  return REGION_LOOKUP.get(normalized) ?? null
}

// Strict line classifiers for Google Play Console subscription price dumps:
// Price line: `<ISO-4217> <amount>` where commas are strictly 3-digit thousands separators and `.` is decimal.
const PRICE_LINE_RE = /^([A-Z]{3})\s+((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)$/
const LOOSE_PRICE_LOOKALIKE_RE = /^[A-Z]{3}\s+[\d.,]+$/

// Tax / VAT metadata line: `No VAT`, `21%`, `19.25%`, `Incl. VAT`, `Excl. VAT`, optionally `with N location override(s)`.
const TAX_LINE_RE =
  /^(?:No\s+VAT|\d+(?:\.\d+)?%\s*(?:VAT)?|(?:Incl\.|Excl\.|Includes|Excludes)\s*(?:VAT|tax)(?:\s+\d+(?:\.\d+)?%)?)(?:\s+with\s+\d+\s+location\s+overrides?)?$/i

// Optional Play Console UI tooltip line immediately following location-override tax lines.
const TOOLTIP_LINE_RE = /^Hover over to see all rates$/i

export function parseNumericAmount(rawNumeric, context) {
  if (!/^(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?$/.test(rawNumeric)) {
    throw new Error(`Invalid numeric amount "${rawNumeric}" (${context})`)
  }
  const value = Number(rawNumeric.replaceAll(",", ""))
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`Non-positive or non-finite amount "${rawNumeric}" -> ${value} (${context})`)
  }
  return value
}

/**
 * Deterministically parses a Google Play Console pricing `.txt` export.
 * Enforces strict block structure (`Country` -> `CURRENCY AMOUNT` -> `Tax/VAT` -> optional `Tooltip`)
 * and fails fast on any malformed block, unmapped country, or duplicate country.
 */
export function parsePricingExportText(text, sourceLabel = "export") {
  const rawLines = String(text).split(/\r?\n/)
  const entries = new Map()
  let restOfWorld = null

  // States: "EXPECT_COUNTRY" | "EXPECT_PRICE" | "EXPECT_TAX" | "AFTER_TAX"
  let state = "EXPECT_COUNTRY"
  let currentCountryName = ""
  let currentCountryLine = 0
  let currentCurrency = ""
  let currentAmount = 0

  const commitCurrent = () => {
    const code = resolveCountryCode(currentCountryName)
    if (!code) {
      throw new Error(
        `[${sourceLabel}:${currentCountryLine}] Unmapped country name "${currentCountryName}"`,
      )
    }

    const record = {
      countryName: currentCountryName,
      currency: currentCurrency,
      amount: currentAmount,
      line: currentCountryLine,
    }

    if (code === REST_OF_WORLD_KEY) {
      if (restOfWorld !== null) {
        throw new Error(
          `[${sourceLabel}:${currentCountryLine}] Duplicate "Rest of the world" entry (first seen at line ${restOfWorld.line})`,
        )
      }
      restOfWorld = record
      return
    }

    if (!isCanonicalRegionCode(code)) {
      throw new Error(
        `[${sourceLabel}:${currentCountryLine}] Invalid or non-canonical ISO-2 code "${code}" for "${currentCountryName}"`,
      )
    }

    if (entries.has(code)) {
      const prev = entries.get(code)
      throw new Error(
        `[${sourceLabel}:${currentCountryLine}] Duplicate ISO-2 code "${code}" ("${currentCountryName}" collides with "${prev.countryName}" at line ${prev.line})`,
      )
    }

    entries.set(code, record)
  }

  for (let i = 0; i < rawLines.length; i++) {
    const lineNo = i + 1
    const line = rawLines[i].trim()
    if (!line) continue

    if (state === "AFTER_TAX") {
      if (TOOLTIP_LINE_RE.test(line)) {
        state = "EXPECT_COUNTRY"
        continue
      }
      state = "EXPECT_COUNTRY"
    }

    if (state === "EXPECT_COUNTRY") {
      if (PRICE_LINE_RE.test(line) || LOOSE_PRICE_LOOKALIKE_RE.test(line)) {
        throw new Error(
          `[${sourceLabel}:${lineNo}] Expected country name, found price line "${line}"`,
        )
      }
      if (TAX_LINE_RE.test(line) || TOOLTIP_LINE_RE.test(line)) {
        throw new Error(
          `[${sourceLabel}:${lineNo}] Expected country name, found tax/tooltip line "${line}"`,
        )
      }
      currentCountryName = line.normalize("NFC")
      currentCountryLine = lineNo
      state = "EXPECT_PRICE"
      continue
    }

    if (state === "EXPECT_PRICE") {
      const match = PRICE_LINE_RE.exec(line)
      if (!match) {
        throw new Error(
          `[${sourceLabel}:${lineNo}] Expected "<CURRENCY> <AMOUNT>" for "${currentCountryName}", found "${line}"`,
        )
      }
      currentCurrency = match[1]
      currentAmount = parseNumericAmount(match[2], `${sourceLabel}:${lineNo} (${currentCountryName})`)
      state = "EXPECT_TAX"
      continue
    }

    if (state === "EXPECT_TAX") {
      if (!TAX_LINE_RE.test(line)) {
        throw new Error(
          `[${sourceLabel}:${lineNo}] Expected tax/VAT line for "${currentCountryName}", found "${line}"`,
        )
      }
      commitCurrent()
      state = "AFTER_TAX"
    }
  }

  if (state === "EXPECT_PRICE" || state === "EXPECT_TAX") {
    throw new Error(
      `[${sourceLabel}] Unexpected end of file inside incomplete entry for "${currentCountryName}" (started at line ${currentCountryLine})`,
    )
  }

  if (entries.size === 0) {
    throw new Error(`[${sourceLabel}] Parsed 0 country entries`)
  }

  return { entries, restOfWorld }
}

function validatePairInvariants(label, currencyMonthly, currencyAnnual, monthly, annual) {
  if (currencyMonthly !== currencyAnnual) {
    throw new Error(
      `Currency mismatch for ${label}: monthly has "${currencyMonthly}", annual has "${currencyAnnual}"`,
    )
  }
  if (!/^[A-Z]{3}$/.test(currencyMonthly)) {
    throw new Error(`Invalid ISO-4217 currency code "${currencyMonthly}" for ${label}`)
  }
  if (!Number.isFinite(monthly) || monthly <= 0) {
    throw new Error(`Invalid monthly price ${monthly} for ${label}`)
  }
  if (!Number.isFinite(annual) || annual <= 0) {
    throw new Error(`Invalid annual price ${annual} for ${label}`)
  }
  if (annual <= monthly) {
    throw new Error(
      `Sanity invariant failed for ${label}: annual (${annual}) must be > monthly (${monthly})`,
    )
  }
  if (annual >= monthly * 12) {
    throw new Error(
      `Sanity invariant failed for ${label}: annual (${annual}) must be < monthly * 12 (${monthly * 12})`,
    )
  }
}

/**
 * Cross-validates parsed monthly & annual maps and returns sorted pricing records.
 */
export function mergeAndValidatePricing(monthlyParsed, annualParsed) {
  const monthlyCodes = [...monthlyParsed.entries.keys()].sort()
  const annualCodes = [...annualParsed.entries.keys()].sort()

  const missingInAnnual = monthlyCodes.filter((c) => !annualParsed.entries.has(c))
  const missingInMonthly = annualCodes.filter((c) => !monthlyParsed.entries.has(c))

  if (missingInAnnual.length > 0) {
    throw new Error(`Countries present in monthly.txt but missing in annual.txt: ${missingInAnnual.join(", ")}`)
  }
  if (missingInMonthly.length > 0) {
    throw new Error(`Countries present in annual.txt but missing in monthly.txt: ${missingInMonthly.join(", ")}`)
  }

  if (Boolean(monthlyParsed.restOfWorld) !== Boolean(annualParsed.restOfWorld)) {
    throw new Error(
      `"Rest of the world" presence mismatch: monthly=${Boolean(monthlyParsed.restOfWorld)}, annual=${Boolean(annualParsed.restOfWorld)}`,
    )
  }

  const regionalPricing = {}
  for (const code of monthlyCodes) {
    const m = monthlyParsed.entries.get(code)
    const a = annualParsed.entries.get(code)
    validatePairInvariants(`${code} (${m.countryName})`, m.currency, a.currency, m.amount, a.amount)

    regionalPricing[code] = {
      countryName: m.countryName,
      currency: m.currency,
      monthly: m.amount,
      annual: a.amount,
    }
  }

  if (!regionalPricing.US) {
    throw new Error(`Canonical default country "US" is missing from regional pricing exports`)
  }

  let restOfWorldPricing = null
  if (monthlyParsed.restOfWorld && annualParsed.restOfWorld) {
    const m = monthlyParsed.restOfWorld
    const a = annualParsed.restOfWorld
    validatePairInvariants("Rest of the world", m.currency, a.currency, m.amount, a.amount)
    restOfWorldPricing = {
      countryName: "Rest of the world",
      currency: m.currency,
      monthly: m.amount,
      annual: a.amount,
    }
  }

  return { regionalPricing, restOfWorldPricing }
}

export function renderRegionalPricingTs({ regionalPricing, restOfWorldPricing }) {
  const codes = Object.keys(regionalPricing).sort()
  const lines = [
    "// AUTO-GENERATED by scripts/generate-regional-pricing.mjs — do not edit manually",
    "",
    "export interface RegionalPriceEntry {",
    "  readonly countryName: string",
    "  readonly currency: string",
    "  readonly monthly: number",
    "  readonly annual: number",
    "}",
    "",
    "export const REGIONAL_PRICING: Readonly<Record<string, RegionalPriceEntry>> = {",
  ]

  for (const code of codes) {
    const entry = regionalPricing[code]
    lines.push(
      `  ${code}: { countryName: ${JSON.stringify(entry.countryName)}, currency: ${JSON.stringify(entry.currency)}, monthly: ${entry.monthly}, annual: ${entry.annual} },`,
    )
  }

  lines.push("} as const")
  lines.push("")

  if (restOfWorldPricing) {
    lines.push(
      `export const REST_OF_WORLD_PRICING: RegionalPriceEntry | null = { countryName: ${JSON.stringify(restOfWorldPricing.countryName)}, currency: ${JSON.stringify(restOfWorldPricing.currency)}, monthly: ${restOfWorldPricing.monthly}, annual: ${restOfWorldPricing.annual} }`,
    )
  } else {
    lines.push("export const REST_OF_WORLD_PRICING: RegionalPriceEntry | null = null")
  }

  lines.push("")
  return lines.join("\n")
}

export function generateRegionalPricingFile({
  monthlyPath = MONTHLY_SOURCE_PATH,
  annualPath = ANNUAL_SOURCE_PATH,
  outputPath = OUTPUT_TS_PATH,
} = {}) {
  const monthlyText = fs.readFileSync(monthlyPath, "utf8")
  const annualText = fs.readFileSync(annualPath, "utf8")

  const monthlyParsed = parsePricingExportText(monthlyText, "monthly.txt")
  const annualParsed = parsePricingExportText(annualText, "annual.txt")

  const merged = mergeAndValidatePricing(monthlyParsed, annualParsed)
  const tsSource = renderRegionalPricingTs(merged)

  fs.mkdirSync(path.dirname(outputPath), { recursive: true })
  fs.writeFileSync(outputPath, tsSource, "utf8")

  const entries = Object.values(merged.regionalPricing)
  const currencies = new Set(entries.map((e) => e.currency))
  const savings = entries.map((e) => Math.round((1 - e.annual / (e.monthly * 12)) * 100))
  const minSavings = Math.min(...savings)
  const maxSavings = Math.max(...savings)

  return {
    countryCount: entries.length,
    currencyCount: currencies.size,
    currencies: [...currencies].sort(),
    minSavings,
    maxSavings,
    hasRestOfWorld: merged.restOfWorldPricing !== null,
    outputPath,
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const stats = generateRegionalPricingFile()
    console.log(
      [
        `Generated ${path.relative(ROOT_DIR, stats.outputPath)}`,
        `  Countries:         ${stats.countryCount}`,
        `  Unique currencies: ${stats.currencyCount}`,
        `  Savings range:     ${stats.minSavings}% – ${stats.maxSavings}%`,
        `  Rest of the world: ${stats.hasRestOfWorld ? "present" : "not present"}`,
      ].join("\n"),
    )
  } catch (err) {
    console.error("Failed to generate regional pricing:", err instanceof Error ? err.message : err)
    process.exit(1)
  }
}
