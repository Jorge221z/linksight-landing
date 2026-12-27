import type React from "react"

const RadioIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
    <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />
    <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
    <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
    <circle cx="12" cy="12" r="2" />
  </svg>
)

const DroneIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth="1.75" {...props}>
    <path d="M13.92,14.88l2.87-1V11a1.92,1.92,0,0,0-1.91-1.92H9.12A1.92,1.92,0,0,0,7.21,11v2.88l2.87,1" />
    <circle cx="12" cy="14.88" r="1.92" />
    <line x1="7.21" y1="11.04" x2="0.5" y2="11.04" />
    <line x1="23.5" y1="11.04" x2="16.79" y2="11.04" />
    <line x1="0.5" y1="6.25" x2="6.25" y2="6.25" />
    <line x1="17.75" y1="6.25" x2="23.5" y2="6.25" />
    <line x1="3.38" y1="6.25" x2="3.38" y2="11.04" />
    <line x1="20.63" y1="6.25" x2="20.63" y2="11.04" />
    <polyline points="3.38 17.75 5.29 17.75 5.29 14.88 7.21 13.92" />
    <polyline points="20.63 17.75 18.71 17.75 18.71 14.88 16.79 13.92" />
  </svg>
)

const RouterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="8" x="2" y="14" rx="2" />
    <path d="M6.01 18H6" />
    <path d="M10.01 18H10" />
    <path d="M15 10v4" />
    <path d="M17.84 7.17a4 4 0 0 0-5.66 0" />
    <path d="M20.66 4.34a8 8 0 0 0-11.31 0" />
  </svg>
)

const SatelliteDishIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 10a7.31 7.31 0 0 0 10 10Z" />
    <path d="m9 15 3-3" />
    <path d="M17 13a6 6 0 0 0-6-6" />
    <path d="M21 13A10 10 0 0 0 11 3" />
  </svg>
)

/* Mirrors LinkSight Android's 2×2 Frequency Band verticals in light mode */
const useCases = [
  {
    id: "lora",
    title: "Meshtastic & LoRa",
    bandLabel: "LoRa / IoT",
    icon: RadioIcon,
    tileClass: "bg-[#FEF3C7] text-ls-warning-dark",
    hoverClass:
      "hover:border-[#F59E0B]/55 hover:bg-[#FFFDF7] hover:shadow-[0_6px_20px_-8px_rgba(217,119,6,0.18)]",
    description:
      "Design off-grid mesh networks and deploy low-power nodes. Guarantee your signal cuts through the terrain for maximum range.",
    specs: ["868 MHz", "915 MHz"],
  },
  {
    id: "drones",
    title: "UAV & Drone Pilots",
    bandLabel: "Drones / FPV",
    icon: DroneIcon,
    tileClass: "bg-[#E0F7FA] text-[#00838F]",
    hoverClass:
      "hover:border-[#00BCD4]/55 hover:bg-[#F7FEFF] hover:shadow-[0_6px_20px_-8px_rgba(0,188,212,0.18)]",
    description:
      "Ensure telemetry and video link stability for BVLOS (Beyond Visual Line of Sight) flights by checking terrain obstruction beforehand.",
    specs: ["2.4 GHz", "5.8 GHz"],
  },
  {
    id: "wisp",
    title: "WISP Operators",
    bandLabel: "WISP / PtP",
    icon: RouterIcon,
    tileClass: "bg-ls-azure-50 text-ls-azure-600",
    hoverClass:
      "hover:border-ls-azure-500/50 hover:bg-[#F7FAFF] hover:shadow-[0_6px_20px_-8px_rgba(41,121,255,0.16)]",
    description:
      "Plan broadband point-to-point microwave links. Calculate tower heights and verify line of sight before sending installation crews to the field.",
    specs: ["5.8 GHz", "6.0 GHz"],
  },
  {
    id: "custom",
    title: "RF Engineers",
    bandLabel: "Custom",
    icon: SatelliteDishIcon,
    tileClass: "bg-[#F3E8FF] text-[#7E22CE]",
    hoverClass:
      "hover:border-ls-rx/50 hover:bg-[#FCF8FF] hover:shadow-[0_6px_20px_-8px_rgba(168,85,247,0.16)]",
    description:
      "Ultimate flexibility. Input any custom frequency and mast height to analyze specific Fresnel zones for amateur radio or proprietary networks.",
    specs: ["1 MHz – 100 GHz"],
  },
] as const

export function PricingSection() {
  return (
    <section id="use-cases" className="scroll-mt-24 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <h2 className="mb-3.5 font-serif text-3xl font-normal text-balance text-ls-carbon-800 md:text-4xl">
            Built for every RF need
          </h2>
          <p className="text-base leading-relaxed text-ls-carbon-500">
            Whether you are deploying enterprise wireless or hobbyist mesh networks, LinkSight provides the precision you need.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {useCases.map(({ id, title, bandLabel, icon: Icon, tileClass, hoverClass, description, specs }) => (
            <div
              key={id}
              className={`flex flex-col rounded-2xl border border-zinc-200/90 bg-white p-5 transition-[border-color,background-color,box-shadow] duration-200 sm:p-6 ${hoverClass}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-3">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-[10px] ${tileClass}`}>
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <h3 className="text-base font-semibold text-ls-carbon-800 sm:text-lg">
                    {title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-ls-carbon-500 tabular-nums">
                  {bandLabel}
                </span>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-ls-carbon-500">
                {description}
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                {specs.map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex cursor-default items-center rounded-md border border-zinc-200/90 bg-[#F4F5F7] px-2.5 py-1 font-mono text-xs font-medium text-ls-carbon-700 tabular-nums"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
