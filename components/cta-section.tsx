import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PlayStoreQR } from "@/components/play-store-qr"

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.linksight.app"

export function CTASection() {
  return (
    <section className="border-y border-zinc-300/90 bg-[#DFE2E7] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Image
              src="/images/ic_logo_playstore.png"
              alt="LinkSight Android app icon"
              width={64}
              height={64}
              className="size-16 rounded-[22%] object-cover shadow-[0_6px_18px_-4px_rgba(22,24,29,0.28)]"
            />

            <h2 className="mt-5 font-serif text-3xl font-normal leading-tight text-balance text-ls-carbon-800 sm:text-5xl">
              Your RF tool is live. Download it free.
            </h2>

            <p className="mt-4 max-w-md text-base leading-relaxed text-ls-carbon-700">
              Precision RF planning, right in your pocket. Free to start. No credit card needed.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-start">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get LinkSight on Google Play"
                className="inline-flex h-[56px] w-[189px] items-center justify-center overflow-hidden rounded-lg transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ls-azure-500"
              >
                <Image
                  src="/google-play-badge.svg"
                  alt="Get it on Google Play"
                  width={189}
                  height={189}
                  className="h-[189px] w-[189px] max-w-none shrink-0"
                />
              </a>

              <Link
                href="/pricing"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ls-azure-600 transition-colors hover:text-ls-azure-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ls-azure-500"
              >
                Compare Free &amp; PRO
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </div>

          {/* Desktop-only QR code (hidden on mobile/tablet where Google Play is directly tappable) */}
          <div className="hidden border-l border-zinc-400/40 pl-12 lg:flex">
            <PlayStoreQR tone="light" size={176} className="flex" />
          </div>
        </div>
      </div>
    </section>
  )
}
