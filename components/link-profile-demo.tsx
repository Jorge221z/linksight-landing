"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useState } from "react"

type ScenarioId = "optimal" | "marginal" | "obstructed"

/* Filled status icons matching LinkSight Android's Material 3 status banner */
function StatusIcon({ id, className }: { id: ScenarioId; className?: string }) {
  if (id === "optimal") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
      </svg>
    )
  }
  if (id === "marginal") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
    </svg>
  )
}

const SCENARIOS = {
  optimal: {
    tabLabel: "Optimal",
    label: "Optimal Link",
    detail: "Clearance: 123.1%",
    tone: "text-ls-clear",
    tabTone: "text-ls-clear-dark",
    pill: "bg-ls-clear/10 ring-ls-clear/30",
    graph: "/calc_graph_viable.png",
    graphAlt: "LinkSight elevation profile and Fresnel zone — optimal 3.9 km link with 123.1% clearance",
    distance: "3.9 km",
    signal: "-48.8 dBm",
    calcTime: "1184 ms",
  },
  marginal: {
    tabLabel: "Marginal",
    label: "Marginal Link",
    detail: "Clearance: 40.4%",
    tone: "text-ls-warning",
    tabTone: "text-ls-warning",
    pill: "bg-ls-warning/10 ring-ls-warning/30",
    graph: "/calc_graph_marginal.png",
    graphAlt: "LinkSight elevation profile and Fresnel zone — marginal 4.5 km link with 40.4% clearance",
    distance: "4.5 km",
    signal: "-82.7 dBm",
    calcTime: "1322 ms",
  },
  obstructed: {
    tabLabel: "Obstructed",
    label: "Path Obstructed",
    detail: "Terrain blocks trajectory",
    tone: "text-ls-obstructed",
    tabTone: "text-ls-obstructed-dark",
    pill: "bg-ls-obstructed/10 ring-ls-obstructed/30",
    graph: "/calc_graph_obstructed.png",
    graphAlt: "LinkSight elevation profile and Fresnel zone — obstructed 3.0 km link blocked by terrain",
    distance: "3.0 km",
    signal: "Blocked",
    calcTime: "986 ms",
  },
} as const

const SCENARIO_ORDER: readonly ScenarioId[] = ["optimal", "marginal", "obstructed"]
const EASE = [0.16, 1, 0.3, 1] as const

function Readout({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div className="min-w-0 px-3 py-2 first:pl-0 last:pr-0">
      <dt className="text-[11px] leading-tight text-ls-carbon-300">{label}</dt>
      <dd className={`mt-0.5 whitespace-nowrap font-mono text-sm font-medium tabular-nums sm:text-base ${tone ?? "text-ls-carbon-100"}`}>{value}</dd>
    </div>
  )
}

export function LinkProfileDemo() {
  const [scenario, setScenario] = useState<ScenarioId>("optimal")
  const reduce = useReducedMotion() ?? false
  const current = SCENARIOS[scenario]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE }}
      viewport={{ once: true }}
      className="mx-auto flex w-full max-w-[440px] flex-col gap-2.5 lg:mx-0"
    >
      {/* Scenario switch */}
      <div className="flex items-center justify-center gap-3 sm:justify-between">
        <p className="hidden whitespace-nowrap text-xs font-medium text-ls-carbon-500 sm:block">Try a link</p>
        <div role="radiogroup" aria-label="Link scenario" className="inline-flex rounded-full bg-ls-light-variant p-1 ring-1 ring-ls-light-outline/50">
          {SCENARIO_ORDER.map((id) => {
            const active = scenario === id
            const item = SCENARIOS[id]
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setScenario(id)}
                className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ls-azure-500 sm:px-3.5 sm:text-sm ${
                  active ? "text-ls-carbon-800" : "text-ls-carbon-500 hover:text-ls-carbon-800"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="scenario-thumb"
                    transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgba(22,24,29,0.12),0_2px_6px_rgba(22,24,29,0.06)]"
                  />
                )}
                <StatusIcon id={id} className={`relative size-3.5 shrink-0 ${item.tabTone}`} />
                <span className="relative">{item.tabLabel}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Instrument card — app dark surface */}
      <div className="rounded-2xl bg-ls-carbon-800 p-3.5 text-ls-carbon-100 shadow-[0_2px_4px_rgba(22,24,29,0.08),0_16px_40px_-12px_rgba(22,24,29,0.35)] ring-1 ring-white/5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold sm:text-base">Line of Sight Analysis</h3>
          <span
            aria-live="polite"
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 transition-colors duration-300 ${current.pill} ${current.tone}`}
          >
            <StatusIcon id={scenario} className="size-3.5 shrink-0" />
            {current.label}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-ls-carbon-300">
          <span>Elevation profile &amp; Fresnel zone</span>
          <span className={`font-mono tabular-nums ${current.tone}`}>{current.detail}</span>
        </div>

        {/* Dark app graph container */}
        <div className="mt-2 overflow-hidden rounded-xl bg-[#232429] ring-1 ring-white/10">
          <div className="relative aspect-[576/346] w-full">
            {SCENARIO_ORDER.map((id) => {
              const item = SCENARIOS[id]
              const active = id === scenario
              return (
                <img
                  key={id}
                  src={item.graph}
                  alt={item.graphAlt}
                  aria-hidden={!active}
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 motion-reduce:transition-none ${
                    active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />
              )
            })}
          </div>
        </div>

        <dl className="mt-2.5 grid grid-cols-3 divide-x divide-white/10">
          <Readout label="Distance" value={current.distance} />
          <Readout label="RX signal" value={current.signal} tone={current.tone} />
          <Readout label="Calc. time" value={current.calcTime} />
        </dl>
      </div>
    </motion.div>
  )
}
