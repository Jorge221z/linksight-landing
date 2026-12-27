"use client"

import { CalendarClock, LocateFixed, Mountain, RadioTower, type LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { LinkProfileDemo } from "./link-profile-demo"

const features: { icon: LucideIcon; text: string }[] = [
  { icon: LocateFixed, text: "Decimal & offline NATO MGRS / USNG coordinate omnibox + 1\u2011tap GPS lock." },
  { icon: CalendarClock, text: "5 free calculations every single day." },
  { icon: RadioTower, text: "Adjustable AGL antenna heights & custom frequencies." },
  { icon: Mountain, text: "Interactive 2D elevation crosshair with Fresnel % & ITU\u2011R link budget (dBm)." },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative overflow-hidden px-6 py-16 md:py-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-12">
          <div className="order-2 lg:order-1">
            <LinkProfileDemo />
          </div>

          <div className="order-1 space-y-6 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
              <h2 className="mb-3.5 font-serif text-3xl font-normal text-balance md:text-4xl">
                Your RF Dashboard in your pocket
              </h2>
              <p className="max-w-[54ch] text-base leading-relaxed text-ls-carbon-500">
                Calculate point-to-point links instantly, check line of sight, and get the information you need right when you&apos;re on the mountain or rooftop.
              </p>
            </motion.div>

            <ul className="grid gap-x-6 border-t border-ls-light-outline/60 sm:grid-cols-2">
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 border-b border-ls-light-outline/60 py-3.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-ls-azure-50 text-ls-azure-600">
                    <Icon className="size-4" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="pt-0.5 text-sm leading-snug text-ls-carbon-700">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
