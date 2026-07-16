import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { services } from "@/lib/services"

export function ServiceLinks() {
  return (
    <section
      id="services"
      className="py-16 bg-card scroll-mt-28"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">
            What we do
          </p>
          <h2
            id="services-heading"
            className="font-serif text-4xl md:text-5xl text-foreground mb-4 text-balance"
          >
            Services in Massapequa Park
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Family-owned jewelers for repairs, engagement rings, custom design,
            and appraisals — walk-ins welcome on Park Blvd.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group block p-6 md:p-8 rounded-2xl bg-background site-transition hover:bg-background/80"
            >
              <h3 className="font-serif text-2xl text-foreground mb-2 group-hover:text-primary site-transition">
                {service.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {service.summary}
              </p>
              <span className="inline-flex items-center gap-2 text-sm text-foreground/80">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 site-transition" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
