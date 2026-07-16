import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import { FaqSection } from "@/components/levit/faq-section"
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/levit/json-ld"
import { engagementFaqs } from "@/lib/faqs"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Engagement Rings in Massapequa Park, NY",
  description:
    "Find engagement rings with a trusted family jeweler in Massapequa Park. See diamonds and settings in person — honest guidance, custom options, walk-ins welcome.",
  alternates: { canonical: "/engagement-rings" },
  openGraph: {
    title: "Engagement Rings | Levit Jewelers — Massapequa Park",
    description:
      "Choose an engagement ring in person with clear advice on quality, style, and budget — no high-pressure sales.",
  },
}

export default function EngagementRingsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Engagement Rings", path: "/engagement-rings" },
        ]}
      />
      <ServiceJsonLd
        name="Engagement Rings"
        description="Engagement ring selection and guidance in Massapequa Park, NY — diamonds, settings, and custom options from a family jeweler."
        url="/engagement-rings"
      />
      <SeoArticle
        title="Engagement rings in Massapequa Park"
        intro={`Looking for an engagement ring on Long Island? At ${siteConfig.name}, you’ll see pieces in person, get straight answers about quality and budget, and leave with a ring — and a jeweler — you can trust for years.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Engagement Rings" },
        ]}
        related={[
          { href: "/guides/choosing-an-engagement-ring", label: "How to choose an engagement ring" },
          { href: "/custom-jewelry", label: "Custom engagement rings" },
          { href: "/gallery", label: "Jewelry gallery" },
          { href: "/visit", label: "Visit the store" },
        ]}
      >
        <h2>Shop engagement rings in person</h2>
        <p>
          Photos help — but diamonds and settings look different under real
          light. Come in, try on styles, compare options side by side, and ask
          every question. We’re family jewelers, not a high-pressure chain.
        </p>

        <h2>What we help with</h2>
        <ul>
          <li>Finding a style that fits her everyday look</li>
          <li>Understanding diamond quality in plain English</li>
          <li>Working within a real budget</li>
          <li>Ring sizing now or after the proposal</li>
          <li>
            <Link href="/custom-jewelry">Custom designs</Link> when you want
            something unique
          </li>
        </ul>

        <h2>Custom engagement rings</h2>
        <p>
          If nothing on the shelf feels right, we can design a custom engagement
          ring — or remount a family diamond into a new setting. Learn more on
          our <Link href="/custom-jewelry">custom jewelry</Link> page, or read{" "}
          <Link href="/guides/custom-jewelry-process">how the process works</Link>
          .
        </p>

        <h2>After you say yes</h2>
        <p>
          We’re here for resizing, maintenance, and future jewelry needs. That’s
          one reason couples choose a local jeweler over a one-time online
          purchase. See{" "}
          <Link href="/guides/local-jeweler-vs-chain">
            local jeweler vs. big chain
          </Link>{" "}
          for a clearer comparison.
        </p>

        <h2>Visit us</h2>
        <p>
          {siteConfig.addressLine}. Open Tuesday–Saturday, 10:30 AM – 6:00 PM.
          Call <a href={siteConfig.phoneHref}>{siteConfig.phone}</a> or check{" "}
          <Link href="/visit">hours and directions</Link>. Browse the{" "}
          <Link href="/gallery">gallery</Link> before you come in.
        </p>

        <FaqSection faqs={engagementFaqs} />
      </SeoArticle>
    </>
  )
}
