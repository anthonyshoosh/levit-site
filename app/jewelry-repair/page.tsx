import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import { FaqSection } from "@/components/levit/faq-section"
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/levit/json-ld"
import { repairFaqs } from "@/lib/faqs"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Jewelry Repair in Massapequa Park, NY",
  description:
    "Expert jewelry repair in Massapequa Park — ring sizing, prongs, chains, stone work, and restorations. Walk-ins welcome at Levit Jewelers.",
  alternates: { canonical: "/jewelry-repair" },
  openGraph: {
    title: "Jewelry Repair | Levit Jewelers — Massapequa Park",
    description:
      "Ring sizing, prong work, chain repair, and careful restorations from a family jeweler on Park Blvd.",
  },
}

export default function JewelryRepairPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Jewelry Repair", path: "/jewelry-repair" },
        ]}
      />
      <ServiceJsonLd
        name="Jewelry Repair"
        description="Jewelry repair services including ring sizing, prong retipping, chain repair, stone tightening, and restorations in Massapequa Park, NY."
        url="/jewelry-repair"
      />
      <SeoArticle
        title="Jewelry repair in Massapequa Park"
        intro={`Need a ring sized, a chain fixed, or a family piece restored? ${siteConfig.name} handles jewelry repair at every level — with honest quotes and careful work you can trust. Walk-ins welcome.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Jewelry Repair" },
        ]}
        related={[
          { href: "/guides/jewelry-repair-what-to-expect", label: "What to expect from a repair" },
          { href: "/custom-jewelry", label: "Custom jewelry & remounts" },
          { href: "/jewelry-appraisal", label: "Jewelry appraisals" },
          { href: "/visit", label: "Hours & directions" },
        ]}
      >
        <h2>Repairs we commonly handle</h2>
        <ul>
          <li>Ring sizing (up or down)</li>
          <li>Prong retipping and stone tightening</li>
          <li>Chain, clasp, and bracelet repairs</li>
          <li>Earring repairs and post replacements</li>
          <li>Restoration of worn or damaged pieces</li>
          <li>Careful work on heirloom and sentimental jewelry</li>
        </ul>

        <h2>How a repair visit works</h2>
        <ol>
          <li>Walk in during store hours with your piece.</li>
          <li>We’ll examine it and explain what’s needed in plain language.</li>
          <li>You’ll get a clear quote and a realistic timeline before work begins.</li>
          <li>Pick up when it’s ready — and ask us anything about aftercare.</li>
        </ol>

        <h2>Why bring repairs to a local family jeweler</h2>
        <p>
          Jewelry repair isn’t one-size-fits-all. A quick look in person tells us
          what will last — and what shortcuts to avoid. We’re at{" "}
          {siteConfig.addressLine}, serving Massapequa Park and nearby Long
          Island communities who want quality work without guessing games.
        </p>

        <h2>Related services</h2>
        <p>
          Sometimes a repair leads to a{" "}
          <Link href="/custom-jewelry">custom remount</Link> or an updated look.
          If you need documentation for insurance, see our{" "}
          <Link href="/jewelry-appraisal">appraisal</Link> page. Shopping while
          you’re here? Browse{" "}
          <Link href="/engagement-rings">engagement rings</Link> or the{" "}
          <Link href="/gallery">gallery</Link>.
        </p>

        <FaqSection faqs={repairFaqs} />
      </SeoArticle>
    </>
  )
}
