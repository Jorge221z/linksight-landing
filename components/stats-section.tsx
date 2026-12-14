"use client"
import { useEffect, useState } from "react"

function useCountUp(end: number, duration = 2000, suffix = "") {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    if (!hasStarted) return

    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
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

  return { value: count + suffix, start: () => setHasStarted(true), hasStarted }
}

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)

  const links = useCountUp(4000, 2000)
  const countries = useCountUp(60, 2000)
  const latency = useCountUp(1, 2000, "s")

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          links.start()
          countries.start()
          latency.start()
        }
      },
      { threshold: 0.3 },
    )

    const section = document.getElementById("stats-section")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [isVisible])

  const stats = [
    { value: `${Number(links.value).toLocaleString("en-US")}+`, label: "Field Links Calculated" },
    { value: `${countries.value}+`, label: "Countries Active" },
    { value: "1MHz–100GHz", label: "Full RF Spectrum" },
    { value: `< ${latency.value}`, label: "SRTM + Fresnel Compute" },
  ]

  return (
    <section id="stats-section" className="py-16 sm:py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 sm:gap-x-10 sm:gap-y-12 lg:gap-x-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`min-w-0 text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <p className="font-light tracking-tight text-foreground mb-2 text-4xl sm:text-4xl lg:text-3xl xl:text-4xl leading-none whitespace-nowrap">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
