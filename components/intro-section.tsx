"use client"

import { useEffect, useRef, useState } from "react"

export function IntroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="px-6 py-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div
          ref={sectionRef}
          className="relative overflow-hidden rounded-2xl px-6 py-14 ring-1 ring-black/10 sm:px-10 md:py-16 lg:px-12 lg:py-20"
        >
          {/* Background field photo */}
          <div className="absolute inset-0">
            <img
              src="/images/field-engineer.jpg"
              alt="Telecommunications engineer in the field using smartphone for RF planning"
              className={`h-full w-full object-cover object-[center_28%] transition-transform duration-1000 ease-out motion-reduce:scale-100 motion-reduce:transition-none ${
                isVisible ? "scale-100" : "scale-105"
              }`}
            />
            {/* Directional Carbon900 scrim so text has strong contrast while keeping the engineer clear on the left */}
            <div className="absolute inset-0 bg-gradient-to-t from-ls-carbon-900/90 via-ls-carbon-900/65 to-ls-carbon-900/25 lg:bg-gradient-to-l lg:from-ls-carbon-900/90 lg:via-ls-carbon-900/70 lg:to-ls-carbon-900/15" />
          </div>

          {/* Copy column */}
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="lg:col-start-2">
              <h2 className="font-serif text-3xl font-normal leading-tight text-balance text-white md:text-4xl">
                Engineered for the field
              </h2>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ls-carbon-100/90">
                LinkSight removes the guesswork from RF planning. Instantly calculate line of sight, analyze Fresnel zone clearance, and export professional PDF reports directly from your phone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
