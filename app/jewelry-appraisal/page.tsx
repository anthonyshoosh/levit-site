import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import { FaqSection } from "@/components/levit/faq-section"
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/levit/json-ld"
import { appraisalFaqs } from "@/lib/faqs"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Jewelry Appraisals in Massapequa Park, NY",
  description:
    "Jewelry appraisals in Massapequa Park for insurance and peace of mind. Clear explanations from Levit Jewelers — a trusted family jeweler on Park Blvd.",
  alternates: { canonical: "/jewelry-appraisal" },
  openGraph: {
    title: "Jewelry Appraisals | Levit Jewelers — Massapequa Park",
    description:
      "Insurance-ready jewelry appraisals with straightforward explanations of metals, stones, and quality.",
  },
}

export default function JewelryAppraisalPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Jewelry Appraisals", path: "/jewelry-appraisal" },
        ]}
      />
      <ServiceJsonLd
        name="Jewelry Appraisals"
        description="Jewelry appraisal services in Massapequa Park, NY for insurance documentation and peace of mind."
        url="/jewelry-appraisal"
      />
      <SeoArticle
        title="Jewelry appraisals in Massapequa Park"
        intro={`Need an appraisal for insurance — or simply want to understand what you own? ${siteConfig.name} provides jewelry appraisals with clear explanations, not confusing jargon.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Jewelry Appraisals" },
        ]}
        related={[
          { href: "/guides/jewelry-appraisal-guide", label: "Appraisals explained" },
          { href: "/jewelry-repair", label: "Jewelry repair" },
          { href: "/about", label: "About Levit Jewelers" },
          { href: "/visit", label: "Visit us" },
        ]}
      >
        <h2>When an appraisal helps</h2>
        <ul>
          <li>Insuring an engagement ring or fine jewelry</li>
          <li>Updating coverage after a purchase or remount</li>
          <li>Documenting a gift or inherited piece</li>
          <li>Understanding metals, stones, and quality in plain English</li>
        </ul>

        <h2>What to expect</h2>
        <p>
          Bring the jewelry into the store. We’ll examine the piece, prepare the
          appraisal documentation, and explain what we’re seeing — so you leave
          informed, not overwhelmed. Read more in our{" "}
          <Link href="/guides/jewelry-appraisal-guide">
            jewelry appraisal guide
          </Link>
          .
        </p>

        <h2>What to bring</h2>
        <ul>
          <li>The jewelry itself</li>
          <li>Any prior appraisals, certificates, or receipts (optional but helpful)</li>
          <li>Questions about insurance or care — we’ll answer them straight</li>
        </ul>

        <h2>More than paperwork</h2>
        <p>
          While you’re here, we can also talk about{" "}
          <Link href="/jewelry-repair">repair needs</Link>,{" "}
          <Link href="/custom-jewelry">remounts</Link>, or future pieces. Our
          goal is a long-term relationship with Massapequa Park and Long Island
          customers who value honesty.
        </p>

        <h2>Visit</h2>
        <p>
          {siteConfig.addressLine}. Call{" "}
          <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.{" "}
          <Link href="/visit">Hours and directions</Link>.
        </p>

        <FaqSection faqs={appraisalFaqs} />
      </SeoArticle>
    </>
  )
}
