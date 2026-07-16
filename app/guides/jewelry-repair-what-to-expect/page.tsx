import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
} from "@/components/levit/json-ld"
import { getGuideBySlug } from "@/lib/guides"
import { siteConfig } from "@/lib/site"

const guide = getGuideBySlug("jewelry-repair-what-to-expect")!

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

export default function JewelryRepairGuidePage() {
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
        intro="Dropping off jewelry for repair shouldn’t feel mysterious. Here’s what typically happens — and how we handle it at Levit Jewelers in Massapequa Park."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: "Repair guide" },
        ]}
        related={[
          { href: "/jewelry-repair", label: "Jewelry repair services" },
          { href: "/custom-jewelry", label: "Custom remounts" },
          { href: "/guides/jewelry-care", label: "Jewelry care tips" },
          { href: "/visit", label: "Visit us" },
        ]}
      >
        <h2>Bring the piece in</h2>
        <p>
          Accurate repair advice needs eyes on the jewelry. Walk into{" "}
          {siteConfig.addressLine} during store hours. If the piece is fragile
          or very sentimental, mention that up front — it shapes how we handle
          it.
        </p>

        <h2>Get a clear assessment</h2>
        <p>
          We’ll look at wear points: thin prongs, stretched shanks, weak clasps,
          loose stones. Then we’ll explain what’s wrong and what “done right”
          means for that piece — not just the cheapest patch.
        </p>

        <h2>Quote and timeline before work starts</h2>
        <p>
          You should know the cost range and timing before we begin. Simple jobs
          move faster; complex restorations take longer. If a repair isn’t the
          best path, we’ll say so — sometimes a{" "}
          <Link href="/custom-jewelry">remount</Link> is safer or smarter.
        </p>

        <h2>Common repairs</h2>
        <ul>
          <li>Ring sizing</li>
          <li>Prong retipping and stone tightening</li>
          <li>Chain and clasp repair</li>
          <li>Earring fixes</li>
          <li>Restoring worn everyday pieces</li>
        </ul>
        <p>
          Details: <Link href="/jewelry-repair">jewelry repair in Massapequa Park</Link>.
        </p>

        <h2>Pickup and aftercare</h2>
        <p>
          When you pick up, ask how to care for the piece going forward. Small
          habits — and occasional professional checks — prevent bigger repairs
          later. See our <Link href="/guides/jewelry-care">care guide</Link>.
        </p>

        <h2>Ready to drop something off?</h2>
        <p>
          Call <a href={siteConfig.phoneHref}>{siteConfig.phone}</a> or{" "}
          <Link href="/visit">check hours and directions</Link>. Walk-ins
          welcome Tuesday–Saturday.
        </p>
      </SeoArticle>
    </>
  )
}
