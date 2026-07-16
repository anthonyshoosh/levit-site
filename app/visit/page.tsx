import type { Metadata } from "next"
import Link from "next/link"
import { Phone, MapPin, Mail, Clock } from "lucide-react"
import { Header } from "@/components/levit/header"
import { Footer } from "@/components/levit/footer"
import { BreadcrumbJsonLd, LocalBusinessJsonLd } from "@/components/levit/json-ld"
import { siteConfig } from "@/lib/site"
import { services } from "@/lib/services"

export const metadata: Metadata = {
  title: "Visit Us — Hours & Directions in Massapequa Park",
  description: `Visit ${siteConfig.name} at ${siteConfig.addressLine}. Hours, phone, directions, and walk-in info for repairs, engagement rings, and custom jewelry.`,
  alternates: { canonical: "/visit" },
  openGraph: {
    title: `Visit ${siteConfig.name} | Massapequa Park, NY`,
    description: `Walk-ins welcome at ${siteConfig.addressLine}. Tuesday–Saturday 10:30 AM – 6:00 PM.`,
  },
}

export default function VisitPage() {
  return (
    <main className="min-h-screen">
      <LocalBusinessJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Visit", path: "/visit" },
        ]}
      />
      <Header />
      <article className="pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground site-transition">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-foreground/80">Visit</li>
            </ol>
          </nav>

          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
            Visit Levit Jewelers in Massapequa Park
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            Walk-ins welcome. Bring a repair, look at engagement rings, ask about
            custom work, or get a straight answer on an appraisal — we’re here
            Tuesday through Saturday.
          </p>

          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <section className="rounded-2xl bg-card p-6 md:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-primary shrink-0" />
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-1">
                    Address
                  </h2>
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline underline-offset-4"
                  >
                    {siteConfig.addressLine}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 text-primary shrink-0" />
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-2">
                    Hours
                  </h2>
                  <ul className="space-y-1">
                    {siteConfig.hours.map((row) => (
                      <li key={row.days}>
                        <span className="text-foreground/90">{row.days}:</span>{" "}
                        {row.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5 text-primary shrink-0" />
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-1">
                    Phone
                  </h2>
                  <a
                    href={siteConfig.phoneHref}
                    className="text-foreground underline underline-offset-4"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-0.5 text-primary shrink-0" />
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-1">
                    Email
                  </h2>
                  <a
                    href={siteConfig.emailHref}
                    className="text-foreground underline underline-offset-4"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </section>

            <h2 className="font-serif text-2xl md:text-3xl text-foreground pt-4">
              Walk-ins and appointments
            </h2>
            <p>
              Most visits do not need an appointment. For custom design
              consultations, calling ahead helps us give you focused time. We do
              not sell jewelry online — everything important happens in the store.
            </p>

            <h2 className="font-serif text-2xl md:text-3xl text-foreground pt-4">
              What to bring
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Jewelry for repair or appraisal</li>
              <li>Any prior paperwork, certificates, or old appraisals (helpful, not required)</li>
              <li>Style inspiration photos if you’re shopping for a ring or custom piece</li>
              <li>A rough budget if you’re choosing an engagement ring</li>
            </ul>

            <h2 className="font-serif text-2xl md:text-3xl text-foreground pt-4">
              Popular reasons people visit
            </h2>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-foreground underline underline-offset-4"
                  >
                    {service.name}
                  </Link>
                  <span className="text-muted-foreground"> — {service.summary}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-primary/90"
              >
                <Phone className="w-4 h-4" />
                Call {siteConfig.phone}
              </a>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-foreground/5"
              >
                <MapPin className="w-4 h-4" />
                Get directions
              </a>
            </div>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  )
}
