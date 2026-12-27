"use client"

import { ExternalLink, FileText, Globe, Maximize2, Radio, type LucideIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const tools: {
  icon: LucideIcon
  title: string
  spec: string
  description: string
}[] = [
  {
    icon: Globe,
    title: "Global Topography",
    spec: "SRTM 90m",
    description:
      "Instant worldwide elevation profiles straight from your phone—no desktop GIS software required.",
  },
  {
    icon: FileText,
    title: "Client-Ready PDF Reports",
    spec: "1-tap PDF",
    description:
      "Export complete feasibility studies with elevation profiles, clearance metrics, and your own company branding.",
  },
  {
    icon: Radio,
    title: "Fresnel Intelligence",
    spec: "1 MHz – 100 GHz",
    description:
      "Accurate first Fresnel zone clearance across sub-GHz, LoRa, Wi-Fi, microwave, and custom bands.",
  },
]

export function ServicesSection() {
  return (
    <section id="tools" className="relative scroll-mt-24 overflow-hidden px-6 py-16 md:py-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,400px)] lg:gap-12">
          {/* Left: heading + hairline-divided tool list */}
          <div className="space-y-6">
            <div>
              <h2 className="mb-3.5 font-serif text-3xl font-normal text-balance text-ls-carbon-800 md:text-4xl">
                Advanced RF Tools
              </h2>
              <p className="max-w-[54ch] text-base leading-relaxed text-ls-carbon-500">
                Everything you need to plan, calculate, and document your wireless links from anywhere.
              </p>
            </div>

            <ul className="border-t border-ls-light-outline/60">
              {tools.map(({ icon: Icon, title, spec, description }) => (
                <li
                  key={title}
                  className="flex items-start gap-3.5 border-b border-ls-light-outline/60 py-4.5"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[10px] bg-ls-azure-50 text-ls-azure-600">
                    <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-ls-carbon-800">{title}</h3>
                      <span className="font-mono text-xs text-ls-carbon-500 tabular-nums">{spec}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ls-carbon-500">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: real Client-Ready PDF Report preview */}
          <div className="mx-auto w-full max-w-[400px] lg:mx-0">
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label="Inspect full-size sample PDF report"
                  className="group block w-full cursor-pointer rounded-2xl bg-[#F4F5F7] p-3.5 text-left ring-1 ring-zinc-200/90 transition-shadow duration-200 hover:shadow-[0_4px_20px_-6px_rgba(22,24,29,0.14)] hover:ring-ls-azure-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ls-azure-500"
                >
                  <div className="relative overflow-hidden bg-white shadow-[0_1px_3px_rgba(22,24,29,0.08),0_8px_24px_-8px_rgba(22,24,29,0.12)] ring-1 ring-zinc-200/70">
                    <img
                      src="/images/pdf-report-preview.png"
                      alt="Sample Ridge Line Site Survey PDF report exported with LinkSight showing an 11.74 km WISP elevation profile and -81.1 dBm optimal link status"
                      className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2.5 px-0.5">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-ls-carbon-800">
                        Sample Site Survey PDF
                      </p>
                      <p className="whitespace-nowrap font-mono text-xs text-ls-carbon-500 tabular-nums">
                        11.74 km · WISP · -81.1 dBm
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-ls-azure-600 ring-1 ring-zinc-200/90 transition-colors group-hover:bg-ls-azure-50 group-hover:ring-ls-azure-500/30">
                      <Maximize2 className="size-3" aria-hidden />
                      Preview
                    </span>
                  </div>
                </button>
              </DialogTrigger>

              <DialogContent className="flex max-h-[90vh] flex-col p-4 sm:max-w-3xl sm:p-6">
                <DialogHeader className="shrink-0 pr-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <DialogTitle className="text-left text-base font-semibold text-ls-carbon-800 sm:text-lg">
                      Client-Ready PDF Report
                    </DialogTitle>
                    <a
                      href="/samples/linksight-sample-report.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1 text-xs font-medium text-ls-azure-600 hover:text-ls-azure-700 hover:underline"
                    >
                      <ExternalLink className="size-3.5" aria-hidden />
                      Open full PDF
                    </a>
                  </div>
                  <DialogDescription className="mt-1 text-left text-xs leading-relaxed text-ls-carbon-500">
                    Sample feasibility export generated on-the-go with LinkSight PRO — includes site elevation profiles, clearance metrics, and custom company branding.
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-3 min-h-0 flex-1 overflow-y-auto rounded-xl border border-zinc-200/80 bg-[#F4F5F7] p-3 sm:p-5">
                  <img
                    src="/images/pdf-report-preview.png"
                    alt="Full Ridge Line Site Survey PDF report exported with LinkSight"
                    className="mx-auto block w-full max-w-[680px] rounded-lg bg-white shadow-sm ring-1 ring-zinc-200/70"
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  )
}
