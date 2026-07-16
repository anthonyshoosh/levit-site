import Link from "next/link"
import { Phone, MapPin, ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function VisitCta() {
  return (
    <section id="visit" className="py-24 bg-primary scroll-mt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-4xl leading-tight text-primary-foreground mb-4 text-balance md:text-7xl">
            Come see for yourself
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-10">
            Walk-ins welcome. Bring in a repair, ask about a custom piece, or just stop by —
            we&apos;ll give you a straight answer and fair price.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a
              href={siteConfig.phoneHref}
              className="group inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-primary-foreground/90"
            >
              <Phone className="w-4 h-4" />
              Call {siteConfig.phone}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 site-transition" />
            </a>
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-primary-foreground/10 border border-primary-foreground/25 text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-primary-foreground/15"
            >
              <MapPin className="w-4 h-4" />
              Get directions
            </a>
          </div>

          <div className="flex flex-col items-center gap-3">
            <Link
              href="/visit"
              className="text-primary-foreground/80 hover:text-primary-foreground site-transition underline-offset-4 hover:underline"
            >
              Full hours & what to bring
            </Link>
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground site-transition underline-offset-4 hover:underline"
            >
              <MapPin className="w-4 h-4" />
              {siteConfig.addressLine}
            </a>
          </div>

          <div className="mt-8 space-y-1 text-sm text-primary-foreground/70">
            {siteConfig.hours.map((row) => (
              <p key={row.days}>
                <span className="text-primary-foreground/90">{row.days}:</span> {row.time}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
