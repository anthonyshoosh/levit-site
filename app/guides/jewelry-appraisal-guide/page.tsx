import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
} from "@/components/levit/json-ld"
import { getGuideBySlug } from "@/lib/guides"
import { siteConfig } from "@/lib/site"

const guide = getGuideBySlug("jewelry-appraisal-guide")!

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.href },
  openGraph: {
    title: guide.title,
    description: guide.description,
    type: "article",
  },
}

export default function JewelryAppraisalGuidePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: guide.href },
        ]}
      />
      <ArticleJsonLd
        title={guide.title}
        description={guide.description}
        url={guide.href}
        datePublished={guide.datePublished}
        dateModified={guide.dateModified}
      />
      <SeoArticle
        title={guide.title}
        intro="An appraisal isn’t just paperwork — it’s a clear record of what you own. Here’s what Massapequa Park customers usually need to know."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: "Appraisal guide" },
        ]}
        related={[
          { href: "/jewelry-appraisal", label: "Appraisal services" },
          { href: "/jewelry-repair", label: "Jewelry repair" },
          { href: "/about", label: "About us" },
          { href: "/visit", label: "Visit the store" },
        ]}
      >
        <h2>What a jewelry appraisal is for</h2>
        <p>
          Most people need an appraisal for insurance. It documents the piece so
          you can replace or repair it if it’s lost, stolen, or damaged. It’s
          also useful for personal records after a major purchase or inheritance.
        </p>

        <h2>Appraisal vs. “what’s it worth if I sell?”</h2>
        <p>
          Insurance replacement value and resale value are different
          conversations. If you’re unsure which you need, ask — we’ll point you
          in the right direction without confusing terms.
        </p>

        <h2>What we look at</h2>
        <ul>
          <li>Metal type and condition</li>
          <li>Stones, settings, and overall craftsmanship</li>
          <li>Details that matter for accurate documentation</li>
        </ul>
        <p>
          Then we explain it in language you can actually use. Details on our{" "}
          <Link href="/jewelry-appraisal">jewelry appraisals</Link> page.
        </p>

        <h2>What to bring</h2>
        <ul>
          <li>The jewelry</li>
          <li>Old appraisals, lab reports, or receipts if you have them</li>
          <li>Your insurance questions</li>
        </ul>

        <h2>After the appraisal</h2>
        <p>
          Share the document with your insurer as they instruct. If the piece
          needs attention — loose stones, thin prongs — we can talk{" "}
          <Link href="/jewelry-repair">repair</Link> at the same visit.
        </p>

        <h2>Get started</h2>
        <p>
          Visit {siteConfig.addressLine} or call{" "}
          <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.{" "}
          <Link href="/visit">See hours</Link>.
        </p>
      </SeoArticle>
    </>
  )
}
