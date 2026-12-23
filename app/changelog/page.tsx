import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LinkSightProBrandTitle } from "@/components/linksight-pro-brand"
import { ArrowLeft } from "lucide-react"
import { releases, type ChangeType } from "@/lib/changelog"

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.linksight.app"

export const metadata: Metadata = {
  title: {
    absolute: "Changelog — LinkSight RF Line of Sight & Fresnel Planner",
  },
  description:
    "Follow the latest updates, RF propagation improvements, and new features in LinkSight for Android.",
  alternates: {
    canonical: "/changelog",
  },
  openGraph: {
    title: "Changelog — LinkSight RF Line of Sight & Fresnel Planner",
    description:
      "Follow the latest updates, RF propagation improvements, and new features in LinkSight for Android.",
    url: "https://linksightapp.com/changelog",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Changelog — LinkSight RF Line of Sight & Fresnel Planner",
    description:
      "Follow the latest updates, RF propagation improvements, and new features in LinkSight for Android.",
    images: ["/og-image.jpg"],
  },
}

function FormattedText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          const content = part.slice(1, -1)
          if (/^#[0-9A-Fa-f]{6}$/.test(content)) {
            return (
              <span
                key={i}
                title={content}
                aria-label={`Color sample ${content}`}
                className="inline-block w-3 h-3 rounded-[3px] mx-0.5 -mt-0.5 align-middle ring-1 ring-inset ring-black/15"
                style={{ backgroundColor: content }}
              />
            )
          }
          if (content === "LinkSight PRO") {
            return (
              <LinkSightProBrandTitle
                key={i}
                tone="light"
                className="font-semibold text-slate-900 whitespace-nowrap"
              />
            )
          }
          return (
            <code
              key={i}
              className="font-mono text-xs font-medium px-1.5 py-0.5 mx-0.5 bg-slate-100 text-slate-800 rounded border border-slate-200/80 align-baseline"
            >
              {content}
            </code>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

function ChangeTypeBadge({ type }: { type: ChangeType }) {
  switch (type) {
    case "New":
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-blue-50 text-blue-700 border border-blue-200/60">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
          New
        </span>
      )
    case "Improved":
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-zinc-100 text-zinc-700 border border-zinc-200/70">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
          Improved
        </span>
      )
    case "Engineering":
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-zinc-100 text-zinc-600 border border-zinc-200/70">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
          Engineering
        </span>
      )
    case "Security":
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-zinc-100 text-zinc-700 border border-zinc-200/70">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
          Security
        </span>
      )
  }
}

export default function ChangelogPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col justify-between">
      <div>
        <Header />

        {/* Hero Section */}
        <section className="pt-28 sm:pt-32 pb-10 sm:pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-left mb-6 sm:mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors group cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-normal tracking-tight mb-4 font-serif text-slate-900">
              Changelog
            </h1>

            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-lg">
              New features, RF engine improvements, and telemetry refinements across LinkSight Mobile.
            </p>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="pb-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-0">
              {releases.map((release, index) => {
                const isLast = index === releases.length - 1
                return (
                  <article
                    key={release.version}
                    className="md:grid md:grid-cols-[160px_1fr] md:gap-10 items-start group"
                  >
                    {/* Left Column (Desktop): Version, Date, LATEST badge */}
                    <div className="hidden md:flex flex-col items-end text-right pt-0.5 sticky top-28">
                      <span className="font-mono font-bold text-2xl lg:text-3xl text-slate-900 tracking-tight">
                        {release.version}
                      </span>
                      <span className="font-mono text-xs text-slate-500 mt-1 font-medium">
                        {release.date}
                      </span>
                      {release.isLatest && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-100 font-mono text-[10.5px] font-medium tracking-tight mt-2.5">
                          Latest release
                        </span>
                      )}
                    </div>

                    {/* Right Column: Timeline Spine, Node Dot, Headline, Summary & Changes */}
                    <div
                      className={`relative pl-7 md:pl-10 ${
                        isLast ? "pb-4" : "pb-14 md:pb-16"
                      }`}
                    >
                      {/* Vertical Spine Line */}
                      {!isLast && (
                        <div
                          className="absolute left-0 top-3 bottom-0 w-0.5 bg-zinc-200"
                          aria-hidden="true"
                        />
                      )}

                      {/* Timeline Node Dot */}
                      <div
                        className={`absolute -left-[7px] top-1.5 w-4 h-4 rounded-full border-2 bg-white transition-all duration-200 ${
                          release.isLatest
                            ? "border-zinc-900 ring-4 ring-zinc-100"
                            : "border-zinc-300 group-hover:border-zinc-600"
                        }`}
                        aria-hidden="true"
                      />

                      {/* Mobile Version & Date Header */}
                      <div className="md:hidden flex flex-wrap items-center gap-2 mb-3">
                        <span className="font-mono font-bold text-2xl text-slate-900 tracking-tight">
                          {release.version}
                        </span>
                        <span className="font-mono text-xs text-slate-500 font-medium">
                          • {release.date}
                        </span>
                        {release.isLatest && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-100 font-mono text-[10.5px] font-medium tracking-tight">
                            Latest
                          </span>
                        )}
                      </div>

                      {/* Version Headline */}
                      <h2 className="text-2xl md:text-3xl font-serif font-medium text-slate-900 mb-2 leading-snug">
                        {release.headline}
                      </h2>

                      {/* 1-Line Summary */}
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
                        {release.summary}
                      </p>

                      {/* Changes List Card */}
                      <div className="bg-white p-6 md:p-8 rounded-3xl border border-zinc-200/80 shadow-xs hover:shadow-md transition-shadow duration-300">
                        <ul className="divide-y divide-zinc-100">
                          {release.changes.map((item, idx) => (
                            <li
                              key={idx}
                              className={`flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-4 ${
                                idx > 0 ? "pt-5" : ""
                              } ${idx < release.changes.length - 1 ? "pb-5" : ""}`}
                            >
                              <div className="shrink-0 pt-0.5">
                                <ChangeTypeBadge type={item.type} />
                              </div>
                              <div className="space-y-1 min-w-0">
                                <h3 className="text-sm md:text-base font-semibold text-slate-900">
                                  {item.title}
                                </h3>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                  <FormattedText text={item.description} />
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Final CTA Card */}
        <section className="pb-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-3xl p-8 sm:p-10 bg-white border border-zinc-200/80 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-5 text-left">
                <img
                  src="/images/ic_logo_playstore.png"
                  alt="LinkSight Icon"
                  className="w-16 h-16 object-cover rounded-[22%] shadow-sm shrink-0"
                />
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-medium text-slate-900 mb-1">
                    Ready to field test the latest release?
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md leading-relaxed">
                    Download LinkSight on Android to calculate Line of Sight, inspect 2D Fresnel zones, and verify link viability on the go.
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center justify-center">
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-105 duration-200 inline-block -my-8 sm:-my-10"
                  aria-label="Download LinkSight on Google Play"
                >
                  <Image
                    src="/google-play-badge.svg"
                    alt="Get it on Google Play"
                    width={432}
                    height={128}
                    className="h-36 sm:h-44 md:h-48 w-auto"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
