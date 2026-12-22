import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PricingCards } from "@/components/pricing-cards"

import { ArrowRight, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { releases } from "@/lib/changelog"
import { PRICING_CONFIG, formatPrice } from "@/lib/pricing"

const PAGE_URL = "https://linksightapp.com/pricing"
const { freeDailyQuota, proAnnual, proMonthly } = PRICING_CONFIG

const TITLE = "Pricing - Free & PRO Plans"
const OG_TITLE = "LinkSight Pricing - Free & PRO Plans"
const DESCRIPTION = `LinkSight pricing: start Free with ${freeDailyQuota} daily LOS calculations, or go PRO for unlimited iterations, branded PDF site surveys and priority support — ${formatPrice(proAnnual.price)}/yr ${proAnnual.label} or ${formatPrice(proMonthly.price)}/mo.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/pricing",
  },
  // Next.js shallow-merges openGraph per segment: restate every field from the root layout.
  openGraph: {
    type: "website",
    siteName: "LinkSight",
    locale: "en_US",
    url: PAGE_URL,
    title: OG_TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LinkSight - Instant Line of Sight & RF Planning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
}

const pricingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      "url": PAGE_URL,
      "name": OG_TITLE,
      "description": DESCRIPTION,
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://linksightapp.com/#website" },
      "about": { "@id": "https://linksightapp.com/#app" },
      "breadcrumb": { "@id": `${PAGE_URL}#breadcrumb` },
      "primaryImageOfPage": "https://linksightapp.com/og-image.jpg",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://linksightapp.com" },
        { "@type": "ListItem", "position": 2, "name": "Pricing", "item": PAGE_URL },
      ],
    },
  ],
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />

      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-28 sm:pt-32 pb-10 sm:pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-left mb-6 sm:mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-950 transition-colors group cursor-pointer"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform group-hover:-translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                aria-hidden="true"
              />
              <span>Back to Home</span>
            </Link>
          </div>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.08] mb-4 font-serif text-zinc-900 text-balance">
              Simple, transparent pricing
            </h1>
            <p className="text-zinc-600 max-w-2xl mx-auto leading-relaxed text-base sm:text-lg text-balance">
              Built for field engineers. Start for free, upgrade when you need more power.
            </p>
          </div>
        </section>

        {/* Pricing Cards Grid */}
        <section className="pb-24 px-4 sm:px-6" aria-label="Plans">
          <div className="max-w-4xl mx-auto">
            <PricingCards />

            {/* Changelog link */}
            <div className="mt-12 flex justify-center px-4">
              <Link
                href="/changelog"
                className="group inline-flex items-center gap-2.5 sm:gap-3 px-4 py-2 rounded-full border border-zinc-200/90 bg-white hover:border-zinc-400 hover:shadow-xs transition-all duration-200 motion-reduce:transition-none cursor-pointer"
              >
                <span className="font-mono text-[11px] font-semibold tracking-tight px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-100 shrink-0">
                  {releases[0].version}
                </span>
                <span className="text-xs sm:text-sm text-zinc-600">
                  Continuously improved{" "}
                  <span className="text-zinc-300 mx-1" aria-hidden="true">
                    —
                  </span>{" "}
                  <span className="font-medium text-zinc-900 transition-colors">
                    See recent updates in our Changelog
                  </span>
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-zinc-600 group-hover:text-zinc-950 group-hover:translate-x-0.5 transition-transform shrink-0 motion-reduce:transform-none motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Disclosures */}
            <p className="mt-8 text-[13px] text-zinc-600 max-w-2xl mx-auto text-center leading-relaxed text-pretty">
              Exact local currency pricing and applicable taxes/VAT are shown in-app before purchase. Subscriptions
              auto-renew and can be canceled anytime in Google Play.
            </p>
          </div>
        </section>
      </main>

      <Footer minimal={true} />
    </div>
  )
}
