import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import { BreadcrumbJsonLd } from "@/components/levit/json-ld"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "About Our Family Jewelers in Massapequa Park",
  description: `Learn about ${siteConfig.name} — family-owned in Massapequa Park since ${siteConfig.foundedYear}. Honest pricing, expert repairs, custom design, and fine jewelry you can trust.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${siteConfig.name} | Massapequa Park`,
    description: `Family-owned jewelers in Massapequa Park since ${siteConfig.foundedYear}. Honest pricing, expert repairs, and fine jewelry done right.`,
  },
}

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <SeoArticle
        title="Family jewelers in Massapequa Park since 1987"
        intro={`${siteConfig.name} is a family-owned jewelry store on Park Blvd. For more than forty years we’ve helped Long Island neighbors with repairs, engagement rings, custom design, and honest advice — without the pressure.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        related={[
          { href: "/visit", label: "Visit us — hours & directions" },
          { href: "/jewelry-repair", label: "Jewelry repair" },
          { href: "/engagement-rings", label: "Engagement rings" },
          { href: "/guides/local-jeweler-vs-chain", label: "Local jeweler vs. big chain" },
        ]}
      >
        <h2>Who we are</h2>
        <p>
          We’re local jewelers, not a chain. Customers come to us for straight
          answers, fair quotes, and work we stand behind — whether that’s sizing
          a ring, restoring a family piece, or helping choose an engagement ring
          in person.
        </p>

        <h2>What we believe</h2>
        <ul>
          <li>
            <strong className="text-foreground font-medium">Honest pricing</strong>{" "}
            — we mean what we say, and we’ll explain the “why” behind a quote.
          </li>
          <li>
            <strong className="text-foreground font-medium">Repairs done right</strong>{" "}
            — from simple fixes to complex restorations, quality matters.
          </li>
          <li>
            <strong className="text-foreground font-medium">In-person trust</strong>{" "}
            — jewelry is personal. Seeing stones, settings, and finished work
            face-to-face still matters.
          </li>
          <li>
            <strong className="text-foreground font-medium">Long-term care</strong>{" "}
            — we’re here after the purchase for resizing, maintenance, and
            questions.
          </li>
        </ul>

        <h2>How we help</h2>
        <p>
          Most visits start with a conversation. Walk in for{" "}
          <Link href="/jewelry-repair">jewelry repair</Link>, browse{" "}
          <Link href="/engagement-rings">engagement rings</Link>, ask about{" "}
          <Link href="/custom-jewelry">custom design</Link>, or schedule a{" "}
          <Link href="/jewelry-appraisal">jewelry appraisal</Link>. You can also
          explore our <Link href="/gallery">gallery</Link> before you visit.
        </p>

        <h2>Serving Massapequa Park and nearby Long Island</h2>
        <p>
          Our store is at {siteConfig.addressLine}. We regularly help customers
          from Massapequa, Seaford, Wantagh, Amityville, Farmingdale, Bellmore,
          Merrick, and across Long Island who want a trusted local jeweler —
          not a high-pressure sales floor.
        </p>

        <h2>Come say hello</h2>
        <p>
          Open Tuesday–Saturday, 10:30 AM – 6:00 PM. Closed Sunday and Monday.
          Call{" "}
          <a href={siteConfig.phoneHref}>{siteConfig.phone}</a> or see{" "}
          <Link href="/visit">hours and directions</Link>.
        </p>
      </SeoArticle>
    </>
  )
}
