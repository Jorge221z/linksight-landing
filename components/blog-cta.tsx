import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PlayStoreQR } from "@/components/play-store-qr"

import { cn } from "@/lib/utils"

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.linksight.app"

interface BlogCTAProps {
  title?: string
  description?: string
  className?: string
}

export function BlogCTA({
  title = "Plan RF links directly from your pocket",
  description = "Calculate terrain elevation profiles, Fresnel zone clearances, and ITU-R link budgets in seconds on Android—free to start with 5 daily calculations.",
  className,
}: BlogCTAProps) {
  return (
    <aside className={cn("not-prose mt-14 rounded-2xl border border-zinc-300/90 bg-[#DFE2E7] p-6 sm:p-8", className)}>
      <div className="grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-10">
        <div>
          <div className="flex items-center gap-3.5">
            <Image
              src="/images/ic_logo_playstore.png"
              alt="LinkSight Android app icon"
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-[22%] object-cover shadow-[0_4px_12px_-3px_rgba(22,24,29,0.28)]"
            />
            <h3 className="font-serif text-2xl font-normal leading-tight text-balance text-ls-carbon-800 sm:text-3xl">
              {title}
            </h3>
          </div>

          <p className="mt-3.5 max-w-[54ch] text-sm leading-relaxed text-ls-carbon-700 sm:text-base">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6">
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get LinkSight on Google Play"
              className="inline-flex h-[50px] w-[169px] items-center justify-center overflow-hidden rounded-lg transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ls-azure-500"
            >
              <Image
                src="/google-play-badge.svg"
                alt="Get it on Google Play"
                width={169}
                height={169}
                className="h-[169px] w-[169px] max-w-none shrink-0"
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

        <div className="hidden border-l border-zinc-400/40 pl-10 md:flex">
          <PlayStoreQR tone="light" size={140} className="flex" />
        </div>
      </div>
    </aside>
  )
}
