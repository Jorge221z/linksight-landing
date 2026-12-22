import { PRICING_CONFIG, formatPrice } from "@/lib/pricing"

export interface FAQItem {
  question: string
  answer: string
}

const { freeDailyQuota, proAnnual, proMonthly } = PRICING_CONFIG

/** Home page FAQ — shared by the visible FAQ section and its FAQPage JSON-LD (rendered only on `/`). */
export const faqs: FAQItem[] = [
  {
    question: "Is it really free?",
    answer: `Yes! You get ${freeDailyQuota} free calculations every single day. This includes full access to all frequency presets, custom spectrum inputs (1 MHz – 100 GHz), and elevation graphs. No credit card required.`,
  },
  {
    question: "What is included in LinkSight PRO?",
    answer: `LinkSight PRO includes unlimited LOS & height iterations, branded A4 PDF site surveys with your logo and contact details, and priority email support. Choose ${proAnnual.label} at ${formatPrice(proAnnual.price)}/year (${formatPrice(proAnnual.monthlyEquivalent)}/mo) or ${proMonthly.label} at ${formatPrice(proMonthly.price)}/month. Exact local pricing is shown in Google Play before purchase.`,
  },
  {
    question: "Where does the elevation data come from?",
    answer:
      "We use the SRTM90m (Shuttle Radar Topography Mission) global database, which provides reliable and consistent 90-meter resolution topographic data for almost anywhere on Earth.",
  },
  {
    question: "Do I need an internet connection?",
    answer:
      "Yes. The app downloads the specific elevation profile for your selected path in milliseconds from our high-speed servers, meaning you don't need to store gigabytes of maps on your phone.",
  },
]
