"use client"

import { useEffect, useRef, useState } from "react"

function useCountUp(end: number, duration = 1400) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    if (!hasStarted) return

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(end)
      return
    }

    let startTime: number | undefined
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (startTime === undefined) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration, hasStarted])

  return { value: count, start: () => setHasStarted(true) }
}

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const links = useCountUp(4000, 1400)
  const countries = useCountUp(60, 1400)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          links.start()
          countries.start()
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: `${links.value.toLocaleString("en-US")}+`, label: "Field Links Calculated" },
    { value: `${countries.value}+`, label: "Countries Active" },
    { value: "1MHz–100GHz", label: "Full RF Spectrum" },
    { value: "1–3s", label: "SRTM + Fresnel Compute" },
  ]

  return (
    <section ref={sectionRef} id="stats-section" className="bg-background px-6 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <dl className="grid grid-cols-2 border-y border-ls-light-outline/60 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`min-w-0 border-ls-light-outline/60 px-3 py-5 transition-opacity duration-500 sm:px-6 sm:py-6 [&:nth-child(odd)]:border-r [&:nth-child(-n+2)]:border-b lg:border-b-0 lg:border-r lg:last:border-r-0 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <dd className="whitespace-nowrap font-mono text-xl font-medium tracking-tight text-ls-carbon-800 tabular-nums sm:text-2xl">
                {stat.value}
              </dd>
              <dt className="mt-1.5 text-xs font-medium leading-snug text-ls-carbon-500">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
