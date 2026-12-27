import type { Metadata } from "next"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { IntroSection } from "@/components/intro-section"
import { ServicesSection } from "@/components/services-section"
import { FeaturesSection } from "@/components/features-section"
import { PricingSection } from "@/components/pricing-section"
// import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { FAQStructuredData } from "@/components/structured-data"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <FAQStructuredData />
      <Header />
      <HeroSection />
      <StatsSection />
      <IntroSection />
      <FeaturesSection />
      <PricingSection />
      <ServicesSection />
      <CTASection />
      {/* <TestimonialsSection /> */}
      <FAQSection />
      <Footer />
    </main>
  )
}
