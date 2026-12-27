import { PLAY_STORE_BASE_URL, PRICING_CONFIG } from "@/lib/pricing"
import { releases } from "@/lib/changelog"
import { faqs } from "@/lib/faq"

const { currency, proAnnual, proMonthly } = PRICING_CONFIG
const LATEST_SOFTWARE_VERSION = releases[0].version.replace(/^v/, "")

/** Site-wide JSON-LD (Person, MobileApplication, WebSite). Rendered in the root layout. */
export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://jorgemunoz.pro/#person",
        "name": "Jorge Muñoz Castillo",
        "jobTitle": "Full Stack & Mobile Developer",
        "url": "https://jorgemunoz.pro",
        "sameAs": [
          "https://github.com/Jorge221z",
          "https://www.linkedin.com/in/jorge-muñoz-castillo",
          "https://linksightapp.com"
        ]
      },
      {
        "@type": "MobileApplication",
        "@id": "https://linksightapp.com/#app",
        "name": "LinkSight",
        "operatingSystem": "Android",
        "applicationCategory": "UtilitiesApplication",
        "description": "Instant Line of Sight. Zero Guesswork. Verify point-to-point wireless viability with global SRTM topographic data, straight from your pocket.",
        "url": "https://linksightapp.com",
        "installUrl": PLAY_STORE_BASE_URL,
        "image": "https://linksightapp.com/og-image.jpg",
        "screenshot": [
          "https://linksightapp.com/calc_graph_viable.png",
          "https://linksightapp.com/calc_graph_marginal.png",
          "https://linksightapp.com/calc_graph_obstructed.png"
        ],
        "softwareVersion": LATEST_SOFTWARE_VERSION,
        "offers": [
          {
            "@type": "Offer",
            "name": "LinkSight Free",
            "price": "0",
            "priceCurrency": currency,
            "availability": "https://schema.org/InStock",
            "url": "https://linksightapp.com/pricing"
          },
          {
            "@type": "Offer",
            "name": `LinkSight PRO — ${proAnnual.label}`,
            "price": proAnnual.price.toFixed(2),
            "priceCurrency": currency,
            "category": "subscription",
            "availability": "https://schema.org/InStock",
            "url": "https://linksightapp.com/pricing",
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": proAnnual.price.toFixed(2),
              "priceCurrency": currency,
              "billingDuration": "P1Y",
              "referenceQuantity": {
                "@type": "QuantitativeValue",
                "value": 1,
                "unitCode": "ANN"
              }
            }
          },
          {
            "@type": "Offer",
            "name": `LinkSight PRO — ${proMonthly.label}`,
            "price": proMonthly.price.toFixed(2),
            "priceCurrency": currency,
            "category": "subscription",
            "availability": "https://schema.org/InStock",
            "url": "https://linksightapp.com/pricing",
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": proMonthly.price.toFixed(2),
              "priceCurrency": currency,
              "billingDuration": "P1M",
              "referenceQuantity": {
                "@type": "QuantitativeValue",
                "value": 1,
                "unitCode": "MON"
              }
            }
          }
        ],
        "author": {
          "@id": "https://jorgemunoz.pro/#person"
        },
        "creator": {
          "@id": "https://jorgemunoz.pro/#person"
        },
        "featureList": [
          "Instant Point-to-Point Line of Sight (LOS) calculation",
          "Elevation Profile using SRTM90m global topography",
          "Fresnel Zone clearance & ITU-R link budget analysis across 1 MHz – 100 GHz",
          "Decimal & offline NATO MGRS / USNG coordinate input with 1-tap GPS lock",
          "Client-ready PDF feasibility study reports with company branding",
          "Adjustable AGL antenna mast heights and custom RF spectrum"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://linksightapp.com/#website",
        "name": "LinkSight",
        "url": "https://linksightapp.com",
        "description": "Precision RF planning, right in your pocket. Point-to-point microwave link planning and Fresnel zone calculator.",
        "publisher": {
          "@id": "https://jorgemunoz.pro/#person"
        },
        "inLanguage": "en-US"
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

/** FAQPage JSON-LD — render ONLY on pages with a visible FAQ (currently `/`). */
export function FAQStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://linksightapp.com/#faq",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
