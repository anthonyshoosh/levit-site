import { Header } from "@/components/levit/header"
import { Hero } from "@/components/levit/hero"
import { TrustBadges } from "@/components/levit/trust-badges"
import { FeatureSection } from "@/components/levit/feature-section"
import { ProductGrid } from "@/components/levit/product-grid"
import { Reviews } from "@/components/levit/reviews"
import { CTABanner } from "@/components/levit/cta-banner"
import { VisitCta } from "@/components/levit/visit-cta"
import { Footer } from "@/components/levit/footer"
import { LocalBusinessJsonLd } from "@/components/levit/json-ld"

export default function HomePage() {
  return (
    <main>
      <LocalBusinessJsonLd />
      <Header />
      <Hero />
      <TrustBadges />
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
