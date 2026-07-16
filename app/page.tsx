import type { Metadata } from "next"
import { Header } from "@/components/levit/header"
import { Hero } from "@/components/levit/hero"
import { TrustBadges } from "@/components/levit/trust-badges"
import { ServiceLinks } from "@/components/levit/service-links"
import { FeatureSection } from "@/components/levit/feature-section"
import { ProductGrid } from "@/components/levit/product-grid"
import { Reviews } from "@/components/levit/reviews"
import { CTABanner } from "@/components/levit/cta-banner"
import { VisitCta } from "@/components/levit/visit-cta"
import { Footer } from "@/components/levit/footer"
import { LocalBusinessJsonLd } from "@/components/levit/json-ld"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — Family Jewelers in Massapequa Park, NY`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <main>
      <LocalBusinessJsonLd />
      <h1 className="sr-only">
        {siteConfig.name} — Family jewelers in Massapequa Park, NY for repairs,
        engagement rings, custom jewelry, and appraisals
      </h1>
      <Header />
      <Hero />
      <TrustBadges />
      <ServiceLinks />
      <ProductGrid />
      <FeatureSection />
      <div id="reviews" className="scroll-mt-28">
        <Reviews />
      </div>
      <CTABanner />
      <VisitCta />
      <Footer />
    </main>
  )
}
