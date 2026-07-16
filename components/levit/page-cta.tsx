import Link from "next/link"
import { Phone, MapPin, ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function PageCta() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl md:text-5xl text-primary-foreground mb-4 text-balance">
          Visit us in Massapequa Park
        </h2>
        <p className="text-primary-foreground/80 mb-8 leading-relaxed">
          Walk-ins welcome. Call ahead for custom consultations, or stop by for
          repairs, rings, and honest answers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-primary-foreground/90"
          >
            <Phone className="w-4 h-4" />
            Call {siteConfig.phone}
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            href="/visit"
            className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 border border-primary-foreground/25 text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-primary-foreground/15"
          >
            <MapPin className="w-4 h-4" />
            Hours & directions
          </Link>
        </div>
        <p className="text-sm text-primary-foreground/70">
          {siteConfig.addressLine}
        </p>
      </div>
    </section>
  )
}
